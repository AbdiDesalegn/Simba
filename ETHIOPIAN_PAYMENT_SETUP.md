# Ethiopian Payment Gateway Integration

This document outlines the setup and configuration for Ethiopian payment gateways in the Simba Marketplace platform.

## Supported Payment Methods

### 1. Telebirr (Ethio Telecom)
- **Type**: Mobile Money
- **Icon**: 📱
- **Fees**: 0.5% of transaction amount
- **Limits**: 1 ETB - 100,000 ETB
- **Features**: QR code payments, USSD integration

### 2. CBE Birr (Commercial Bank of Ethiopia)
- **Type**: Mobile Banking
- **Icon**: 🏦
- **Fees**: 0.5% of transaction amount
- **Limits**: 1 ETB - 100,000 ETB
- **Features**: Mobile banking app integration

### 3. Amole (Dashen Bank)
- **Type**: Digital Wallet
- **Icon**: 💳
- **Fees**: 0.3% of transaction amount
- **Limits**: 1 ETB - 50,000 ETB
- **Features**: Digital wallet integration

### 4. Bank Transfer
- **Type**: Direct Bank Transfer
- **Icon**: 🏛️
- **Fees**: 5 ETB fixed fee
- **Limits**: 10 ETB - 1,000,000 ETB
- **Features**: Direct bank account transfer

### 5. Cash on Delivery
- **Type**: Cash Payment
- **Icon**: 💰
- **Fees**: No additional fees
- **Limits**: 1 ETB - 10,000 ETB
- **Features**: Pay when you receive your order

## Configuration

### Environment Variables

Add these to your `.env` file:

```env
# Ethiopian Payment Gateway Configuration
ETHIOPIAN_GATEWAY_API_URL="https://api.ethiopian-payment-gateway.com"
ETHIOPIAN_GATEWAY_API_KEY="your_ethiopian_gateway_api_key"
ETHIOPIAN_GATEWAY_SECRET="your_ethiopian_gateway_secret_key"
ETHIOPIAN_GATEWAY_MERCHANT_ID="your_merchant_id"
ETHIOPIAN_GATEWAY_ENV="sandbox" # sandbox or production

# Alternative: Individual Provider Configuration
# Telebirr
TELEBIRR_API_URL="https://api.telebirr.et"
TELEBIRR_API_KEY="your_telebirr_api_key"
TELEBIRR_MERCHANT_ID="your_telebirr_merchant_id"

# CBE Birr
CBE_BIRR_API_URL="https://api.cbe.et"
CBE_BIRR_API_KEY="your_cbe_birr_api_key"
CBE_BIRR_MERCHANT_ID="your_cbe_birr_merchant_id"

# Amole
AMOLE_API_URL="https://api.amole.et"
AMOLE_API_KEY="your_amole_api_key"
AMOLE_MERCHANT_ID="your_amole_merchant_id"
```

## API Integration

### Payment Creation

```javascript
// Create payment with Ethiopian gateway
const paymentData = {
  merchant_id: ETHIOPIAN_GATEWAY_CONFIG.merchantId,
  amount: 10000, // Amount in cents (100.00 ETB)
  currency: 'ETB',
  order_id: 'ORD-123456',
  customer_email: 'customer@example.com',
  customer_name: 'John Doe',
  customer_phone: '+251912345678',
  description: 'Payment for order ORD-123456',
  return_url: 'https://yoursite.com/payment/success',
  cancel_url: 'https://yoursite.com/payment/cancel',
  webhook_url: 'https://yoursite.com/api/payments/ethiopian-webhook',
  payment_method: 'all' // or specific method like 'telebirr'
};
```

### Payment Verification

```javascript
// Verify payment status
const response = await axios.get(
  `${ETHIOPIAN_GATEWAY_CONFIG.apiUrl}/v1/payments/${paymentId}`,
  {
    headers: {
      'Authorization': `Bearer ${ETHIOPIAN_GATEWAY_CONFIG.apiKey}`,
      'X-Merchant-ID': ETHIOPIAN_GATEWAY_CONFIG.merchantId
    }
  }
);
```

