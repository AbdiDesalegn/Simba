# Simba Marketplace

A full-stack marketplace platform (B2C + C2C/P2P hybrid) built with Node.js, React, and Prisma.

## Features

### Core Features
- **Secure Escrow System**: Payments held in escrow until delivery confirmation
- **Multi-Role Support**: Buyers, Sellers, and Admin roles
- **KYC Verification**: Seller identity verification system
- **Order Management**: Complete order lifecycle tracking
- **Payment Integration**: Stripe, PayPal, and local payment gateways
- **Review System**: Product and seller reviews
- **Admin Dashboard**: Comprehensive admin management

### Security Features
- JWT Authentication
- Email Verification
- Password Reset
- HTTPS Enforcement
- Input Validation
- SQL Injection Protection

## Tech Stack

### Backend
- **Node.js** with Express.js
- **Prisma ORM** with SQLite (expandable to PostgreSQL)
- **JWT** for authentication
- **Stripe** and **PayPal** payment integration
- **Nodemailer** for email services
- **Multer** for file uploads

### Frontend
- **React 18** with Hooks and Context
- **React Router** for navigation
- **Tailwind CSS** for styling
- **React Query** for data fetching
- **React Hook Form** for form management
- **Axios** for API calls

## Project Structure

```
simba/
├── server/                 # Backend API
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── prisma/             # Database schema
│   └── uploads/             # File uploads
├── client/                  # Frontend React app
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
└── package.json           # Root package.json
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd simba
   ```

2. **Install dependencies**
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

3. **Environment Setup**
   
   Copy the environment example file:
   ```bash
   cd server
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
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
   
   # Payment Gateways
   STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
   STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
   STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
   
   # PayPal Configuration
   PAYPAL_CLIENT_ID="your_paypal_client_id"
   PAYPAL_CLIENT_SECRET="your_paypal_client_secret"
   PAYPAL_MODE="sandbox"
   
   # Server Configuration
   PORT=5000
   NODE_ENV="development"
   FRONTEND_URL="http://localhost:3000"
   ```

4. **Database Setup**
   ```bash
   cd server
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development servers**
   ```bash
   # From the root directory
   npm run dev
   ```
   
   This will start both the backend (port 5000) and frontend (port 3000) servers.

### Alternative: Manual Start

If you prefer to start servers manually:

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password` - Reset password

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (seller)
- `PUT /api/products/:id` - Update product (seller)
- `DELETE /api/products/:id` - Delete product (seller)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status

### Payments
- `POST /api/payments/create-intent` - Create payment intent
- `POST /api/payments/confirm` - Confirm payment
- `POST /api/payments/:id/release` - Release escrow payment

## Database Schema

The application uses the following main entities:

- **Users**: User accounts with roles (BUYER, SELLER, ADMIN)
- **Sellers**: Seller profiles with KYC verification
- **Buyers**: Buyer profiles
- **Products**: Product listings with images and details
- **Orders**: Order management with status tracking
- **Payments**: Payment processing with escrow support
- **Reviews**: Product and seller reviews
- **Addresses**: User shipping/billing addresses

## Development Stages

### Stage 1 - MVP (Current)
- ✅ User authentication and authorization
- ✅ Product CRUD operations
- ✅ Order management with escrow
- ✅ Payment integration (Stripe, PayPal)
- ✅ Basic admin dashboard
- ✅ Email verification system
- ✅ Seller KYC system

### Stage 2 - Enhanced Features (Planned)
- Advanced search and filtering
- Real-time notifications
- Advanced analytics
- Mobile app
- API rate limiting
- Caching layer

### Stage 3 - Scale (Planned)
- Microservices architecture
- Redis caching
- CDN integration
- Advanced monitoring
- Auto-scaling

### Stage 4 - Enterprise (Planned)
- Multi-tenant support
- Advanced reporting
- White-label solutions
- Enterprise integrations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@simba-marketplace.com or join our Discord community.

## Roadmap

- [ ] Mobile application (React Native)
- [ ] Advanced analytics dashboard
- [ ] Real-time chat system
- [ ] Advanced search with Elasticsearch
- [ ] Multi-language support
- [ ] Advanced fraud detection
- [ ] Blockchain integration for transparency
