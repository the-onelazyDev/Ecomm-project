/**
 * Checkout Routes
 * Handles order checkout with discount code validation
 */

const express = require('express');
const router = express.Router();
const store = require('../store');

/**
 * POST /api/checkout/validate-discount
 * Validate a discount code without using it
 * Body: { code, userId }
 */
router.post('/validate-discount', (req, res) => {
  try {
    const { code, userId } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Discount code is required'
      });
    }

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }

    const validation = store.validateDiscountCode(code, userId);
    
    res.json({
      success: validation.valid,
      message: validation.message || 'Discount code is valid',
      discountPercentage: validation.discountPercentage || 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * POST /api/checkout/:userId
 * Process checkout for user's cart
 * Body: { discountCode? }
 */
router.post('/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const { discountCode } = req.body;

    const result = store.checkout(userId, discountCode);
    
    res.json({
      success: true,
      message: 'Checkout successful',
      order: result.order,
      newDiscountCode: result.newDiscountCode
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
