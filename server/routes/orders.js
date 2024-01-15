const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireVerified } = require('../middleware/auth');
const { validateRequest, createOrderSchema } = require('../middleware/validation');
const { sendOrderConfirmationEmail, sendOrderStatusUpdateEmail } = require('../utils/email');

const router = express.Router();
const prisma = new PrismaClient();

// Create order
router.post('/', authenticateToken, requireVerified, validateRequest(createOrderSchema), async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, shippingAddress, billingAddress, notes } = req.body;

    // Get buyer profile
    const buyer = await prisma.buyer.findUnique({
      where: { userId }
    });

    if (!buyer) {
      return res.status(400).json({
        success: false,
        message: 'Buyer profile not found'
      });
    }

    // Validate products and calculate totals
    let subtotal = 0;
    const orderItems = [];
    const sellerIds = new Set();

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { seller: true }
      });

      if (!product || !product.isActive) {
        return res.status(400).json({
          success: false,
          message: `Product ${item.productId} not found or inactive`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for product ${product.name}`
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;
      sellerIds.add(product.sellerId);

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price
      });
    }

    // Calculate tax and shipping (simplified)
    const tax = subtotal * 0.08; // 8% tax
    const shipping = 10.00; // Fixed shipping cost
    const total = subtotal + tax + shipping;

    // Create order for each seller
    const orders = [];
    for (const sellerId of sellerIds) {
      const sellerItems = orderItems.filter(item => {
        const product = items.find(i => i.productId === item.productId);
        return product && orderItems.some(oi => oi.productId === item.productId);
      });

      const sellerSubtotal = sellerItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const sellerTax = sellerSubtotal * 0.08;
      const sellerShipping = sellerItems.length > 0 ? 10.00 : 0;
      const sellerTotal = sellerSubtotal + sellerTax + sellerShipping;

      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      const order = await prisma.order.create({
        data: {
          buyerId: buyer.id,
          sellerId,
          orderNumber,
          subtotal: sellerSubtotal,
          tax: sellerTax,
          shipping: sellerShipping,
          total: sellerTotal,
          shippingAddress: JSON.stringify(shippingAddress),
          billingAddress: billingAddress ? JSON.stringify(billingAddress) : null,
          notes
        }
      });

      // Create order items
      for (const item of sellerItems) {
        await prisma.orderItem.create({
          data: {
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }
        });

        // Update product stock
        await prisma.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        });
      }

      orders.push(order);
    }

    // Send confirmation email
    try {
      await sendOrderConfirmationEmail(req.user.email, {
        orderNumber: orders[0].orderNumber,
        total: orders.reduce((sum, order) => sum + order.total, 0),
        status: 'PENDING',
        shippingAddress,
        createdAt: new Date()
      });
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: { orders }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order'
    });
  }
});

// Get user's orders
router.get('/my-orders', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 20, status } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {
      buyer: {
        userId
      }
    };

    if (status) {
      where.status = status;
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          seller: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true
                }
              }
            }
          },
          items: {
            include: {
              product: {
                select: {
                  name: true,
                  images: true,
                  price: true
                }
              }
            }
          }
        }
      }),
      prisma.order.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// Get single order
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await prisma.order.findFirst({
      where: {
        id,
        buyer: {
          userId
        }
      },
      include: {
        seller: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
                phone: true
              }
            }
          }
        },
        items: {
          include: {
            product: true
          }
        },
        payments: true,
        reviews: true
      }
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: { order }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
});

// Update order status (seller only)
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, trackingNumber, estimatedDelivery } = req.body;
    const userId = req.user.id;

    // Check if user is seller or admin
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { sellerProfile: true }
    });

    if (!user || (user.role !== 'ADMIN' && (!user.sellerProfile || user.sellerProfile.userId !== userId))) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const order = await prisma.order.findFirst({
      where: {
        id,
        ...(user.role !== 'ADMIN' ? { sellerId: user.sellerProfile.id } : {})
      },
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

    // Update order
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status,
        ...(trackingNumber && { trackingNumber }),
        ...(estimatedDelivery && { estimatedDelivery: new Date(estimatedDelivery) }),
        ...(status === 'DELIVERED' && { deliveredAt: new Date() })
      }
    });

    // Send status update email
    try {
      await sendOrderStatusUpdateEmail(order.buyer.user.email, {
        orderNumber: order.orderNumber,
        status: updatedOrder.status,
        trackingNumber: updatedOrder.trackingNumber,
        estimatedDelivery: updatedOrder.estimatedDelivery
      });
    } catch (emailError) {
      console.error('Failed to send status update email:', emailError);
    }

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: { order: updatedOrder }
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status'
    });
  }
});

// Cancel order
router.patch('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await prisma.order.findFirst({
      where: {
        id,
        buyer: {
          userId
        },
        status: {
          in: ['PENDING', 'CONFIRMED']
        }
      },
      include: {
        items: true
      }
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found or cannot be cancelled'
      });
    }

    // Update order status
    await prisma.order.update({
      where: { id },
      data: { status: 'CANCELLED' }
    });

    // Restore product stock
    for (const item of order.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            increment: item.quantity
          }
        }
      });
    }

    res.json({
      success: true,
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel order'
    });
  }
});

// Get seller's orders
router.get('/seller/my-orders', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 20, status } = req.query;

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(403).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {
      sellerId: seller.id
    };

    if (status) {
      where.status = status;
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          buyer: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                  email: true
                }
              }
            }
          },
          items: {
            include: {
              product: {
                select: {
                  name: true,
                  images: true
                }
              }
            }
          }
        }
      }),
      prisma.order.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get seller orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

module.exports = router;
