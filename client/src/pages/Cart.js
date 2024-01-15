import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft, 
  CreditCard,
  Truck,
  Shield
} from 'lucide-react';

const Cart = () => {
  const { items, getTotalPrice, clearCart, updateQuantity, removeItem } = useCart();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const subtotal = getTotalPrice();
  const shipping = subtotal > 500 ? 0 : 50; // Free shipping over 500 ETB
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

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
            <Link 
              to="/products"
              className="p-2 rounded-lg glass hover:shadow-glow transition-all duration-300"
            >
              <ArrowLeft className="h-5 w-5" style={{ color: 'var(--text-primary)' }} />
            </Link>
            <div>
              <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Shopping Cart
              </h1>
              <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                {items.length} item{items.length !== 1 ? 's' : ''} in your cart
              </p>
            </div>
          </div>
        </motion.div>

        {items.length === 0 ? (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass-card p-12 max-w-md mx-auto">
              <ShoppingCart className="h-16 w-16 mx-auto mb-6" style={{ color: 'var(--text-muted)' }} />
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Your cart is empty
              </h3>
              <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
                Start shopping to add items to your cart
              </p>
              <Link 
                to="/products"
                className="btn-glow inline-flex items-center"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <motion.div 
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="glass-card p-6">
                <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                  Cart Items
                </h2>
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-4 rounded-xl glass hover:shadow-glow transition-all duration-300"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden">
                        <img
                          src={item.image || '/placeholder.jpg'}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {item.name}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {item.category}
                        </p>
                        <p className="text-lg font-bold mt-1" style={{ color: 'var(--accent-primary)' }}>
                          {item.price} ETB
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="p-2 rounded-lg glass hover:shadow-glow transition-all duration-300"
                        >
                          <Minus className="h-4 w-4" style={{ color: 'var(--text-primary)' }} />
                        </button>
                        <span className="w-12 text-center font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="p-2 rounded-lg glass hover:shadow-glow transition-all duration-300"
                        >
                          <Plus className="h-4 w-4" style={{ color: 'var(--text-primary)' }} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-bold" style={{ color: 'var(--accent-primary)' }}>
                          {(item.price * item.quantity).toFixed(2)} ETB
                        </p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-sm text-red-500 hover:text-red-700 transition-colors duration-200 flex items-center mt-1"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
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
                  <div className="border-t pt-4" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="flex justify-between text-xl font-bold">
                      <span style={{ color: 'var(--text-primary)' }}>Total</span>
                      <span style={{ color: 'var(--accent-primary)' }}>{total.toFixed(2)} ETB</span>
                    </div>
                  </div>
                </div>

                {shipping > 0 && (
                  <div className="mb-6 p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Add {(500 - subtotal).toFixed(2)} ETB more for free shipping!
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <Link 
                    to="/checkout"
                    className="btn-glow w-full flex items-center justify-center"
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Proceed to Checkout
                  </Link>
                  
                  <button 
                    onClick={clearCart}
                    className="glass-card w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-glow"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Clear Cart
                  </button>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center space-x-3">
                    <Truck className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Free shipping over 500 ETB
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Secure escrow payment
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
