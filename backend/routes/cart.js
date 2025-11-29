/**
 * Cart Routes
 * Handles cart operations: add items, view cart, remove items
 */

const express = require('express');
const router = express.Router();
const store = require('../store');

/**
 * GET /api/cart/:userId
 * Get user's cart
 */
router.get('/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const cart = store.getCart(userId);
    res.json({
      success: true,
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * POST /api/cart/:userId/add
 * Add item to cart
 * Body: { id, name, price, quantity }
 */
router.post('/:userId/add', (req, res) => {
  try {
    const { userId } = req.params;
    const { id, name, price, quantity } = req.body;

    // Validation
    if (!id || !name || price === undefined || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: id, name, price, quantity'
      });
    }

    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Price must be a positive number'
      });
    }

    if (typeof quantity !== 'number' || quantity <= 0 || !Number.isInteger(quantity)) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a positive integer'
      });
    }

    const cart = store.addToCart(userId, { id, name, price, quantity });
    
    res.json({
      success: true,
      message: 'Item added to cart',
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * DELETE /api/cart/:userId/item/:itemId
 * Remove item from cart
 */
router.delete('/:userId/item/:itemId', (req, res) => {
  try {
    const { userId, itemId } = req.params;
    const cart = store.removeFromCart(userId, itemId);
    
    res.json({
      success: true,
      message: 'Item removed from cart',
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * DELETE /api/cart/:userId
 * Clear user's cart
 */
router.delete('/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    store.clearCart(userId);
    
    res.json({
      success: true,
      message: 'Cart cleared'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
