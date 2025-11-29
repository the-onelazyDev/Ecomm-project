/**
 * In-Memory Store for E-commerce Application
 * Manages carts, orders, discount codes, and statistics
 */

class Store {
  constructor() {
    // Store for user carts: { userId: { items: [...], total: 0 } }
    this.carts = {};
    
    // Store for orders: array of completed orders
    this.orders = [];
    
    // Store for discount codes: { code: { userId, used, discountPercentage, generatedAt, expiredAt, usedAt } }
    this.discountCodes = {};
    
    // Track user-specific order counts: { userId: orderCount }
    this.userOrderCounts = {};
    
    // Statistics tracking
    this.stats = {
      totalItemsSold: 0,
      totalRevenue: 0,
      totalDiscount: 0,
      discountCodesGenerated: 0
    };
    
    // Track active discount codes per user: { userId: activeCodeId }
    this.userActiveDiscounts = {};
    
    // Configuration
    this.discountOrderInterval = parseInt(process.env.DISCOUNT_ORDER_INTERVAL) || 5;
    this.discountPercentage = parseInt(process.env.DISCOUNT_PERCENTAGE) || 10;
  }

  /**
   * Get or initialize a cart for a user
   * @param {string} userId - User identifier
   * @returns {Object} User's cart
   */
  getCart(userId) {
    if (!this.carts[userId]) {
      this.carts[userId] = {
        items: [],
        total: 0
      };
    }
    return this.carts[userId];
  }

  /**
   * Add an item to user's cart
   * @param {string} userId - User identifier
   * @param {Object} item - Item to add { id, name, price, quantity }
   * @returns {Object} Updated cart
   */
  addToCart(userId, item) {
    const cart = this.getCart(userId);
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(i => i.id === item.id);
    
    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += item.quantity;
    } else {
      // Add new item
      cart.items.push({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      });
    }
    
