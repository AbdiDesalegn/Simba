import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { adminAPI } from '../../services/api';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Store, 
  Package, 
  ShoppingCart, 
  DollarSign,
  Download,
  Calendar,
  Filter,
  RefreshCw,
  Activity,
  PieChart,
  LineChart
} from 'lucide-react';

const AdminReports = () => {
  const { isDarkMode } = useTheme();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30');
  const [reportType, setReportType] = useState('OVERVIEW');

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange, reportType]);

  const fetchAnalytics = async () => {
    try {
      const response = await adminAPI.getAnalytics({ 
        dateRange, 
        reportType 
      });
      setAnalytics(response.data.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = (format) => {
    // In a real implementation, this would generate and download the report
    console.log(`Exporting ${reportType} report as ${format}`);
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
          <p style={{ color: 'var(--text-primary)' }}>Loading analytics...</p>
        </motion.div>
      </div>
    );
  }

  const overviewStats = [
    {
      title: 'Total Revenue',
      value: `$${analytics?.totalRevenue?.toLocaleString() || 0}`,
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    },
    {
      title: 'Total Orders',
      value: analytics?.totalOrders || 0,
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Active Users',
      value: analytics?.activeUsers || 0,
      change: '+15.3%',
      changeType: 'positive',
      icon: Users,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      title: 'Active Sellers',
      value: analytics?.activeSellers || 0,
      change: '+6.7%',
      changeType: 'positive',
      icon: Store,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10'
    },
    {
      title: 'Total Products',
      value: analytics?.totalProducts || 0,
      change: '+22.1%',
      changeType: 'positive',
      icon: Package,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10'
    },
    {
      title: 'Conversion Rate',
      value: `${analytics?.conversionRate || 0}%`,
      change: '+3.2%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10'
    }
  ];

  const topSellers = analytics?.topSellers || [];
  const topProducts = analytics?.topProducts || [];
  const recentActivities = analytics?.recentActivities || [];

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
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 mr-3" style={{ color: 'var(--accent-primary)' }} />
              <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Analytics & Reports
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportReport('PDF')}
                className="btn-glow flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportReport('CSV')}
                className="glass-card flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </motion.button>
            </div>
          </div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Platform performance and business insights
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
                Date Range
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="input-glass w-full"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                Report Type
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="input-glass w-full"
              >
                <option value="OVERVIEW">Overview</option>
                <option value="REVENUE">Revenue</option>
                <option value="USERS">Users</option>
                <option value="ORDERS">Orders</option>
                <option value="PRODUCTS">Products</option>
              </select>
            </div>
            <div className="flex items-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchAnalytics}
                className="btn-glow w-full flex items-center justify-center"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Data
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Overview Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {overviewStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              className="card-floating p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                {stat.value}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {stat.title}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Sellers */}
          <motion.div 
            className="glass-card p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center mb-6">
              <Store className="h-6 w-6 mr-3" style={{ color: 'var(--accent-primary)' }} />
              <h2 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                Top Sellers
              </h2>
            </div>
            <div className="space-y-4">
              {topSellers.map((seller, index) => (
                <motion.div
                  key={seller.id}
                  className="flex items-center justify-between p-3 glass-card rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-semibold">
                        {seller.businessName[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {seller.businessName}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {seller.totalOrders} orders
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {seller.totalRevenue?.toLocaleString()} ETB
                    </p>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      #{index + 1}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Top Products */}
          <motion.div 
            className="glass-card p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center mb-6">
              <Package className="h-6 w-6 mr-3" style={{ color: 'var(--accent-primary)' }} />
              <h2 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                Top Products
              </h2>
            </div>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className="flex items-center space-x-3 p-3 glass-card rounded-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <img
                    src={product.images ? JSON.parse(product.images)[0] : '/placeholder.jpg'}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
                      {product.name}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {product.totalSales} sales
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm" style={{ color: 'var(--accent-primary)' }}>
                      {product.totalRevenue?.toLocaleString()} ETB
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      #{index + 1}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Activities */}
        <motion.div 
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center mb-6">
            <Activity className="h-6 w-6 mr-3" style={{ color: 'var(--accent-primary)' }} />
            <h2 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
              Recent Platform Activity
            </h2>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3 p-3 glass-card rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center flex-shrink-0">
                  <Activity className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {activity.message}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {activity.timestamp}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.type === 'success' ? 'bg-green-500/10 text-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500/10 text-yellow-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    {activity.type}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminReports;
