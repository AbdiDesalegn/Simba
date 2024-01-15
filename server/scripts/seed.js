const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

// Sample data
const sampleUsers = [
  // Buyers
  {
    email: 'john.doe@example.com',
    password: 'password123',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+251911234567',
    role: 'BUYER',
    isVerified: true
  },
  {
    email: 'jane.smith@example.com',
    password: 'password123',
    firstName: 'Jane',
    lastName: 'Smith',
    phone: '+251922345678',
    role: 'BUYER',
    isVerified: true
  },
  {
    email: 'mike.johnson@example.com',
    password: 'password123',
    firstName: 'Mike',
    lastName: 'Johnson',
    phone: '+251933456789',
    role: 'BUYER',
    isVerified: true
  },
  {
    email: 'sarah.wilson@example.com',
    password: 'password123',
    firstName: 'Sarah',
    lastName: 'Wilson',
    phone: '+251944567890',
    role: 'BUYER',
    isVerified: true
  },
  {
    email: 'david.brown@example.com',
    password: 'password123',
    firstName: 'David',
    lastName: 'Brown',
    phone: '+251955678901',
    role: 'BUYER',
    isVerified: true
  },
  // Sellers
  {
    email: 'alex.store@example.com',
    password: 'password123',
    firstName: 'Alex',
    lastName: 'Store',
    phone: '+251966789012',
    role: 'SELLER',
    isVerified: true
  },
  {
    email: 'maria.shop@example.com',
    password: 'password123',
    firstName: 'Maria',
    lastName: 'Shop',
    phone: '+251977890123',
    role: 'SELLER',
    isVerified: true
  },
  {
    email: 'carlos.market@example.com',
    password: 'password123',
    firstName: 'Carlos',
    lastName: 'Market',
    phone: '+251988901234',
    role: 'SELLER',
    isVerified: true
  },
  {
    email: 'lisa.boutique@example.com',
    password: 'password123',
    firstName: 'Lisa',
    lastName: 'Boutique',
    phone: '+251999012345',
    role: 'SELLER',
    isVerified: true
  },
  {
    email: 'admin@simba.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    phone: '+251900000000',
    role: 'ADMIN',
    isVerified: true
  }
];

const sampleSellers = [
  {
    businessName: 'Alex Electronics Store',
    businessType: 'INDIVIDUAL',
    taxId: 'TAX123456',
    isKycVerified: true,
    isActive: true
  },
  {
    businessName: 'Maria Fashion Boutique',
    businessType: 'INDIVIDUAL',
    taxId: 'TAX234567',
    isKycVerified: true,
    isActive: true
  },
  {
    businessName: 'Carlos Home & Garden',
    businessType: 'INDIVIDUAL',
    taxId: 'TAX345678',
    isKycVerified: true,
    isActive: true
  },
  {
    businessName: 'Lisa Beauty & Cosmetics',
    businessType: 'INDIVIDUAL',
    taxId: 'TAX456789',
    isKycVerified: true,
    isActive: true
  }
];

