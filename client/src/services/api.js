import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  resendVerification: () => api.post('/auth/resend-verification'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  getAddresses: () => api.get('/users/addresses'),
  createAddress: (addressData) => api.post('/users/addresses', addressData),
  updateAddress: (id, addressData) => api.put(`/users/addresses/${id}`, addressData),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  getDashboard: () => api.get('/users/dashboard'),
  getReviews: (params) => api.get('/users/reviews', { params }),
  createReview: (reviewData) => api.post('/users/reviews', reviewData),
};

// Product API
export const productAPI = {
  getProducts: (params) => api.get('/products', { params }),
  getProduct: (id) => api.get(`/products/${id}`),
  getCategories: () => api.get('/products/categories/list'),
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  getSellerProducts: (params) => api.get('/products/seller/my-products', { params }),
};

// Order API
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: (params) => api.get('/orders/my-orders', { params }),
  getOrder: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, statusData) => api.patch(`/orders/${id}/status`, statusData),
  cancelOrder: (id) => api.patch(`/orders/${id}/cancel`),
  getSellerOrders: (params) => api.get('/orders/seller/my-orders', { params }),
};

// Payment API
export const paymentAPI = {
  createPaymentIntent: (paymentData) => api.post('/payments/create-intent', paymentData),
  processPayment: (paymentData) => api.post('/payments/process', paymentData),
  getPaymentStatus: (paymentId) => api.get(`/payments/status/${paymentId}`),
  getPaymentHistory: (params) => api.get('/payments/history', { params }),
};

// Seller API
export const sellerAPI = {
  createSellerProfile: (sellerData) => api.post('/sellers/register', sellerData),
  getSellerProfile: () => api.get('/sellers/profile'),
  updateSellerProfile: (sellerData) => api.put('/sellers/profile', sellerData),
  submitKYC: (documents) => api.post('/sellers/kyc', { documents }),
  getSellerDashboard: () => api.get('/sellers/dashboard'),
  getSellerAnalytics: (params) => api.get('/sellers/analytics', { params }),
  getPayouts: (params) => api.get('/sellers/payouts', { params }),
  requestPayout: (payoutData) => api.post('/sellers/payouts/request', payoutData),
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (id, status) => api.patch(`/admin/users/${id}/status`, status),
  getSellers: (params) => api.get('/admin/sellers', { params }),
  updateSellerKYC: (id, kycStatus) => api.patch(`/admin/sellers/${id}/kyc`, kycStatus),
  getProducts: (params) => api.get('/admin/products', { params }),
  updateProductStatus: (id, status) => api.patch(`/admin/products/${id}/status`, status),
  getOrders: (params) => api.get('/admin/orders', { params }),
  getAnalytics: (params) => api.get('/admin/analytics', { params }),
};

export default api;
