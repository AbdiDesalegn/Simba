import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useCart } from '../contexts/CartContext';
import { productAPI } from '../services/api';
import { 
  Star, 
  Heart, 
  Share2, 
  ShoppingCart, 
  MessageCircle, 
  User, 
  Mail, 
  Phone, 
  MapPin,
  ArrowLeft,
  CheckCircle,
  X,
  Send
} from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem, getItemQuantity } = useCart();
  const { isDarkMode } = useTheme();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageData, setMessageData] = useState({
    subject: '',
    message: '',
    email: '',
    phone: ''
  });
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await productAPI.getProduct(id);
      setProduct(response.data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const handleMessageSubmit = (e) => {
    e.preventDefault();
    // In a real implementation, you would send this to your messaging API
    console.log('Message to seller:', messageData);
    setMessageSent(true);
    setTimeout(() => {
      setShowMessageModal(false);
      setMessageSent(false);
      setMessageData({ subject: '', message: '', email: '', phone: '' });
    }, 2000);
  };

  const handleMessageChange = (e) => {
    setMessageData({
      ...messageData,
      [e.target.name]: e.target.value
    });
  };

  const openMessageModal = () => {
    setMessageData({
      subject: `Inquiry about ${product?.name}`,
      message: '',
      email: '',
      phone: ''
    });
    setShowMessageModal(true);
  };

  const images = product?.images ? JSON.parse(product.images) : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <motion.div 
          className="glass-card p-8 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--accent-primary)' }}></div>
          <p style={{ color: 'var(--text-primary)' }}>Loading product...</p>
        </motion.div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <motion.div 
          className="glass-card p-8 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <X className="h-16 w-16 mx-auto mb-4 text-red-500" />
          <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Product not found</h1>
          <p style={{ color: 'var(--text-secondary)' }}>The product you're looking for doesn't exist.</p>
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
        {/* Breadcrumb */}
        <motion.nav 
          className="flex items-center space-x-2 text-sm mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a href="/" className="hover:opacity-80" style={{ color: 'var(--text-secondary)' }}>Home</a>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <a href="/products" className="hover:opacity-80" style={{ color: 'var(--text-secondary)' }}>Products</a>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ color: 'var(--text-primary)' }}>{product.name}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="aspect-square glass-card rounded-lg overflow-hidden">
              <img
                src={images[selectedImage] || '/placeholder.jpg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square glass-card rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-accent-primary' : 'border-transparent'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                {product.name}
              </h1>
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.averageRating || 0)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {product.averageRating || 0} ({product.reviewCount || 0} reviews)
                </span>
              </div>
            </div>

            <div className="text-4xl font-bold mb-6" style={{ color: 'var(--accent-primary)' }}>
              {product.price.toLocaleString()} ETB
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                Description
              </h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {product.description}
              </p>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                Product Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>Category:</span>
                  <span className="ml-2" style={{ color: 'var(--text-primary)' }}>{product.category}</span>
                </div>
                <div>
                  <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>Stock:</span>
                  <span className="ml-2" style={{ color: 'var(--text-primary)' }}>{product.stock} available</span>
                </div>
                <div>
                  <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>SKU:</span>
                  <span className="ml-2" style={{ color: 'var(--text-primary)' }}>{product.sku}</span>
                </div>
                <div>
                  <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>Weight:</span>
                  <span className="ml-2" style={{ color: 'var(--text-primary)' }}>{product.weight} kg</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center">
                <label htmlFor="quantity" className="text-sm font-medium mr-2" style={{ color: 'var(--text-secondary)' }}>
                  Quantity:
                </label>
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="input-glass px-3 py-2 text-sm"
                >
                  {[...Array(Math.min(product.stock, 10))].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex space-x-4 mb-8">
              <motion.button
                onClick={handleAddToCart}
                className="btn-glow flex-1 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </motion.button>
              <motion.button 
                className="glass-card p-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart className="h-6 w-6" style={{ color: 'var(--accent-primary)' }} />
              </motion.button>
              <motion.button 
                className="glass-card p-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 className="h-6 w-6" style={{ color: 'var(--accent-primary)' }} />
              </motion.button>
            </div>

            {/* Seller Info */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                Sold by
              </h3>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center">
                  <User className="h-6 w-6" style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div>
                  <div className="font-medium text-lg" style={{ color: 'var(--text-primary)' }}>
                    {product.seller?.businessName || 'Unknown Store'}
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {product.seller?.user?.firstName} {product.seller?.user?.lastName}
                  </div>
                </div>
              </div>
              <motion.button
                onClick={openMessageModal}
                className="btn-glow w-full flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Contact Seller
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="glass-modal max-w-md w-full p-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {messageSent ? (
              <div className="text-center">
                <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-500" />
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Your message has been sent to the seller. They will get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Contact Seller
                  </h3>
                  <button
                    onClick={() => setShowMessageModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    <X className="h-5 w-5" style={{ color: 'var(--text-secondary)' }} />
                  </button>
                </div>

                <form onSubmit={handleMessageSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={messageData.subject}
                      onChange={handleMessageChange}
                      className="input-glass w-full"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={messageData.email}
                      onChange={handleMessageChange}
                      className="input-glass w-full"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={messageData.phone}
                      onChange={handleMessageChange}
                      className="input-glass w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={messageData.message}
                      onChange={handleMessageChange}
                      rows={4}
                      className="input-glass w-full"
                      placeholder="Ask about the product, shipping, or any other questions..."
                      required
                    />
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      type="button"
                      onClick={() => setShowMessageModal(false)}
                      className="glass-card flex-1 py-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      className="btn-glow flex-1 flex items-center justify-center"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </motion.button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ProductDetail;