const sampleProducts = [
  // Electronics
  {
    name: 'iPhone 15 Pro Max',
    description: 'Latest iPhone with advanced camera system and A17 Pro chip',
    price: 125000,
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
    stock: 10,
    sku: 'IPH15PM-256',
    weight: 0.221,
    dimensions: '15.9 x 7.7 x 0.8 cm',
    features: ['256GB Storage', '48MP Camera', '5G Ready', 'Titanium Design'],
    specifications: {
      'Display': '6.7-inch Super Retina XDR',
      'Processor': 'A17 Pro chip',
      'Camera': '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
      'Battery': 'Up to 29 hours video playback'
    }
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android smartphone with S Pen and advanced AI features',
    price: 115000,
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'],
    stock: 8,
    sku: 'SGS24U-512',
    weight: 0.232,
    dimensions: '16.2 x 7.9 x 0.9 cm',
    features: ['512GB Storage', '200MP Camera', 'S Pen Included', 'AI Features'],
    specifications: {
      'Display': '6.8-inch Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 3',
      'Camera': '200MP Main, 12MP Ultra Wide, 10MP Telephoto',
      'Battery': '5000mAh with 45W fast charging'
    }
  },
  {
    name: 'MacBook Air M3',
    description: 'Ultra-thin laptop with M3 chip for exceptional performance',
    price: 180000,
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500'],
    stock: 5,
    sku: 'MBA-M3-256',
    weight: 1.24,
    dimensions: '30.4 x 21.5 x 1.1 cm',
    features: ['M3 Chip', '13.6-inch Display', '18-hour Battery', '8GB RAM'],
    specifications: {
      'Display': '13.6-inch Liquid Retina',
      'Processor': 'Apple M3 chip',
      'Memory': '8GB unified memory',
      'Storage': '256GB SSD'
    }
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling wireless headphones',
    price: 45000,
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
    stock: 15,
    sku: 'SONY-WH1000XM5',
    weight: 0.25,
    dimensions: '27.5 x 20.5 x 7.5 cm',
    features: ['30-hour Battery', 'Quick Charge', 'Touch Controls', 'Premium Sound'],
    specifications: {
      'Driver': '30mm dynamic drivers',
      'Battery': '30 hours with ANC',
      'Connectivity': 'Bluetooth 5.2',
      'Noise Canceling': 'Industry-leading ANC'
    }
  },
  // Fashion
  {
    name: 'Designer Leather Jacket',
    description: 'Premium genuine leather jacket with modern design',
    price: 8500,
    category: 'fashion',
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'],
    stock: 12,
    sku: 'LEATHER-JKT-001',
    weight: 0.8,
    dimensions: 'Various sizes available',
    features: ['Genuine Leather', 'Modern Design', 'Comfortable Fit', 'Durable'],
    specifications: {
      'Material': '100% Genuine Leather',
      'Lining': 'Polyester lining',
      'Closure': 'Zipper front',
      'Pockets': '2 side pockets, 1 chest pocket'
    }
  },
  {
    name: 'Elegant Evening Dress',
    description: 'Beautiful evening dress perfect for special occasions',
    price: 3200,
    category: 'fashion',
    images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500'],
    stock: 8,
    sku: 'EVENING-DRESS-001',
    weight: 0.3,
    dimensions: 'Various sizes available',
    features: ['Elegant Design', 'Comfortable Fit', 'High Quality', 'Machine Washable'],
    specifications: {
      'Material': 'Polyester blend',
      'Length': 'Knee-length',
      'Style': 'A-line silhouette',
      'Care': 'Machine wash cold'
    }
  },
  {
    name: 'Classic Business Suit',
    description: 'Professional business suit for formal occasions',
    price: 5500,
    category: 'fashion',
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500'],
    stock: 6,
    sku: 'BUSINESS-SUIT-001',
    weight: 0.6,
    dimensions: 'Various sizes available',
    features: ['Professional Look', 'Comfortable Fit', 'Wrinkle Resistant', 'Durable'],
    specifications: {
      'Material': 'Wool blend',
      'Style': 'Two-piece suit',
      'Color': 'Navy blue',
      'Care': 'Dry clean only'
    }
  },
  // Home & Garden
  {
    name: 'Smart LED Light Bulbs (Pack of 4)',
    description: 'WiFi-enabled smart LED bulbs with app control',
    price: 1200,
    category: 'home',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500'],
    stock: 25,
    sku: 'SMART-LED-4PK',
    weight: 0.4,
    dimensions: 'Standard E27 base',
    features: ['WiFi Control', '16M Colors', 'Dimmable', 'Energy Efficient'],
    specifications: {
      'Wattage': '9W equivalent to 60W',
      'Color Temperature': '2700K-6500K',
      'Lifespan': '25,000 hours',
      'Compatibility': 'Works with Alexa and Google Home'
    }
  },
  {
    name: 'Indoor Plant Collection',
    description: 'Beautiful collection of 5 easy-care indoor plants',
    price: 800,
    category: 'home',
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500'],
    stock: 20,
    sku: 'PLANT-COLLECTION-5',
    weight: 2.0,
    dimensions: 'Various pot sizes',
    features: ['Air Purifying', 'Easy Care', 'Beautiful Foliage', 'Pet Safe'],
    specifications: {
      'Plants': 'Snake Plant, Pothos, Spider Plant, ZZ Plant, Peace Lily',
      'Pot Size': '4-6 inch pots',
      'Care Level': 'Low maintenance',
      'Light': 'Bright indirect light'
    }
  },
  {
    name: 'Kitchen Knife Set (6 pieces)',
    description: 'Professional-grade stainless steel knife set',
    price: 2500,
    category: 'home',
    images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500'],
    stock: 15,
    sku: 'KNIFE-SET-6PC',
    weight: 1.2,
    dimensions: 'Various blade lengths',
    features: ['Stainless Steel', 'Sharp Blades', 'Ergonomic Handles', 'Dishwasher Safe'],
    specifications: {
      'Material': 'High-carbon stainless steel',
      'Handles': 'Ergonomic design',
      'Included': 'Chef knife, bread knife, utility knife, paring knife, kitchen shears, honing steel',
      'Care': 'Hand wash recommended'
    }
  },
  // Beauty & Health
  {
    name: 'Premium Skincare Set',
    description: 'Complete skincare routine with 5 essential products',
    price: 1800,
    category: 'beauty',
    images: ['https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500'],
    stock: 18,
    sku: 'SKINCARE-SET-5',
    weight: 0.5,
    dimensions: 'Various bottle sizes',
    features: ['Natural Ingredients', 'Anti-Aging', 'Hydrating', 'Suitable for All Skin Types'],
    specifications: {
      'Products': 'Cleanser, Toner, Serum, Moisturizer, Sunscreen',
      'Ingredients': 'Hyaluronic acid, Vitamin C, Retinol',
      'Size': '30-50ml each',
      'Skin Type': 'All skin types'
    }
  },
  {
    name: 'Professional Makeup Brush Set',
    description: 'Complete set of 12 professional makeup brushes',
    price: 950,
    category: 'beauty',
    images: ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500'],
    stock: 22,
    sku: 'MAKEUP-BRUSHES-12',
    weight: 0.3,
    dimensions: 'Various brush sizes',
    features: ['Soft Bristles', 'Professional Quality', 'Easy to Clean', 'Travel Case'],
    specifications: {
      'Brushes': 'Foundation, concealer, powder, blush, eyeshadow, eyeliner brushes',
      'Bristles': 'Synthetic and natural blend',
      'Handle': 'Wooden handles with chrome ferrules',
      'Case': 'Included travel case'
    }
  },
  // Sports & Fitness
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip premium yoga mat with carrying strap',
    price: 650,
    category: 'sports',
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'],
    stock: 30,
    sku: 'YOGA-MAT-PREMIUM',
    weight: 1.2,
    dimensions: '183 x 61 x 0.6 cm',
    features: ['Non-Slip Surface', 'Eco-Friendly', 'Lightweight', 'Carrying Strap'],
    specifications: {
      'Material': 'TPE (Thermoplastic Elastomer)',
      'Thickness': '6mm',
      'Weight': '1.2kg',
      'Color': 'Purple with pattern'
    }
  },
  {
    name: 'Adjustable Dumbbells (20kg)',
    description: 'Space-saving adjustable dumbbells for home gym',
    price: 4500,
    category: 'sports',
    images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500'],
    stock: 8,
    sku: 'DUMBBELLS-ADJ-20KG',
    weight: 20.0,
    dimensions: '50 x 15 x 15 cm',
    features: ['Adjustable Weight', 'Space Saving', 'Durable', 'Easy to Use'],
    specifications: {
      'Weight Range': '2.5kg to 20kg per dumbbell',
      'Material': 'Cast iron plates',
      'Grip': 'Ergonomic rubber grip',
      'Storage': 'Compact design'
    }
  }
];

