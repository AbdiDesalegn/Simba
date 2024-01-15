const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireVerified } = require('../middleware/auth');
const { validateRequest, createSellerSchema, updateSellerSchema } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

// Create seller profile
router.post('/register', authenticateToken, requireVerified, validateRequest(createSellerSchema), async (req, res) => {
  try {
    const userId = req.user.id;
    const { businessName, businessType, taxId, bankAccount } = req.body;

    // Check if user already has a seller profile
    const existingSeller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (existingSeller) {
      return res.status(400).json({
        success: false,
        message: 'Seller profile already exists'
      });
    }

    // Create seller profile
    const seller = await prisma.seller.create({
      data: {
        userId,
        businessName,
        businessType,
        taxId,
        bankAccount
      }
    });

    // Update user role to SELLER
    await prisma.user.update({
      where: { id: userId },
      data: { role: 'SELLER' }
    });

    res.status(201).json({
      success: true,
      message: 'Seller profile created successfully',
      data: { seller }
    });
  } catch (error) {
    console.error('Create seller profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create seller profile'
    });
  }
});

// Get seller profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const seller = await prisma.seller.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            isVerified: true
          }
        }
      }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    res.json({
      success: true,
      data: { seller }
    });
  } catch (error) {
    console.error('Get seller profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch seller profile'
    });
  }
});

// Update seller profile
router.put('/profile', authenticateToken, validateRequest(updateSellerSchema), async (req, res) => {
  try {
    const userId = req.user.id;
    const updateData = req.body;

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    const updatedSeller = await prisma.seller.update({
      where: { userId },
      data: updateData
    });

    res.json({
      success: true,
      message: 'Seller profile updated successfully',
      data: { seller: updatedSeller }
    });
  } catch (error) {
    console.error('Update seller profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update seller profile'
    });
  }
});

// Submit KYC documents
router.post('/kyc', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { documents } = req.body; // Array of document URLs

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    // Update KYC documents
    const updatedSeller = await prisma.seller.update({
      where: { userId },
      data: {
        kycDocuments: JSON.stringify(documents)
      }
    });

    res.json({
      success: true,
      message: 'KYC documents submitted successfully',
      data: { seller: updatedSeller }
    });
  } catch (error) {
    console.error('Submit KYC error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit KYC documents'
    });
  }
});

// Get seller dashboard stats
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    // Get dashboard statistics
    const [
      totalProducts,
      activeProducts,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue,
      recentOrders,
      recentProducts
    ] = await Promise.all([
      prisma.product.count({
        where: { sellerId: seller.id }
      }),
      prisma.product.count({
        where: { sellerId: seller.id, isActive: true }
      }),
      prisma.order.count({
        where: { sellerId: seller.id }
      }),
      prisma.order.count({
        where: { sellerId: seller.id, status: { in: ['PENDING', 'CONFIRMED', 'PROCESSING'] } }
      }),
      prisma.order.count({
        where: { sellerId: seller.id, status: 'DELIVERED' }
      }),
      prisma.order.aggregate({
        where: { 
          sellerId: seller.id,
          status: 'DELIVERED'
        },
        _sum: { total: true }
      }),
      prisma.order.findMany({
        where: { sellerId: seller.id },
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          buyer: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true
                }
              }
            }
          }
        }
      }),
      prisma.product.findMany({
        where: { sellerId: seller.id },
        take: 5,
        orderBy: { createdAt: 'desc' }
      })
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalProducts,
          activeProducts,
          totalOrders,
          pendingOrders,
          completedOrders,
          totalRevenue: totalRevenue._sum.total || 0
        },
        recentOrders,
        recentProducts
      }
    });
  } catch (error) {
    console.error('Get seller dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data'
    });
  }
});

// Get seller analytics
router.get('/analytics', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { period = '30' } = req.query; // days

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Get sales data for the period
    const salesData = await prisma.order.findMany({
      where: {
        sellerId: seller.id,
        createdAt: {
          gte: startDate
        }
      },
      select: {
        total: true,
        createdAt: true,
        status: true
      },
      orderBy: { createdAt: 'asc' }
    });

    // Calculate daily sales
    const dailySales = {};
    salesData.forEach(order => {
      const date = order.createdAt.toISOString().split('T')[0];
      if (!dailySales[date]) {
        dailySales[date] = { revenue: 0, orders: 0 };
      }
      dailySales[date].revenue += order.total;
      dailySales[date].orders += 1;
    });

    // Get top products
    const topProducts = await prisma.orderItem.groupBy({
      by: ['productId'],
      where: {
        order: {
          sellerId: seller.id,
          createdAt: {
            gte: startDate
          }
        }
      },
      _sum: {
        quantity: true
      },
      _count: {
        productId: true
      },
      orderBy: {
        _sum: {
          quantity: 'desc'
        }
      },
      take: 10
    });

    // Get product details for top products
    const productIds = topProducts.map(item => item.productId);
    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds }
      },
      select: {
        id: true,
        name: true,
        price: true,
        images: true
      }
    });

    const topProductsWithDetails = topProducts.map(item => {
      const product = products.find(p => p.id === item.productId);
      return {
        ...item,
        product
      };
    });

    res.json({
      success: true,
      data: {
        dailySales,
        topProducts: topProductsWithDetails,
        period: parseInt(period)
      }
    });
  } catch (error) {
    console.error('Get seller analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics data'
    });
  }
});

// Get payout history
router.get('/payouts', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 20 } = req.query;

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [payouts, total] = await Promise.all([
      prisma.payout.findMany({
        where: { sellerId: seller.id },
        skip,
        take,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.payout.count({
        where: { sellerId: seller.id }
      })
    ]);

    res.json({
      success: true,
      data: {
        payouts,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get payouts error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payout history'
    });
  }
});

// Request payout
router.post('/payouts/request', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, method, accountInfo } = req.body;

    const seller = await prisma.seller.findUnique({
      where: { userId }
    });

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: 'Seller profile not found'
      });
    }

    // Check if seller has sufficient balance
    const completedOrders = await prisma.order.aggregate({
      where: {
        sellerId: seller.id,
        status: 'DELIVERED'
      },
      _sum: { total: true }
    });

    const totalRevenue = completedOrders._sum.total || 0;
    const existingPayouts = await prisma.payout.aggregate({
      where: {
        sellerId: seller.id,
        status: { in: ['PENDING', 'PROCESSING', 'COMPLETED'] }
      },
      _sum: { amount: true }
    });

    const availableBalance = totalRevenue - (existingPayouts._sum.amount || 0);

    if (amount > availableBalance) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient balance for payout'
      });
    }

    // Create payout request
    const payout = await prisma.payout.create({
      data: {
        sellerId: seller.id,
        amount,
        method,
        accountInfo: JSON.stringify(accountInfo)
      }
    });

    res.status(201).json({
      success: true,
      message: 'Payout request submitted successfully',
      data: { payout }
    });
  } catch (error) {
    console.error('Request payout error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to request payout'
    });
  }
});

module.exports = router;
