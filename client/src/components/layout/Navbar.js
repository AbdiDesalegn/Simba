import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X,
  Search,
  Sun,
  Moon,
  Sparkles
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
  };

  const navigation = [
    { name: 'Products', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const buyerNavigation = [
    { name: 'My Orders', href: '/orders' },
    { name: 'Wishlist', href: '/wishlist' },
  ];

  const sellerNavigation = [
    { name: 'My Products', href: '/seller/products' },
    { name: 'Orders', href: '/seller/orders' },
    { name: 'Analytics', href: '/seller/analytics' },
    { name: 'Payouts', href: '/seller/payouts' },
  ];

  const adminNavigation = [
    { name: 'Users', href: '/admin/users' },
    { name: 'Sellers', href: '/admin/sellers' },
    { name: 'Products', href: '/admin/products' },
    { name: 'Orders', href: '/admin/orders' },
    { name: 'Reports', href: '/admin/reports' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-nav relative"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link to="/" className="flex items-center group">
              <div className="relative">
                <div className="h-12 w-12 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl flex items-center justify-center shadow-neon-blue group-hover:shadow-glow transition-all duration-300">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl opacity-0 group-hover:opacity-30 blur transition-all duration-300"></div>
              </div>
              <span className="ml-4 text-2xl font-bold text-neon bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Simba
              </span>
            </Link>
          </motion.div>

          {/* Search Bar */}
          <div className="flex-1 flex items-center justify-center px-2 lg:ml-6 lg:justify-end">
            <div className="max-w-lg w-full lg:max-w-xs">
              <form onSubmit={handleSearch} className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-glass w-full pl-12 pr-4 py-3"
                />
              </form>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:ml-6 lg:flex lg:space-x-8 lg:items-center">
            {/* Public Navigation */}
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-text-secondary hover:text-text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}

            {/* Role-based Navigation */}
            {isAuthenticated && user?.role === 'BUYER' && (
              <>
                {buyerNavigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-text-secondary hover:text-text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </>
            )}

            {isAuthenticated && user?.role === 'SELLER' && (
              <>
                {sellerNavigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-text-secondary hover:text-text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </>
            )}

            {isAuthenticated && user?.role === 'ADMIN' && (
              <>
                {adminNavigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-text-secondary hover:text-text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </>
            )}
            
            {/* Theme Toggle - Bold Style */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="ml-4 px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 hover:shadow-glow"
              style={{ 
                background: 'var(--accent-primary)',
                color: 'white',
                border: '2px solid var(--accent-primary)',
                boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
              }}
            >
              <div className="flex items-center space-x-2">
                {isDarkMode ? (
                  <>
                    <Sun className="h-4 w-4" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>Dark</span>
                  </>
                )}
              </div>
            </motion.button>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">

            {/* Cart - Only for Buyers */}
            {isAuthenticated && user?.role === 'BUYER' && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link
                  to="/cart"
                  className="relative p-3 rounded-xl glass hover:shadow-glow transition-all duration-300"
                >
                  <ShoppingCart className="h-6 w-6 text-text-primary" />
                  {itemCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 h-6 w-6 bg-gradient-to-r from-neon-blue to-neon-purple text-white text-xs rounded-full flex items-center justify-center shadow-neon-blue"
                    >
                      {itemCount}
                    </motion.span>
                  )}
                </Link>
              </motion.div>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-3 rounded-xl glass hover:shadow-glow transition-all duration-300"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {user?.firstName?.[0]}
                    </span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-text-primary">
                    {user?.firstName}
                  </span>
                </motion.button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 glass-modal z-50"
                    >
                      <div className="px-4 py-3 border-b border-border-color/50">
                        <p className="text-sm font-medium text-text-primary">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-sm text-text-muted">{user?.email}</p>
                      </div>
                      
                      <Link
                        to="/profile"
                        className="block px-4 py-3 text-sm text-text-secondary hover:bg-glass-white hover:text-text-primary transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        Profile Settings
                      </Link>
                      
                      <Link
                        to="/orders"
                        className="block px-4 py-3 text-sm text-text-secondary hover:bg-glass-white hover:text-text-primary transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        My Orders
                      </Link>
                      
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-3 text-sm text-text-secondary hover:bg-red-500/10 hover:text-red-400 transition-colors duration-200"
                      >
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-text-secondary hover:text-text-primary px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="btn-neon"
                >
                  Sign up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 rounded-xl glass hover:shadow-glow transition-all duration-300"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-text-primary" />
              ) : (
                <Menu className="h-6 w-6 text-text-primary" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden glass-card mx-4 mb-4"
            >
              <div className="px-4 pt-4 pb-4 space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="block px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-glass-white transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Theme Toggle - Mobile */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={toggleTheme}
                  className="w-full mx-4 my-2 px-4 py-3 rounded-lg font-bold text-sm transition-all duration-300 hover:shadow-glow"
                  style={{ 
                    background: 'var(--accent-primary)',
                    color: 'white',
                    border: '2px solid var(--accent-primary)',
                    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
                  }}
                >
                  <div className="flex items-center justify-center space-x-2">
                    {isDarkMode ? (
                      <>
                        <Sun className="h-4 w-4" />
                        <span>Switch to Light Mode</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-4 w-4" />
                        <span>Switch to Dark Mode</span>
                      </>
                    )}
                  </div>
                </motion.button>
                
                {isAuthenticated ? (
                  <>
                    {user?.role === 'BUYER' && buyerNavigation.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-glass-white transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    
                    {user?.role === 'SELLER' && sellerNavigation.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-glass-white transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    
                    {user?.role === 'ADMIN' && adminNavigation.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-glass-white transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-red-500/10 hover:text-red-400 transition-colors duration-200"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-glass-white transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/register"
                      className="block px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-glass-white transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;