#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Simba Marketplace - Database Setup & Seeding');
console.log('================================================\n');

// Check if we're in the right directory
if (!fs.existsSync('server') || !fs.existsSync('client')) {
  console.error('❌ Please run this script from the project root directory');
  process.exit(1);
}

try {
  console.log('📁 Checking project structure...');
  
  // Check if server directory exists and has package.json
  if (!fs.existsSync('server/package.json')) {
    console.error('❌ Server package.json not found');
    process.exit(1);
  }
  
  console.log('✅ Project structure looks good\n');

  // Navigate to server directory
  process.chdir('server');
  
  console.log('📦 Installing server dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Server dependencies installed\n');

  console.log('🗄️ Setting up database...');
  execSync('npm run db:generate', { stdio: 'inherit' });
  execSync('npm run db:push', { stdio: 'inherit' });
  console.log('✅ Database schema created\n');

  console.log('🌱 Seeding database with sample data...');
  execSync('npm run db:seed', { stdio: 'inherit' });
  console.log('✅ Database seeded successfully\n');

  // Go back to root
  process.chdir('..');

  console.log('📦 Installing client dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Client dependencies installed\n');

  console.log('🎉 Setup completed successfully!\n');
  
  console.log('📋 Next steps:');
  console.log('1. Start the server: cd server && npm start');
  console.log('2. Start the client: cd client && npm start');
  console.log('3. Open http://localhost:3000 in your browser\n');
  
  console.log('🔑 Test Accounts:');
  console.log('👤 Buyer: john.doe@example.com / password123');
  console.log('🏪 Seller: alex.store@example.com / password123');
  console.log('👑 Admin: admin@simba.com / admin123\n');
  
  console.log('📊 Sample Data Created:');
  console.log('👥 10 Users (5 Buyers, 4 Sellers, 1 Admin)');
  console.log('📦 15 Products across different categories');
  console.log('📋 10 Sample Orders with various statuses');
  console.log('⭐ 15 Product Reviews');
  console.log('📍 2 Sample Addresses\n');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}