    // Recalculate total
    cart.total = cart.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    
    return cart;
  }

  /**
   * Remove an item from cart
   * @param {string} userId - User identifier
   * @param {string} itemId - Item to remove
   * @returns {Object} Updated cart
   */
  removeFromCart(userId, itemId) {
    const cart = this.getCart(userId);
    cart.items = cart.items.filter(item => item.id !== itemId);
    cart.total = cart.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    return cart;
  }

  /**
   * Clear user's cart
   * @param {string} userId - User identifier
   */
  clearCart(userId) {
    this.carts[userId] = {
      items: [],
      total: 0
    };
  }

  /**
   * Generate a unique discount code
   * @returns {string} Discount code
   */
  generateDiscountCode() {
    // Uniblox-style short and impressive codes with discount percentage
    const prefixes = ['UNI', 'BLX', 'VIP', 'STAR', 'MEGA'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    
    // Generate 3-character alphanumeric code (reduced from 4 to keep total length short)
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude similar looking chars
    let randomPart = '';
    for (let i = 0; i < 3; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // Include discount percentage in the code
    // Format: PREFIX + PERCENTAGE + RANDOM (e.g., UNI10XYZ, BLX20ABC)
    return `${prefix}${this.discountPercentage}${randomPart}`;
  }

  /**
   * Create a new discount code for a specific user
   * @param {string} userId - User identifier
   * @returns {Object} Discount code details
   */
  createDiscountCode(userId) {
    const code = this.generateDiscountCode();
    this.discountCodes[code] = {
      userId,
      used: false,
      discountPercentage: this.discountPercentage,
      generatedAt: new Date().toISOString()
    };
    this.stats.discountCodesGenerated++;
    
    // Set as active discount for this user
    this.userActiveDiscounts[userId] = code;
    
    return {
      code,
      userId,
      discountPercentage: this.discountPercentage,
      used: false,
      generatedAt: new Date().toISOString()
    };
  }

  /**
   * Validate and use a discount code
   * @param {string} code - Discount code to validate
   * @param {string} userId - User identifier trying to use the code
   * @returns {Object} Validation result
   */
  validateDiscountCode(code, userId) {
    if (!code) {
      return { valid: false, message: 'No discount code provided' };
    }

    const discount = this.discountCodes[code];
    
    if (!discount) {
      return { valid: false, message: 'Invalid discount code' };
    }
    
    // Check if code belongs to this user
    if (discount.userId !== userId) {
      return { valid: false, message: 'This discount code belongs to another user' };
    }
    
    if (discount.used) {
      const message = discount.expiredAt 
        ? 'Discount code has expired' 
        : 'Discount code already used';
      return { valid: false, message };
    }
    
    return { valid: true, discountPercentage: discount.discountPercentage };
  }

  /**
   * Mark a discount code as used
   * @param {string} code - Discount code
   */
  useDiscountCode(code) {
    if (this.discountCodes[code]) {
      this.discountCodes[code].used = true;
      this.discountCodes[code].usedAt = new Date().toISOString();
      
      // Clear from user's active discount
      const userId = this.discountCodes[code].userId;
      if (this.userActiveDiscounts[userId] === code) {
        delete this.userActiveDiscounts[userId];
      }
    }
  }

  /**
   * Process checkout for a user
   * @param {string} userId - User identifier
   * @param {string} discountCode - Optional discount code
   * @returns {Object} Checkout result
   */
  checkout(userId, discountCode = null) {
    const cart = this.getCart(userId);
    
    if (cart.items.length === 0) {
      throw new Error('Cart is empty');
    }

    let subtotal = cart.total;
    let discountAmount = 0;
    let discountApplied = false;
    let newDiscountCode = null;

    // Apply discount code if provided
    if (discountCode) {
      const validation = this.validateDiscountCode(discountCode, userId);
      if (validation.valid) {
        discountAmount = (subtotal * validation.discountPercentage) / 100;
        this.useDiscountCode(discountCode);
        discountApplied = true;
        this.stats.totalDiscount += discountAmount;
      }
    }

    const total = subtotal - discountAmount;
    const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    // Create order
    const order = {
      orderId: this.orders.length + 1,
      userId,
      items: [...cart.items],
      subtotal,
      discountCode: discountApplied ? discountCode : null,
      discountAmount,
      total,
      itemCount,
      timestamp: new Date().toISOString()
    };

    this.orders.push(order);

    // Update user-specific order count
    this.userOrderCounts[userId] = (this.userOrderCounts[userId] || 0) + 1;

    // Update statistics
    this.stats.totalItemsSold += itemCount;
    this.stats.totalRevenue += total;

    // Clear cart
    this.clearCart(userId);

    // Generate new discount code for every nth order FOR THIS USER
    if (this.userOrderCounts[userId] % this.discountOrderInterval === 0) {
      // Expire user's previous unused discount code
      const oldCode = this.userActiveDiscounts[userId];
      if (oldCode && this.discountCodes[oldCode] && !this.discountCodes[oldCode].used) {
        this.discountCodes[oldCode].used = true;
        this.discountCodes[oldCode].expiredAt = new Date().toISOString();
      }
      
      newDiscountCode = this.createDiscountCode(userId);
    }

    return {
      order,
      newDiscountCode
    };
  }

  /**
   * Get all discount codes
   * @returns {Array} List of discount codes
   */
  getAllDiscountCodes() {
    return Object.entries(this.discountCodes).map(([code, details]) => ({
      code,
      ...details
    }));
  }

  /**
   * Get statistics
   * @returns {Object} Store statistics
   */
  getStats() {
    return {
      ...this.stats,
      totalOrders: this.orders.length,
      activeDiscountCodes: Object.values(this.discountCodes).filter(d => !d.used).length
    };
  }

  /**
   * Get all orders
   * @returns {Array} List of orders
   */
  getAllOrders() {
    return this.orders;
  }

  /**
   * Reset store (for testing purposes)
   */
  reset() {
    this.carts = {};
    this.orders = [];
    this.discountCodes = {};
    this.userOrderCounts = {};
    this.userActiveDiscounts = {};
    this.stats = {
      totalItemsSold: 0,
      totalRevenue: 0,
      totalDiscount: 0,
      discountCodesGenerated: 0
    };
  }
}

// Export singleton instance
module.exports = new Store();
