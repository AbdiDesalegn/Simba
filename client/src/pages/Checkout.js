import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { orderAPI, paymentAPI } from '../services/api';
import { 
  ArrowLeft, 
  CreditCard, 
  MapPin, 
  User, 
  Phone, 
  Mail,
  Lock,
  Shield,
  CheckCircle,
  AlertCircle,
  Truck,
  Clock
} from 'lucide-react';

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    shippingAddress: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Ethiopia',
      phone: user?.phone || ''
    },
    billingAddress: {
      sameAsShipping: true,
      firstName: '',
      lastName: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Ethiopia',
      phone: ''
    },
    paymentMethod: 'telebirr',
    notes: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  const subtotal = getTotalPrice();
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const paymentMethods = [
    { id: 'telebirr', name: 'Telebirr', icon: '📱', description: 'Mobile payment' },
    { id: 'cbe_birr', name: 'CBE Birr', icon: '🏦', description: 'Bank transfer' },
    { id: 'amole', name: 'Amole', icon: '💳', description: 'Digital wallet' },
    { id: 'bank_transfer', name: 'Bank Transfer', icon: '🏛️', description: 'Direct bank transfer' },
    { id: 'cash_on_delivery', name: 'Cash on Delivery', icon: '💰', description: 'Pay when delivered' }
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
    
    // Clear error when user starts typing
    if (errors[`${section}.${field}`]) {
      setErrors(prev => ({
        ...prev,
        [`${section}.${field}`]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate shipping address
    if (!formData.shippingAddress.firstName.trim()) {
      newErrors['shippingAddress.firstName'] = 'First name is required';
    }
    if (!formData.shippingAddress.lastName.trim()) {
      newErrors['shippingAddress.lastName'] = 'Last name is required';
    }
    if (!formData.shippingAddress.address1.trim()) {
      newErrors['shippingAddress.address1'] = 'Address is required';
    }
    if (!formData.shippingAddress.city.trim()) {
      newErrors['shippingAddress.city'] = 'City is required';
    }
    if (!formData.shippingAddress.state.trim()) {
      newErrors['shippingAddress.state'] = 'State is required';
    }
    if (!formData.shippingAddress.zipCode.trim()) {
      newErrors['shippingAddress.zipCode'] = 'ZIP code is required';
    }
    if (!formData.shippingAddress.phone.trim()) {
      newErrors['shippingAddress.phone'] = 'Phone number is required';
    }

    // Validate billing address if not same as shipping
    if (!formData.billingAddress.sameAsShipping) {
      if (!formData.billingAddress.firstName.trim()) {
        newErrors['billingAddress.firstName'] = 'First name is required';
      }
      if (!formData.billingAddress.lastName.trim()) {
        newErrors['billingAddress.lastName'] = 'Last name is required';
      }
      if (!formData.billingAddress.address1.trim()) {
        newErrors['billingAddress.address1'] = 'Address is required';
      }
      if (!formData.billingAddress.city.trim()) {
        newErrors['billingAddress.city'] = 'City is required';
      }
      if (!formData.billingAddress.state.trim()) {
        newErrors['billingAddress.state'] = 'State is required';
      }
      if (!formData.billingAddress.zipCode.trim()) {
        newErrors['billingAddress.zipCode'] = 'ZIP code is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    try {
      // Create order first
      const orderData = {
        items: items.map(item => ({
          productId: item.id,
          quantity: item.quantity
        })),
        shippingAddress: formData.shippingAddress,
        billingAddress: formData.billingAddress.sameAsShipping ? formData.shippingAddress : formData.billingAddress,
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
        subtotal,
        tax,
        shipping,
        total
      };

      // Create order
      const orderResponse = await orderAPI.createOrder(orderData);
      const orderId = orderResponse.data.data.id;

      // Create payment intent
      const paymentIntentResponse = await paymentAPI.createPaymentIntent({
        orderId: orderId,
        amount: total,
        currency: 'ETB',
        paymentMethod: formData.paymentMethod
      });

      const { paymentId } = paymentIntentResponse.data.data;

      // Process payment (dummy implementation)
      const paymentResponse = await paymentAPI.processPayment({
        paymentId: paymentId,
        paymentMethod: formData.paymentMethod
      });

      if (paymentResponse.data.success) {
        // Payment successful
        clearCart();
        navigate(paymentResponse.data.data.redirectUrl);
      } else {
        // Payment failed
        navigate(paymentResponse.data.data.redirectUrl);
      }
      
    } catch (error) {
      console.error('Checkout error:', error);
      navigate('/payment/cancel');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card p-12 max-w-md mx-auto">
            <AlertCircle className="h-16 w-16 mx-auto mb-6" style={{ color: 'var(--text-muted)' }} />
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Your cart is empty
            </h3>
            <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
              Add some items to your cart before checkout
            </p>
            <button 
              onClick={() => navigate('/products')}
              className="btn-glow"
            >
              Continue Shopping
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-br from-accent-cyan/10 to-accent-pink/10 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-4 mb-4">
            <button 
              onClick={() => navigate('/cart')}
              className="p-2 rounded-lg glass hover:shadow-glow transition-all duration-300"
            >
              <ArrowLeft className="h-5 w-5" style={{ color: 'var(--text-primary)' }} />
            </button>
            <div>
              <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Checkout
              </h1>
              <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                Complete your purchase securely
              </p>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Shipping Address */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center" style={{ color: 'var(--text-primary)' }}>
                <MapPin className="h-5 w-5 mr-2" />
                Shipping Address
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.firstName}
                    onChange={(e) => handleInputChange('shippingAddress', 'firstName', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.firstName'] ? 'border-red-500' : ''}`}
                    placeholder="First name"
                  />
                  {errors['shippingAddress.firstName'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.firstName']}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.lastName}
                    onChange={(e) => handleInputChange('shippingAddress', 'lastName', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.lastName'] ? 'border-red-500' : ''}`}
                    placeholder="Last name"
                  />
                  {errors['shippingAddress.lastName'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.lastName']}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Address Line 1 *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.address1}
                    onChange={(e) => handleInputChange('shippingAddress', 'address1', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.address1'] ? 'border-red-500' : ''}`}
                    placeholder="Street address"
                  />
                  {errors['shippingAddress.address1'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.address1']}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Address Line 2
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.address2}
                    onChange={(e) => handleInputChange('shippingAddress', 'address2', e.target.value)}
                    className="input-glass w-full"
                    placeholder="Apartment, suite, etc. (optional)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.city}
                    onChange={(e) => handleInputChange('shippingAddress', 'city', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.city'] ? 'border-red-500' : ''}`}
                    placeholder="City"
                  />
                  {errors['shippingAddress.city'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.city']}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    State *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.state}
                    onChange={(e) => handleInputChange('shippingAddress', 'state', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.state'] ? 'border-red-500' : ''}`}
                    placeholder="State"
                  />
                  {errors['shippingAddress.state'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.state']}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddress.zipCode}
                    onChange={(e) => handleInputChange('shippingAddress', 'zipCode', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.zipCode'] ? 'border-red-500' : ''}`}
                    placeholder="ZIP code"
                  />
                  {errors['shippingAddress.zipCode'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.zipCode']}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={formData.shippingAddress.phone}
                    onChange={(e) => handleInputChange('shippingAddress', 'phone', e.target.value)}
                    className={`input-glass w-full ${errors['shippingAddress.phone'] ? 'border-red-500' : ''}`}
                    placeholder="Phone number"
                  />
                  {errors['shippingAddress.phone'] && (
                    <p className="mt-1 text-sm text-red-500">{errors['shippingAddress.phone']}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Billing Address */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center" style={{ color: 'var(--text-primary)' }}>
                <CreditCard className="h-5 w-5 mr-2" />
                Billing Address
              </h2>
              
              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.billingAddress.sameAsShipping}
                    onChange={(e) => handleInputChange('billingAddress', 'sameAsShipping', e.target.checked)}
                    className="mr-3"
                  />
                  <span style={{ color: 'var(--text-primary)' }}>
                    Same as shipping address
                  </span>
                </label>
              </div>

              {!formData.billingAddress.sameAsShipping && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={formData.billingAddress.firstName}
                      onChange={(e) => handleInputChange('billingAddress', 'firstName', e.target.value)}
                      className={`input-glass w-full ${errors['billingAddress.firstName'] ? 'border-red-500' : ''}`}
                      placeholder="First name"
                    />
                    {errors['billingAddress.firstName'] && (
                      <p className="mt-1 text-sm text-red-500">{errors['billingAddress.firstName']}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={formData.billingAddress.lastName}
                      onChange={(e) => handleInputChange('billingAddress', 'lastName', e.target.value)}
                      className={`input-glass w-full ${errors['billingAddress.lastName'] ? 'border-red-500' : ''}`}
                      placeholder="Last name"
                    />
                    {errors['billingAddress.lastName'] && (
                      <p className="mt-1 text-sm text-red-500">{errors['billingAddress.lastName']}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Address Line 1 *
                    </label>
                    <input
                      type="text"
                      value={formData.billingAddress.address1}
                      onChange={(e) => handleInputChange('billingAddress', 'address1', e.target.value)}
                      className={`input-glass w-full ${errors['billingAddress.address1'] ? 'border-red-500' : ''}`}
                      placeholder="Street address"
                    />
                    {errors['billingAddress.address1'] && (
                      <p className="mt-1 text-sm text-red-500">{errors['billingAddress.address1']}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.billingAddress.city}
                      onChange={(e) => handleInputChange('billingAddress', 'city', e.target.value)}
                      className={`input-glass w-full ${errors['billingAddress.city'] ? 'border-red-500' : ''}`}
                      placeholder="City"
                    />
                    {errors['billingAddress.city'] && (
                      <p className="mt-1 text-sm text-red-500">{errors['billingAddress.city']}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      State *
                    </label>
                    <input
                      type="text"
                      value={formData.billingAddress.state}
                      onChange={(e) => handleInputChange('billingAddress', 'state', e.target.value)}
                      className={`input-glass w-full ${errors['billingAddress.state'] ? 'border-red-500' : ''}`}
                      placeholder="State"
                    />
                    {errors['billingAddress.state'] && (
                      <p className="mt-1 text-sm text-red-500">{errors['billingAddress.state']}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={formData.billingAddress.zipCode}
                      onChange={(e) => handleInputChange('billingAddress', 'zipCode', e.target.value)}
                      className={`input-glass w-full ${errors['billingAddress.zipCode'] ? 'border-red-500' : ''}`}
                      placeholder="ZIP code"
                    />
                    {errors['billingAddress.zipCode'] && (
                      <p className="mt-1 text-sm text-red-500">{errors['billingAddress.zipCode']}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center" style={{ color: 'var(--text-primary)' }}>
                <Lock className="h-5 w-5 mr-2" />
                Payment Method
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <motion.label
                    key={method.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                      formData.paymentMethod === method.id 
                        ? 'border-accent-blue shadow-glow' 
                        : 'border-transparent glass hover:shadow-glow'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={formData.paymentMethod === method.id}
                      onChange={(e) => handleInputChange('', 'paymentMethod', e.target.value)}
                      className="sr-only"
                    />
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{method.icon}</span>
                      <div>
                        <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {method.name}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {method.description}
                        </p>
                      </div>
                    </div>
                  </motion.label>
                ))}
              </div>
            </div>

            {/* Order Notes */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                Order Notes
              </h2>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('', 'notes', e.target.value)}
                className="input-glass w-full h-24"
                placeholder="Any special instructions for your order..."
              />
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden">
                      <img
                        src={item.image || '/placeholder.jpg'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                        {item.name}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Qty: {item.quantity} × {item.price} ETB
                      </p>
                    </div>
                    <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {(item.price * item.quantity).toFixed(2)} ETB
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                  <span style={{ color: 'var(--text-primary)' }}>{subtotal.toFixed(2)} ETB</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {shipping === 0 ? 'Free' : `${shipping.toFixed(2)} ETB`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>Tax (8%)</span>
                  <span style={{ color: 'var(--text-primary)' }}>{tax.toFixed(2)} ETB</span>
                </div>
                <div className="border-t pt-3" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="flex justify-between text-xl font-bold">
                    <span style={{ color: 'var(--text-primary)' }}>Total</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{total.toFixed(2)} ETB</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="btn-glow w-full flex items-center justify-center"
                >
                  {isProcessing ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 mr-2" />
                      Complete Order
                    </div>
                  )}
                </button>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <Shield className="h-4 w-4" />
                    <span>Secure escrow payment</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <Truck className="h-4 w-4" />
                    <span>Free shipping over 500 ETB</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <Clock className="h-4 w-4" />
                    <span>Funds held until delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
