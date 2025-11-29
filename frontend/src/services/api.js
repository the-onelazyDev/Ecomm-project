/**
 * API Service for E-commerce Frontend
 * Handles all HTTP requests to the backend
 */

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cart API
export const cartAPI = {
  getCart: (userId) => api.get(`/cart/${userId}`),
  addToCart: (userId, item) => api.post(`/cart/${userId}/add`, item),
  removeFromCart: (userId, itemId) => api.delete(`/cart/${userId}/item/${itemId}`),
  clearCart: (userId) => api.delete(`/cart/${userId}`),
};

// Checkout API
export const checkoutAPI = {
  checkout: (userId, discountCode) => api.post(`/checkout/${userId}`, { discountCode }),
  validateDiscount: (code, userId) => api.post('/checkout/validate-discount', { code, userId }),
};

// Admin API
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  generateDiscountCode: () => api.post('/admin/discount-code'),
  getDiscountCodes: () => api.get('/admin/discount-codes'),
  getOrders: () => api.get('/admin/orders'),
  resetAllData: () => api.delete('/admin/reset'),
};

export default api;
