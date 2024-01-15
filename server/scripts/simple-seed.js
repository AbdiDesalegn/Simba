const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function simpleSeed() {
  try {
    console.log('🌱 Starting simple database seeding...');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await prisma.payment.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.review.deleteMany();
    await prisma.product.deleteMany();
    await prisma.address.deleteMany();
    await prisma.seller.deleteMany();
    await prisma.buyer.deleteMany();
    await prisma.user.deleteMany();

    // Create users
    console.log('👥 Creating users...');
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    // Create buyer
    const buyerUser = await prisma.user.create({
      data: {
        email: 'john.doe@example.com',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        phone: '+251911234567',
        role: 'BUYER',
        isVerified: true
      }
    });

    // Create seller
    const sellerUser = await prisma.user.create({
      data: {
        email: 'alex.store@example.com',
        password: hashedPassword,
        firstName: 'Alex',
        lastName: 'Store',
        phone: '+251966789012',
        role: 'SELLER',
        isVerified: true
      }
    });

    // Create admin
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@simba.com',
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'User',
        phone: '+251900000000',
        role: 'ADMIN',
        isVerified: true
      }
    });

    // Create buyer profile
    const buyer = await prisma.buyer.create({
      data: {
        userId: buyerUser.id
      }
    });

    // Create seller profile
    const seller = await prisma.seller.create({
      data: {
        userId: sellerUser.id,
        businessName: 'Alex Electronics Store',
        businessType: 'INDIVIDUAL',
        taxId: 'TAX123456',
        isKycVerified: true,
        isActive: true
      }
    });

    // Create address
    await prisma.address.create({
      data: {
        userId: buyerUser.id,
        type: 'SHIPPING',
        firstName: 'John',
        lastName: 'Doe',
        address1: 'Bole Road, House No. 123',
        address2: 'Near Edna Mall',
        city: 'Addis Ababa',
        state: 'Addis Ababa',
        zipCode: '1000',
        country: 'Ethiopia',
        phone: '+251911234567',
        isDefault: true
      }
    });

    // Create products
    console.log('📦 Creating products...');
    const products = [];
    
    const product1 = await prisma.product.create({
      data: {
        name: 'iPhone 15 Pro Max',
        description: 'Latest iPhone with advanced camera system and A17 Pro chip',
        price: 125000,
        category: 'electronics',
        images: JSON.stringify(['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500']),
        stock: 10,
        sku: 'IPH15PM-256',
        weight: 0.221,
        dimensions: '15.9 x 7.7 x 0.8 cm',
        tags: JSON.stringify(['256GB Storage', '48MP Camera', '5G Ready', 'Titanium Design']),
        isActive: true,
        sellerId: seller.id
      }
    });
    products.push(product1);

    const product2 = await prisma.product.create({
      data: {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Premium Android smartphone with S Pen and advanced AI features',
        price: 115000,
        category: 'electronics',
        images: JSON.stringify(['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500']),
        stock: 8,
        sku: 'SGS24U-512',
        weight: 0.232,
        dimensions: '16.2 x 7.9 x 0.9 cm',
        tags: JSON.stringify(['512GB Storage', '200MP Camera', 'S Pen Included', 'AI Features']),
        isActive: true,
        sellerId: seller.id
      }
    });
    products.push(product2);

    // Create sample orders
    console.log('📋 Creating sample orders...');
    const order = await prisma.order.create({
      data: {
        orderNumber: `ORD-${Date.now()}`,
        buyerId: buyerUser.id,
        sellerId: seller.id,
        subtotal: 125000,
        tax: 10000,
        shipping: 0,
        total: 135000,
        status: 'PENDING',
        shippingAddress: JSON.stringify({
          type: 'SHIPPING',
          firstName: 'John',
          lastName: 'Doe',
          address1: 'Bole Road, House No. 123',
          city: 'Addis Ababa',
          state: 'Addis Ababa',
          zipCode: '1000',
          country: 'Ethiopia',
          phone: '+251911234567'
        }),
        billingAddress: JSON.stringify({
          type: 'BILLING',
          firstName: 'John',
          lastName: 'Doe',
          address1: 'Bole Road, House No. 123',
          city: 'Addis Ababa',
          state: 'Addis Ababa',
          zipCode: '1000',
          country: 'Ethiopia',
          phone: '+251911234567'
        }),
        notes: 'Sample order'
      }
    });

    // Create order item
    await prisma.orderItem.create({
      data: {
        orderId: order.id,
        productId: product1.id,
        quantity: 1,
        price: product1.price
      }
    });

    // Create payment
    await prisma.payment.create({
      data: {
        orderId: order.id,
        amount: 135000,
        currency: 'ETB',
        method: 'telebirr',
        status: 'PENDING',
        gatewayTransactionId: `pi_dummy_${Date.now()}`
      }
    });

    // Create review
    await prisma.review.create({
      data: {
        productId: product1.id,
        buyerId: buyer.id,
        rating: 5,
        title: 'Excellent product!',
        comment: 'This is a fantastic product! Highly recommended.',
        isVerified: true
      }
    });

    console.log('✅ Simple database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`👥 Users: 3 (1 Buyer, 1 Seller, 1 Admin)`);
    console.log(`📦 Products: 2`);
    console.log(`📋 Orders: 1`);
    console.log(`💳 Payments: 1`);
    console.log(`⭐ Reviews: 1`);
    console.log(`📍 Addresses: 1`);
    
    console.log('\n🔑 Test Accounts:');
    console.log('👤 Buyer: john.doe@example.com / password123');
    console.log('🏪 Seller: alex.store@example.com / password123');
    console.log('👑 Admin: admin@simba.com / password123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seeder
if (require.main === module) {
  simpleSeed()
    .then(() => {
      console.log('🎉 Seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { simpleSeed };
