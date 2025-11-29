/**
 * Integration Tests for API Routes
 */

const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');
const cartRoutes = require('../routes/cart');
const checkoutRoutes = require('../routes/checkout');
const adminRoutes = require('../routes/admin');
const store = require('../store');

// Create test app
const app = express();
app.use(bodyParser.json());
app.use('/api/cart', cartRoutes);
app.use('/api/checkout', checkoutRoutes);
app.use('/api/admin', adminRoutes);

describe('API Routes', () => {
  beforeEach(() => {
    // Reset store before each test
    store.reset();
  });

  describe('Cart Routes', () => {
    test('GET /api/cart/:userId - should return empty cart for new user', async () => {
      const response = await request(app)
        .get('/api/cart/user1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.cart.items).toHaveLength(0);
      expect(response.body.cart.total).toBe(0);
    });

    test('POST /api/cart/:userId/add - should add item to cart', async () => {
      const item = {
        id: 'item1',
        name: 'Test Product',
        price: 100,
        quantity: 2
      };

      const response = await request(app)
        .post('/api/cart/user1/add')
        .send(item)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.cart.items).toHaveLength(1);
      expect(response.body.cart.total).toBe(200);
    });

    test('POST /api/cart/:userId/add - should reject invalid item', async () => {
      const item = {
        id: 'item1',
        name: 'Test Product',
        price: -100, // Invalid price
        quantity: 2
      };

      const response = await request(app)
        .post('/api/cart/user1/add')
        .send(item)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('positive');
    });

    test('DELETE /api/cart/:userId/item/:itemId - should remove item from cart', async () => {
      // Add item first
      await request(app)
        .post('/api/cart/user1/add')
        .send({
          id: 'item1',
          name: 'Product 1',
          price: 100,
          quantity: 1
        });

      // Remove item
      const response = await request(app)
        .delete('/api/cart/user1/item/item1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.cart.items).toHaveLength(0);
    });

    test('DELETE /api/cart/:userId - should clear cart', async () => {
      // Add items
      await request(app)
        .post('/api/cart/user1/add')
        .send({
          id: 'item1',
          name: 'Product 1',
          price: 100,
          quantity: 1
        });

      // Clear cart
      const response = await request(app)
        .delete('/api/cart/user1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('cleared');
    });
  });

  describe('Checkout Routes', () => {
    test('POST /api/checkout/:userId - should process checkout', async () => {
      // Add item to cart
      await request(app)
        .post('/api/cart/user1/add')
        .send({
          id: 'item1',
          name: 'Product 1',
          price: 100,
          quantity: 2
        });

      // Checkout
      const response = await request(app)
        .post('/api/checkout/user1')
        .send({})
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.order.total).toBe(200);
      expect(response.body.order.orderId).toBe(1);
    });

    test('POST /api/checkout/:userId - should apply discount code', async () => {
      // Generate discount code
      const discountResponse = await request(app)
        .post('/api/admin/discount-code')
        .expect(200);

      const discountCode = discountResponse.body.discountCode.code;

      // Add item to cart
      await request(app)
        .post('/api/cart/user1/add')
        .send({
          id: 'item1',
          name: 'Product 1',
          price: 100,
          quantity: 2
        });

      // Checkout with discount
      const response = await request(app)
        .post('/api/checkout/user1')
        .send({ discountCode })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.order.discountAmount).toBe(20);
      expect(response.body.order.total).toBe(180);
    });

    test('POST /api/checkout/:userId - should fail for empty cart', async () => {
      const response = await request(app)
        .post('/api/checkout/user1')
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('empty');
    });

    test('POST /api/checkout/validate-discount - should validate discount code', async () => {
      // Generate discount code
      const discountResponse = await request(app)
        .post('/api/admin/discount-code')
        .expect(200);

      const discountCode = discountResponse.body.discountCode.code;

      // Validate
      const response = await request(app)
        .post('/api/checkout/validate-discount')
        .send({ code: discountCode })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.discountPercentage).toBe(10);
    });
  });

  describe('Admin Routes', () => {
    test('GET /api/admin/stats - should return statistics', async () => {
      const response = await request(app)
        .get('/api/admin/stats')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.stats).toHaveProperty('totalItemsSold');
      expect(response.body.stats).toHaveProperty('totalRevenue');
      expect(response.body.stats).toHaveProperty('totalDiscount');
      expect(response.body.stats).toHaveProperty('discountCodesGenerated');
    });

    test('POST /api/admin/discount-code - should generate discount code', async () => {
      const response = await request(app)
        .post('/api/admin/discount-code')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.discountCode).toHaveProperty('code');
      expect(response.body.discountCode.discountPercentage).toBe(10);
    });

    test('GET /api/admin/discount-codes - should return all discount codes', async () => {
      // Generate a code
      await request(app).post('/api/admin/discount-code');

      const response = await request(app)
        .get('/api/admin/discount-codes')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.discountCodes).toHaveLength(1);
    });

    test('GET /api/admin/orders - should return all orders', async () => {
      // Create an order
      await request(app)
        .post('/api/cart/user1/add')
        .send({
          id: 'item1',
          name: 'Product 1',
          price: 100,
          quantity: 1
        });

      await request(app).post('/api/checkout/user1').send({});

      const response = await request(app)
        .get('/api/admin/orders')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.orders).toHaveLength(1);
    });
  });
});
