const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function minimalSeed() {
  try {
    console.log('🌱 Starting minimal database seeding...');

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
    
    // Create multiple buyers
    const buyers = [];
    for (let i = 1; i <= 5; i++) {
      const user = await prisma.user.create({
        data: {
          email: `buyer${i}@example.com`,
          password: hashedPassword,
          firstName: `Buyer${i}`,
          lastName: 'User',
          phone: `+25191123456${i}`,
          role: 'BUYER',
          isVerified: true
        }
      });
      
      const buyer = await prisma.buyer.create({
        data: { userId: user.id }
      });
      buyers.push({ user, buyer });
    }

    // Create multiple sellers
    const sellers = [];
    const sellerNames = ['Alex Electronics', 'Maria Fashion', 'Carlos Home', 'Lisa Beauty'];
    for (let i = 1; i <= 4; i++) {
      const user = await prisma.user.create({
        data: {
          email: `seller${i}@example.com`,
          password: hashedPassword,
          firstName: sellerNames[i-1].split(' ')[0],
          lastName: sellerNames[i-1].split(' ')[1],
          phone: `+25196678901${i}`,
          role: 'SELLER',
          isVerified: true
        }
      });
      
      const seller = await prisma.seller.create({
        data: {
          userId: user.id,
          businessName: `${sellerNames[i-1]} Store`,
          businessType: 'INDIVIDUAL',
          taxId: `TAX${i}23456`,
          isKycVerified: true,
          isActive: true
        }
      });
      sellers.push({ user, seller });
    }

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

    // Create addresses for buyers
    console.log('📍 Creating addresses...');
    for (let i = 0; i < buyers.length; i++) {
      await prisma.address.create({
        data: {
          userId: buyers[i].user.id,
          type: 'SHIPPING',
          firstName: buyers[i].user.firstName,
          lastName: buyers[i].user.lastName,
          address1: `Address ${i + 1}, Street ${i + 1}`,
          city: 'Addis Ababa',
          state: 'Addis Ababa',
          zipCode: '1000',
          country: 'Ethiopia',
          phone: buyers[i].user.phone,
          isDefault: true
        }
      });
    }

    // Create products
    console.log('📦 Creating products...');
    const productCategories = [
      { name: 'Electronics', products: [
        { 
          name: 'iPhone 15 Pro Max', 
          price: 125000, 
          description: 'Latest iPhone with advanced camera system and A17 Pro chip',
          images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop&crop=center'],
          features: ['256GB Storage', '48MP Camera', '5G Ready', 'Titanium Design']
        },
        { 
          name: 'Samsung Galaxy S24 Ultra', 
          price: 115000, 
          description: 'Premium Android smartphone with S Pen and powerful camera',
          images: ['https://images.unsplash.com/photo-1695331290082-082147291217?w=500&h=500&fit=crop&crop=center'],
          features: ['512GB Storage', '200MP Camera', 'S Pen Included', 'AI Features']
        },
        { 
          name: 'MacBook Air M3', 
          price: 180000, 
          description: 'Ultra-thin laptop with Apple M3 chip for incredible performance',
          images: ['https://images.unsplash.com/photo-1694704318272-31779782691a?w=500&h=500&fit=crop&crop=center'],
          features: ['Apple M3 Chip', '8GB RAM', '256GB SSD', 'Liquid Retina Display']
        },
        { 
          name: 'Sony WH-1000XM5 Headphones', 
          price: 45000, 
          description: 'Industry-leading noise cancelling headphones with premium sound',
          images: ['https://images.unsplash.com/photo-1667336580006-3112211111d8?w=500&h=500&fit=crop&crop=center'],
          features: ['Noise Cancelling', 'Hi-Res Audio', '30-hour Battery', 'Comfort Fit']
        }
      ]},
      { name: 'Fashion', products: [
        { 
          name: 'Designer Leather Jacket', 
          price: 8500, 
          description: 'Premium quality genuine leather jacket, stylish and durable',
          images: ['https://images.unsplash.com/photo-1591047139829-d91aec6ca88d?w=500&h=500&fit=crop&crop=center'],
          features: ['Genuine Leather', 'Handcrafted', 'Inner Lining', 'Zipper Closure']
        },
        { 
          name: 'Elegant Evening Dress', 
          price: 3200, 
          description: 'Stunning evening dress perfect for special occasions',
          images: ['https://images.unsplash.com/photo-1581044777550-4cfa607037dc?w=500&h=500&fit=crop&crop=center'],
          features: ['Silk Blend', 'Floor Length', 'Embroidered', 'Comfort Fit']
        },
        { 
          name: 'Classic Business Suit', 
          price: 5500, 
          description: 'Two-piece formal business suit for men, tailored fit',
          images: ['https://images.unsplash.com/photo-1605817622200-41937c07927a?w=500&h=500&fit=crop&crop=center'],
          features: ['Wool Blend', 'Tailored Fit', 'Two-Button', 'Inner Pockets']
        }
      ]},
      { name: 'Home & Garden', products: [
        { 
          name: 'Smart LED Light Bulbs (Pack of 4)', 
          price: 1200, 
          description: 'Wi-Fi enabled color-changing LED bulbs, compatible with smart home systems',
          images: ['https://images.unsplash.com/photo-1612010240301-91819473918c?w=500&h=500&fit=crop&crop=center'],
          features: ['RGB Color', 'Dimmable', 'Wi-Fi Control', 'Voice Assistant Compatible']
        },
        { 
          name: 'Indoor Plant Collection', 
          price: 800, 
          description: 'Assorted collection of 3 easy-care indoor plants with pots',
          images: ['https://images.unsplash.com/photo-1509223197845-d26291923a0c?w=500&h=500&fit=crop&crop=center'],
          features: ['Low Maintenance', 'Air Purifying', 'Decorative Pots', 'Live Plants']
        },
        { 
          name: 'Kitchen Knife Set (6 pieces)', 
          price: 2500, 
          description: 'Professional stainless steel knife set with wooden block',
          images: ['https://images.unsplash.com/photo-1579887731440-a32975b51248?w=500&h=500&fit=crop&crop=center'],
          features: ['High Carbon Steel', 'Ergonomic Handles', 'Wooden Block', 'Sharp Blades']
        }
      ]},
      { name: 'Beauty & Health', products: [
        { 
          name: 'Premium Skincare Set', 
          price: 1800, 
          description: 'Complete 5-step skincare routine for glowing and healthy skin',
          images: ['https://images.unsplash.com/photo-1620740300097-b027231111d8?w=500&h=500&fit=crop&crop=center'],
          features: ['Natural Ingredients', 'Hydrating', 'Anti-Aging', 'Suitable for All Skin Types']
        },
        { 
          name: 'Professional Makeup Brush Set', 
          price: 950, 
          description: '24-piece brush set for flawless makeup application',
          images: ['https://images.unsplash.com/photo-1596462502278-27adff3fb2a9?w=500&h=500&fit=crop&crop=center'],
          features: ['Soft Synthetic Bristles', 'Wooden Handles', 'Travel Pouch', 'Versatile']
        }
      ]},
      { name: 'Sports & Outdoors', products: [
        { 
          name: 'Yoga Mat Premium', 
          price: 650, 
          description: 'Eco-friendly non-slip yoga mat for all types of yoga and fitness',
          images: ['https://images.unsplash.com/photo-1591291621166-e15d2d62d88d?w=500&h=500&fit=crop&crop=center'],
          features: ['Non-Slip', 'Eco-Friendly TPE', 'Durable', 'Lightweight']
        },
        { 
          name: 'Adjustable Dumbbells (20kg)', 
          price: 4500, 
          description: 'Space-saving adjustable dumbbells, perfect for home workouts',
          images: ['https://images.unsplash.com/photo-1603287681836-b174ce5074c2?w=500&h=500&fit=crop&crop=center'],
          features: ['Quick Adjust', 'Compact Design', 'Durable Plates', 'Ergonomic Grip']
        }
      ]}
    ];

    const allProducts = [];
    for (let categoryIndex = 0; categoryIndex < productCategories.length; categoryIndex++) {
      const category = productCategories[categoryIndex];
      for (let productIndex = 0; productIndex < category.products.length; productIndex++) {
        const productData = category.products[productIndex];
        const sellerIndex = (categoryIndex * category.products.length + productIndex) % sellers.length;
        
        const product = await prisma.product.create({
          data: {
            name: productData.name,
            description: productData.description,
            price: productData.price,
            category: category.name.toLowerCase(),
            images: JSON.stringify(productData.images || [`https://images.unsplash.com/photo-${1500000000000 + Math.random() * 1000000000}?w=500`]),
            stock: Math.floor(Math.random() * 20) + 5,
            sku: `${category.name.toUpperCase().substring(0, 3)}-${productIndex + 1}`,
            weight: Math.random() * 2 + 0.1,
            dimensions: `${Math.floor(Math.random() * 50) + 10} x ${Math.floor(Math.random() * 30) + 5} x ${Math.floor(Math.random() * 10) + 1} cm`,
            tags: JSON.stringify(productData.features || ['Premium', 'High Quality', 'Fast Shipping']),
            isActive: true,
            sellerId: sellers[sellerIndex].seller.id
          }
        });
        allProducts.push(product);
      }
    }

    // Skip reviews for now due to schema constraints
    console.log('⭐ Skipping reviews due to schema constraints...');

    console.log('✅ Minimal database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`👥 Users: ${buyers.length + sellers.length + 1} (${buyers.length} Buyers, ${sellers.length} Sellers, 1 Admin)`);
    console.log(`📦 Products: ${allProducts.length}`);
    console.log(`⭐ Reviews: 0 (skipped due to schema constraints)`);
    console.log(`📍 Addresses: ${buyers.length}`);
    
    console.log('\n🔑 Test Accounts:');
    console.log('👤 Buyer: buyer1@example.com / password123');
    console.log('🏪 Seller: seller1@example.com / password123');
    console.log('👑 Admin: admin@simba.com / password123');

    console.log('\n📋 Available Products:');
    allProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - ${product.price.toLocaleString()} ETB`);
    });

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seeder
if (require.main === module) {
  minimalSeed()
    .then(() => {
      console.log('🎉 Seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { minimalSeed };
