const axios = require('axios');

// Ethiopian Payment Gateway Integration
class EthiopianPaymentGateway {
  constructor() {
    this.config = {
      apiUrl: process.env.ETHIOPIAN_GATEWAY_API_URL || 'https://api.ethiopian-payment-gateway.com',
      apiKey: process.env.ETHIOPIAN_GATEWAY_API_KEY,
      secretKey: process.env.ETHIOPIAN_GATEWAY_SECRET,
      merchantId: process.env.ETHIOPIAN_GATEWAY_MERCHANT_ID,
      currency: 'ETB',
      environment: process.env.ETHIOPIAN_GATEWAY_ENV || 'sandbox'
    };
  }

  // Create payment with Ethiopian gateway
  async createPayment(paymentData) {
    try {
      const payload = {
        merchant_id: this.config.merchantId,
        amount: Math.round(paymentData.amount * 100), // Convert to cents
        currency: paymentData.currency || 'ETB',
        order_id: paymentData.orderId,
        customer_email: paymentData.customerEmail,
        customer_name: paymentData.customerName,
        customer_phone: paymentData.customerPhone,
        description: paymentData.description,
        return_url: paymentData.returnUrl,
        cancel_url: paymentData.cancelUrl,
        webhook_url: paymentData.webhookUrl,
        payment_method: paymentData.paymentMethod || 'all' // all, telebirr, cbe_birr, amole, bank_transfer
      };

      const response = await axios.post(
        `${this.config.apiUrl}/v1/payments`,
        payload,
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json',
            'X-Merchant-ID': this.config.merchantId,
            'X-Environment': this.config.environment
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Ethiopian payment creation error:', error);
      return {
        success: false,
        error: error.response?.data?.message || error.message
      };
    }
  }

  // Verify payment status
  async verifyPayment(paymentId) {
    try {
      const response = await axios.get(
        `${this.config.apiUrl}/v1/payments/${paymentId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'X-Merchant-ID': this.config.merchantId
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Ethiopian payment verification error:', error);
      return {
        success: false,
        error: error.response?.data?.message || error.message
      };
    }
  }

  // Get supported payment methods
  getSupportedMethods() {
    return [
      {
        id: 'telebirr',
        name: 'Telebirr',
        type: 'MOBILE_MONEY',
        icon: '📱',
        description: 'Pay with Telebirr mobile money',
        minAmount: 1,
        maxAmount: 100000,
        fees: {
          percentage: 0.5,
          fixed: 0
        }
      },
      {
        id: 'cbe_birr',
        name: 'CBE Birr',
        type: 'MOBILE_MONEY',
        icon: '🏦',
        description: 'Pay with CBE Birr mobile banking',
        minAmount: 1,
        maxAmount: 100000,
        fees: {
          percentage: 0.5,
          fixed: 0
        }
      },
      {
        id: 'amole',
        name: 'Amole',
        type: 'MOBILE_MONEY',
        icon: '💳',
        description: 'Pay with Amole digital wallet',
        minAmount: 1,
        maxAmount: 50000,
        fees: {
          percentage: 0.3,
          fixed: 0
        }
      },
      {
        id: 'bank_transfer',
        name: 'Bank Transfer',
        type: 'BANK_TRANSFER',
        icon: '🏛️',
        description: 'Direct bank transfer',
        minAmount: 10,
        maxAmount: 1000000,
        fees: {
          percentage: 0,
          fixed: 5
        }
      },
      {
        id: 'cash_on_delivery',
        name: 'Cash on Delivery',
        type: 'CASH_ON_DELIVERY',
        icon: '💰',
        description: 'Pay when you receive your order',
        minAmount: 1,
        maxAmount: 10000,
        fees: {
          percentage: 0,
          fixed: 0
        }
      }
    ];
  }

  // Calculate fees for a payment method
  calculateFees(amount, paymentMethod) {
    const methods = this.getSupportedMethods();
    const method = methods.find(m => m.id === paymentMethod);
    
    if (!method) {
      return { fees: 0, total: amount };
    }

    const fees = (amount * method.fees.percentage / 100) + method.fees.fixed;
    return {
      fees: Math.round(fees * 100) / 100,
      total: amount + fees
    };
  }

  // Generate QR code for mobile payments
  async generateQRCode(paymentId) {
    try {
      const response = await axios.post(
        `${this.config.apiUrl}/v1/payments/${paymentId}/qr`,
        {},
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'X-Merchant-ID': this.config.merchantId
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('QR code generation error:', error);
      return {
        success: false,
        error: error.response?.data?.message || error.message
      };
    }
  }

  // Process refund
  async processRefund(paymentId, amount, reason) {
    try {
      const payload = {
        payment_id: paymentId,
        amount: Math.round(amount * 100),
        reason: reason,
        merchant_id: this.config.merchantId
      };

      const response = await axios.post(
        `${this.config.apiUrl}/v1/refunds`,
        payload,
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json',
            'X-Merchant-ID': this.config.merchantId
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Refund processing error:', error);
      return {
        success: false,
        error: error.response?.data?.message || error.message
      };
    }
  }

  // Verify webhook signature
  verifyWebhookSignature(payload, signature) {
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', this.config.secretKey)
      .update(payload)
      .digest('hex');
    
    return signature === expectedSignature;
  }
}

module.exports = new EthiopianPaymentGateway();
