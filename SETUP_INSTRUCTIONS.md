# Simba Marketplace Setup Instructions

## ✅ Issues Fixed

1. **SQLite Enum Support** - Converted all enums to String fields
2. **Missing React Pages** - Created all required page components
3. **Prisma Client** - Generated successfully
4. **Missing Dependencies** - Added Tailwind CSS plugins

## 🚀 Quick Start Guide

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Setup Environment

```bash
# Copy environment file
cd server
cp env.example .env
```

Edit `server/.env` with your configuration:
```env
# Database
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_EXPIRES_IN="7d"

# Email Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
FROM_EMAIL="noreply@simba-marketplace.com"

# Ethiopian Payment Gateway
ETHIOPIAN_GATEWAY_API_URL="https://api.ethiopian-payment-gateway.com"
ETHIOPIAN_GATEWAY_API_KEY="your_ethiopian_gateway_api_key"
ETHIOPIAN_GATEWAY_SECRET="your_ethiopian_gateway_secret_key"
ETHIOPIAN_GATEWAY_MERCHANT_ID="your_merchant_id"
ETHIOPIAN_GATEWAY_ENV="sandbox"

# Server Configuration
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### 3. Setup Database

```bash
cd server
npx prisma db push
```

### 4. Start Development Servers

```bash
# From root directory
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

## 🔧 Manual Start (Alternative)

If you prefer to start servers manually:

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend  
cd client
npm start
```

## 📱 Features Available

### ✅ Completed Features
- **User Authentication** (Register, Login, Email Verification)
- **Product Management** (CRUD operations)
- **Order System** (With escrow protection)
- **Ethiopian Payment Integration** (Telebirr, CBE Birr, Amole, Bank Transfer, COD)
- **Shopping Cart** (Persistent storage)
- **Admin Dashboard** (User/Product/Order management)
- **Seller Dashboard** (Product listing, analytics)
- **Security Features** (JWT, Input validation, HTTPS ready)

### 🇪🇹 Ethiopian Payment Methods
- **📱 Telebirr** - Mobile money (0.5% fee)
- **🏦 CBE Birr** - Mobile banking (0.5% fee)  
- **💳 Amole** - Digital wallet (0.3% fee)
- **🏛️ Bank Transfer** - Direct transfer (5 ETB fixed)
- **💰 Cash on Delivery** - Pay on delivery (No fees)

## 🛠️ Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process on port 5000
   npx kill-port 5000
   
   # Kill process on port 3000
   npx kill-port 3000
   ```

2. **Database Issues**
   ```bash
   cd server
   npx prisma db push --force-reset
   ```

3. **Missing Dependencies**
   ```bash
   # Clean install
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Tailwind CSS Issues**
   ```bash
   cd client
   npm install @tailwindcss/forms @tailwindcss/typography
   ```

## 📊 Database Schema

The platform uses SQLite with the following main entities:
- **Users** - User accounts with roles
- **Sellers** - Seller profiles with KYC
- **Products** - Product listings
- **Orders** - Order management with escrow
- **Payments** - Payment processing
- **Reviews** - Product/seller reviews
- **Addresses** - User addresses

## 🔐 Security Features

- JWT Authentication
- Email Verification
- Password Reset
- Input Validation
- SQL Injection Protection
- Escrow Payment Protection
- Role-based Access Control

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify environment variables are set
4. Check database connection

## 🎉 Ready to Launch!

Your Simba Marketplace is now ready for development and testing with Ethiopian payment integration!
