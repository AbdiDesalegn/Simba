import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { adminAPI } from '../../services/api';
import { 
  Store, 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle, 
  XCircle, 
  Mail, 
  Phone, 
  Calendar,
  Shield,
  Eye,
  Edit,
  Trash2,
  Ban,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Package
} from 'lucide-react';

const AdminSellers = () => {
  const { isDarkMode } = useTheme();
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [showSellerModal, setShowSellerModal] = useState(false);

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    try {
      const response = await adminAPI.getSellers({});
      setSellers(response.data.data.sellers);
    } catch (error) {
      console.error('Error fetching sellers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKYCUpdate = async (sellerId, kycStatus) => {
    try {
      await adminAPI.updateSellerKYC(sellerId, kycStatus);
      fetchSellers(); // Refresh the list
    } catch (error) {
      console.error('Error updating seller KYC:', error);
    }
  };

  const filteredSellers = sellers.filter(seller => {
    const matchesSearch = seller.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.user?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.user?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.user?.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || 
                         (statusFilter === 'VERIFIED' && seller.isKycVerified) ||
                         (statusFilter === 'PENDING' && !seller.isKycVerified) ||
                         (statusFilter === 'ACTIVE' && seller.isActive);
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeColor = (seller) => {
    if (seller.isKycVerified && seller.isActive) return 'bg-green-500/10 text-green-500';
    if (!seller.isKycVerified) return 'bg-yellow-500/10 text-yellow-500';
    if (!seller.isActive) return 'bg-red-500/10 text-red-500';
    return 'bg-gray-500/10 text-gray-500';
  };

  const getStatusText = (seller) => {
    if (seller.isKycVerified && seller.isActive) return 'Verified';
    if (!seller.isKycVerified) return 'Pending KYC';
    if (!seller.isActive) return 'Suspended';
    return 'Unknown';
  };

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
          <p style={{ color: 'var(--text-primary)' }}>Loading sellers...</p>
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
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center mb-4">
            <Store className="h-8 w-8 mr-3" style={{ color: 'var(--accent-primary)' }} />
            <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Seller Management
            </h1>
          </div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Manage seller accounts, KYC verification, and business information
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="glass-card p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                Search Sellers
              </label>
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-glass w-full pl-10"
                  placeholder="Search by business name or owner..."
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-glass w-full"
              >
                <option value="ALL">All Status</option>
                <option value="VERIFIED">Verified</option>
                <option value="PENDING">Pending KYC</option>
                <option value="ACTIVE">Active</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="btn-glow w-full">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </button>
            </div>
          </div>
        </motion.div>

        {/* Sellers Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {filteredSellers.map((seller, index) => (
            <motion.div
              key={seller.id}
              className="card-floating p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center mr-3">
                    <Store className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {seller.businessName}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {seller.user?.firstName} {seller.user?.lastName}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(seller)}`}>
                  {getStatusText(seller)}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {seller.user?.email}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {seller.user?.phone || 'No phone'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Joined {new Date(seller.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-lg font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {seller.products?.length || 0}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Products
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {seller.orders?.length || 0}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Orders
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedSeller(seller);
                    setShowSellerModal(true);
                  }}
                  className="flex-1 btn-glow text-sm"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </motion.button>
                {!seller.isKycVerified && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleKYCUpdate(seller.id, 'APPROVED')}
                    className="glass-card p-2 rounded-lg hover:shadow-glow transition-all duration-300"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleKYCUpdate(seller.id, 'REJECTED')}
                  className="glass-card p-2 rounded-lg hover:shadow-glow transition-all duration-300"
                >
                  <XCircle className="h-4 w-4 text-red-500" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Seller Details Modal */}
        {showSellerModal && selectedSeller && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="glass-modal max-w-2xl w-full p-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Seller Details
                </h3>
                <button
                  onClick={() => setShowSellerModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <MoreVertical className="h-5 w-5" style={{ color: 'var(--text-secondary)' }} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                      <Store className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {selectedSeller.businessName}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {selectedSeller.businessType}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {selectedSeller.user?.email}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {selectedSeller.user?.phone || 'No phone number'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Joined {new Date(selectedSeller.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                        KYC Status
                      </label>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(selectedSeller)}`}>
                        {getStatusText(selectedSeller)}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                        Tax ID
                      </label>
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {selectedSeller.taxId}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                        {selectedSeller.products?.length || 0}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Products
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                        {selectedSeller.orders?.length || 0}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Orders
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                        {selectedSeller.revenue || 0}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Revenue
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
                {!selectedSeller.isKycVerified && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleKYCUpdate(selectedSeller.id, 'APPROVED');
                      setShowSellerModal(false);
                    }}
                    className="btn-glow flex-1 flex items-center justify-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve KYC
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSellerModal(false)}
                  className="glass-card flex-1 py-2"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminSellers;