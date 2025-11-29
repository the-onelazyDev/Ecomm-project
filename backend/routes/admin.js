/**
 * Admin Routes
 * Handles admin operations: stats, discount code management, order history
 */

const express = require('express');
const router = express.Router();
const store = require('../store');

/**
 * GET /api/admin/stats
 * Get store statistics
 */
router.get('/stats', (req, res) => {
  try {
    const stats = store.getStats();
    
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * POST /api/admin/discount-code
 * Manually generate a discount code
 */
router.post('/discount-code', (req, res) => {
  try {
    const discountCode = store.createDiscountCode();
    
    res.json({
      success: true,
      message: 'Discount code generated',
      discountCode
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * GET /api/admin/discount-codes
 * Get all discount codes
 */
router.get('/discount-codes', (req, res) => {
  try {
    const discountCodes = store.getAllDiscountCodes();
    
    res.json({
      success: true,
      discountCodes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * GET /api/admin/orders
 * Get all orders
 */
router.get('/orders', (req, res) => {
  try {
    const orders = store.getAllOrders();
    
    res.json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * DELETE /api/admin/reset
 * Clear all data (orders, carts, discount codes, statistics)
 */
router.delete('/reset', (req, res) => {
  try {
    store.reset();
    
    res.json({
      success: true,
      message: 'All data cleared successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
