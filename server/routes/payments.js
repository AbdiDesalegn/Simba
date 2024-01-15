const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireVerified } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Create payment intent (Dummy Implementation)
router.post('/create-intent', authenticateToken, requireVerified, async (req, res) => {
  try {
    const { orderId, amount, currency = 'ETB', paymentMethod } = req.body;

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        buyer: {
          include: {
            user: true
          }
        }
      }
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.buyer.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Create dummy payment intent
    const paymentIntent = {
      id: `pi_dummy_${Date.now()}`,
      amount: amount,
      currency: currency,
      orderId: orderId,
      paymentMethod: paymentMethod,
      status: 'requires_payment_method',
      clientSecret: `dummy_secret_${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    // Create payment record in database
    const payment = await prisma.payment.create({
      data: {
        orderId: orderId,
        amount: amount,
        currency: currency,
        method: paymentMethod,
        status: 'PENDING',
        gatewayTransactionId: paymentIntent.id,
        gatewayResponse: JSON.stringify(paymentIntent)
      }
    });

    res.json({
      success: true,
      data: {
        paymentIntent,
        paymentId: payment.id
      }
    });
  } catch (error) {
    console.error('Payment intent creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create payment intent'
    });
  }
});

// Process dummy payment
router.post('/process', authenticateToken, requireVerified, async (req, res) => {
  try {
    const { paymentId, paymentMethod } = req.body;

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        order: {
          include: {
            buyer: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    if (payment.order.buyer.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Simulate payment processing
    const isSuccessful = Math.random() > 0.1; // 90% success rate for demo

    if (isSuccessful) {
      // Update payment status
      await prisma.payment.update({
        where: { id: paymentId },
        data: {
          status: 'COMPLETED',
          completedAt: new Date(),
          gatewayTransactionId: `txn_dummy_${Date.now()}`
        }
      });

      // Update order status
      await prisma.order.update({
        where: { id: payment.orderId },
        data: {
          status: 'PAID',
          paidAt: new Date()
        }
      });

      res.json({
        success: true,
        data: {
          paymentId: payment.id,
          status: 'completed',
          transactionId: `txn_dummy_${Date.now()}`,
          redirectUrl: `${process.env.FRONTEND_URL}/payment/success?payment_id=${payment.id}&order_id=${payment.orderId}&status=success`
        }
      });
    } else {
      // Payment failed
      await prisma.payment.update({
        where: { id: paymentId },
        data: {
          status: 'FAILED',
          failedAt: new Date()
        }
      });

      res.json({
        success: false,
        data: {
          paymentId: payment.id,
          status: 'failed',
          redirectUrl: `${process.env.FRONTEND_URL}/payment/cancel?payment_id=${payment.id}&order_id=${payment.orderId}&status=failed`
        }
      });
    }
  } catch (error) {
    console.error('Payment processing error:', error);
    res.status(500).json({
      success: false,
      message: 'Payment processing failed'
    });
  }
});

// Get payment status
router.get('/status/:paymentId', authenticateToken, async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        order: {
          include: {
            buyer: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    if (payment.order.buyer.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: {
        paymentId: payment.id,
        status: payment.status,
        amount: payment.amount,
        currency: payment.currency,
        method: payment.method,
        createdAt: payment.createdAt,
        completedAt: payment.completedAt
      }
    });
  } catch (error) {
    console.error('Payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get payment status'
    });
  }
});

module.exports = router;