const sampleAddresses = [
  {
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
  },
  {
    type: 'SHIPPING',
    firstName: 'Jane',
    lastName: 'Smith',
    address1: 'Kazanchis, Office Building 456',
    address2: '3rd Floor, Office 301',
    city: 'Addis Ababa',
    state: 'Addis Ababa',
    zipCode: '1000',
    country: 'Ethiopia',
    phone: '+251922345678',
    isDefault: true
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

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
    const createdUsers = [];
    for (let i = 0; i < sampleUsers.length; i++) {
      const userData = sampleUsers[i];
      const hashedPassword = await bcrypt.hash(userData.password, 12);
      
      const user = await prisma.user.create({
        data: {
          email: userData.email,
          password: hashedPassword,
          firstName: userData.firstName,
          lastName: userData.lastName,
          phone: userData.phone,
          role: userData.role,
          isVerified: userData.isVerified
        }
      });
      createdUsers.push(user);
    }

    // Create buyers
    console.log('🛒 Creating buyers...');
    const buyers = [];
    for (let i = 0; i < 5; i++) {
      const buyer = await prisma.buyer.create({
        data: {
          userId: createdUsers[i].id
        }
      });
      buyers.push(buyer);
    }

    // Create sellers
    console.log('🏪 Creating sellers...');
    const sellers = [];
    for (let i = 5; i < 9; i++) {
      const sellerData = sampleSellers[i - 5];
      const seller = await prisma.seller.create({
        data: {
          userId: createdUsers[i].id,
          businessName: sellerData.businessName,
          businessType: sellerData.businessType,
          taxId: sellerData.taxId,
          isKycVerified: sellerData.isKycVerified,
          isActive: sellerData.isActive
        }
      });
      sellers.push(seller);
    }

    // Create addresses
    console.log('📍 Creating addresses...');
    for (let i = 0; i < 2; i++) {
      await prisma.address.create({
        data: {
          ...sampleAddresses[i],
          userId: createdUsers[i].id
        }
      });
    }

    // Create products
    console.log('📦 Creating products...');
    const createdProducts = [];
    for (let i = 0; i < sampleProducts.length; i++) {
      const productData = sampleProducts[i];
      const sellerIndex = i % sellers.length;
      
      const product = await prisma.product.create({
        data: {
          name: productData.name,
          description: productData.description,
          price: productData.price,
          category: productData.category,
          images: JSON.stringify(productData.images),
          stock: productData.stock,
          sku: productData.sku,
          weight: productData.weight,
          dimensions: productData.dimensions,
          tags: JSON.stringify(productData.features),
          isActive: true,
          sellerId: sellers[sellerIndex].id
        }
      });
      createdProducts.push(product);
    }

    // Create sample orders
    console.log('📋 Creating sample orders...');
    const orderStatuses = ['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
    const paymentMethods = ['telebirr', 'cbe_birr', 'amole', 'bank_transfer', 'cash_on_delivery'];
    
    for (let i = 0; i < 10; i++) {
      const buyerIndex = i % buyers.length;
      const productIndex = i % createdProducts.length;
      const sellerIndex = i % sellers.length;
      const quantity = Math.floor(Math.random() * 3) + 1;
      const product = createdProducts[productIndex];
      const subtotal = product.price * quantity;
      const tax = subtotal * 0.08;
      const shipping = subtotal > 5000 ? 0 : 200;
      const total = subtotal + tax + shipping;
      const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];
      
      const order = await prisma.order.create({
        data: {
          orderNumber: `ORD-${Date.now()}-${i}`,
          buyerId: buyers[buyerIndex].id,
          sellerId: sellers[sellerIndex].id,
          subtotal: subtotal,
          tax: tax,
          shipping: shipping,
          total: total,
          status: status,
          shippingAddress: JSON.stringify(sampleAddresses[0]),
          billingAddress: JSON.stringify(sampleAddresses[0]),
          notes: `Sample order ${i + 1}`
        }
      });

      // Create order items
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: product.id,
          quantity: quantity,
          price: product.price
        }
      });

      // Create payment if order is paid
      if (status === 'PAID' || status === 'PROCESSING' || status === 'SHIPPED' || status === 'DELIVERED') {
        await prisma.payment.create({
          data: {
            orderId: order.id,
            amount: total,
            currency: 'ETB',
            method: order.paymentMethod,
            status: 'COMPLETED',
            gatewayTransactionId: `txn_dummy_${Date.now()}_${i}`,
            completedAt: new Date()
          }
        });
      }
    }

    // Create sample reviews
    console.log('⭐ Creating sample reviews...');
    for (let i = 0; i < 15; i++) {
      const productIndex = i % createdProducts.length;
      const buyerIndex = i % buyers.length;
      const rating = Math.floor(Math.random() * 3) + 3; // 3-5 stars
      
      await prisma.review.create({
        data: {
          productId: createdProducts[productIndex].id,
          buyerId: buyers[buyerIndex].id,
          rating: rating,
          title: `Great product ${i + 1}`,
          comment: `This is a fantastic product! Highly recommended. The quality is excellent and it arrived quickly.`,
          isVerified: true
        }
      });
    }

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`👥 Users: ${createdUsers.length}`);
    console.log(`🛒 Buyers: ${buyers.length}`);
    console.log(`🏪 Sellers: ${sellers.length}`);
    console.log(`📦 Products: ${createdProducts.length}`);
    console.log(`📋 Orders: 10`);
    console.log(`⭐ Reviews: 15`);
    console.log(`📍 Addresses: 2`);
    
    console.log('\n🔑 Test Accounts:');
    console.log('Buyer: john.doe@example.com / password123');
    console.log('Seller: alex.store@example.com / password123');
    console.log('Admin: admin@simba.com / admin123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seeder
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('🎉 Seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
