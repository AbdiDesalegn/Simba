import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { adminAPI } from '../../services/api';
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Clock,
  DollarSign,
  User,
  Store,
  Calendar,
  Package,
  Truck,
  Mail
} from 'lucide-react';

const AdminOrders = () => {
  const { isDarkMode } = useTheme();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await adminAPI.getOrders({});
      setOrders(response.data.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500/10 text-yellow-500';
      case 'PAID': return 'bg-blue-500/10 text-blue-500';
      case 'SHIPPED': return 'bg-purple-500/10 text-purple-500';
      case 'DELIVERED': return 'bg-green-500/10 text-green-500';
      case 'CANCELLED': return 'bg-red-500/10 text-red-500';
      case 'REFUNDED': return 'bg-gray-500/10 text-gray-500';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING': return Clock;
      case 'PAID': return CheckCircle;
      case 'SHIPPED': return Truck;
      case 'DELIVERED': return Package;
      case 'CANCELLED': return XCircle;
      case 'REFUNDED': return AlertTriangle;
      default: return Clock;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.buyer?.user?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.buyer?.user?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.seller?.businessName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
          <p style={{ color: 'var(--text-primary)' }}>Loading orders...</p>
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
            <ShoppingCart className="h-8 w-8 mr-3" style={{ color: 'var(--accent-primary)' }} />
            <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Order Management
            </h1>
          </div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Monitor and manage all platform orders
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
                Search Orders
              </label>
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-glass w-full pl-10"
                  placeholder="Search by order ID, buyer, or seller..."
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
                <option value="PENDING">Pending</option>
                <option value="PAID">Paid</option>
                <option value="SHIPPED">Shipped</option>
                <option value="DELIVERED">Delivered</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="REFUNDED">Refunded</option>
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

        {/* Orders Table */}
        <motion.div 
          className="glass-card overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Order ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Buyer
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Seller
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order, index) => {
                  const StatusIcon = getStatusIcon(order.status);
                  return (
                    <motion.tr
                      key={order.id}
                      className="border-b hover:bg-glass-white transition-colors duration-200"
                      style={{ borderColor: 'var(--border-color)' }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <StatusIcon className="h-4 w-4 mr-2" style={{ color: 'var(--accent-primary)' }} />
                          <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
                            #{order.id.slice(-8)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center mr-3">
                            <span className="text-white text-xs font-semibold">
                              {order.buyer?.user?.firstName?.[0]}{order.buyer?.user?.lastName?.[0]}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                              {order.buyer?.user?.firstName} {order.buyer?.user?.lastName}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                              {order.buyer?.user?.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <Store className="h-4 w-4 mr-2" style={{ color: 'var(--text-muted)' }} />
                          <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                            {order.seller?.businessName}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <DollarSign className="h-4 w-4 mr-1" style={{ color: 'var(--accent-primary)' }} />
                          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {order.total?.toLocaleString()} ETB
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            setSelectedOrder(order);
                            setShowOrderModal(true);
                          }}
                          className="p-2 glass-card rounded-lg hover:shadow-glow transition-all duration-300"
                        >
                          <Eye className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                        </motion.button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Order Details Modal */}
        {showOrderModal && selectedOrder && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="glass-modal max-w-4xl w-full p-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Order Details
                </h3>
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <MoreVertical className="h-5 w-5" style={{ color: 'var(--text-secondary)' }} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Order Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Order ID:</span>
                        <span className="text-sm font-mono" style={{ color: 'var(--text-primary)' }}>
                          #{selectedOrder.id.slice(-8)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(selectedOrder.status)}`}>
                          {selectedOrder.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total:</span>
                        <span className="text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
                          {selectedOrder.total?.toLocaleString()} ETB
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Date:</span>
                        <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                          {new Date(selectedOrder.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Buyer Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                          {selectedOrder.buyer?.user?.firstName} {selectedOrder.buyer?.user?.lastName}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {selectedOrder.buyer?.user?.email}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Seller Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Store className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                          {selectedOrder.seller?.businessName}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Order Items
                    </h4>
                    <div className="space-y-2">
                      {selectedOrder.items?.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 glass-card rounded-lg">
                          <img
                            src={item.product?.images ? JSON.parse(item.product.images)[0] : '/placeholder.jpg'}
                            alt={item.product?.name}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                              {item.product?.name}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                              Qty: {item.quantity} × {item.price?.toLocaleString()} ETB
                            </p>
                          </div>
                          <span className="text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
                            {(item.quantity * item.price)?.toLocaleString()} ETB
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Shipping Address
                    </h4>
                    <div className="p-3 glass-card rounded-lg">
                      <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {selectedOrder.shippingAddress?.firstName} {selectedOrder.shippingAddress?.lastName}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {selectedOrder.shippingAddress?.address1}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {selectedOrder.shippingAddress?.country} {selectedOrder.shippingAddress?.zipCode}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowOrderModal(false)}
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

export default AdminOrders;