### Webhook Handling

```javascript
// Webhook endpoint for payment status updates
router.post('/ethiopian-webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.headers['x-signature'];
  const payload = req.body;

  // Verify webhook signature
  const crypto = require('crypto');
  const expectedSignature = crypto
    .createHmac('sha256', ETHIOPIAN_GATEWAY_CONFIG.secretKey)
    .update(payload)
    .digest('hex');

  if (signature !== expectedSignature) {
    return res.status(400).json({ error: 'Invalid signature' });
  }

  const webhookData = JSON.parse(payload);
  
  // Handle different webhook events
  switch (webhookData.event) {
    case 'payment.completed':
      // Update payment status to completed
      break;
    case 'payment.failed':
      // Update payment status to failed
      break;
    case 'payment.cancelled':
      // Update payment status to cancelled
      break;
  }
});
```

## Frontend Integration

### Payment Method Selection

The frontend includes a `EthiopianPaymentMethods` component that displays all available payment methods with:

- Visual icons and descriptions
- Fee calculations
- Amount limits
- Popular method highlighting
- QR code payment support

### Payment Flow

1. **Method Selection**: User selects preferred payment method
2. **Fee Calculation**: System calculates applicable fees
3. **Payment Creation**: API call to create payment intent
4. **Redirect**: User redirected to payment gateway
5. **Payment Processing**: User completes payment on gateway
6. **Webhook Notification**: Gateway notifies of payment status
7. **Order Confirmation**: User redirected to success page

## Security Considerations

### 1. Webhook Security
- Always verify webhook signatures
- Use HTTPS for webhook endpoints
- Implement idempotency for duplicate webhooks

### 2. API Security
- Store API keys securely
- Use environment variables
- Implement rate limiting
- Log all payment activities

### 3. Data Protection
- Encrypt sensitive payment data
- Follow PCI DSS guidelines
- Implement proper access controls
- Regular security audits

## Testing

### Sandbox Environment

```env
ETHIOPIAN_GATEWAY_ENV="sandbox"
```

Use sandbox credentials for testing:
- Test API keys
- Test merchant IDs
- Test payment amounts
- Test webhook endpoints

### Test Scenarios

1. **Successful Payment**
   - Complete payment flow
   - Verify webhook received
   - Check order status update

2. **Failed Payment**
   - Insufficient funds
   - Invalid payment method
   - Network errors

3. **Cancelled Payment**
   - User cancels payment
   - Timeout scenarios
   - Invalid credentials

## Production Deployment

### 1. Environment Setup
```env
ETHIOPIAN_GATEWAY_ENV="production"
ETHIOPIAN_GATEWAY_API_URL="https://api.ethiopian-payment-gateway.com"
```

### 2. SSL Certificate
- Ensure HTTPS is enabled
- Valid SSL certificate
- Secure webhook endpoints

### 3. Monitoring
- Payment success rates
- Failed payment analysis
- Webhook delivery status
- API response times

## Support and Documentation

### Ethiopian Payment Providers

1. **Telebirr**
   - Documentation: https://docs.telebirr.et
   - Support: support@telebirr.et
   - API: https://api.telebirr.et

2. **CBE Birr**
   - Documentation: https://docs.cbe.et
   - Support: support@cbe.et
   - API: https://api.cbe.et

3. **Amole**
   - Documentation: https://docs.amole.et
   - Support: support@amole.et
   - API: https://api.amole.et

### Common Issues

1. **Payment Not Processing**
   - Check API credentials
   - Verify webhook URL
   - Check network connectivity

2. **Webhook Not Received**
   - Verify webhook URL is accessible
   - Check SSL certificate
   - Verify signature validation

3. **Fee Calculation Errors**
   - Check fee structure
   - Verify currency conversion
   - Check minimum/maximum limits

## Compliance

### Ethiopian Regulations
- Follow National Bank of Ethiopia guidelines
- Comply with mobile money regulations
- Implement proper KYC procedures
- Maintain transaction records

### International Standards
- PCI DSS compliance
- GDPR data protection
- ISO 27001 security standards
- Regular security audits
