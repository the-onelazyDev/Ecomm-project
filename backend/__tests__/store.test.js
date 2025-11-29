/**
 * Unit Tests for In-Memory Store
 */

const Store = require('../store');

describe('Store', () => {
  let store;

  beforeEach(() => {
    // Create a new store instance for each test
    const StoreClass = require('../store').constructor;
    store = new StoreClass();
  });

  describe('Cart Operations', () => {
    test('should create empty cart for new user', () => {
      const cart = store.getCart('user1');
      expect(cart).toEqual({
        items: [],
        total: 0
      });
    });

    test('should add item to cart', () => {
      const item = {
        id: 'item1',
        name: 'Test Product',
        price: 100,
        quantity: 2
      };

      const cart = store.addToCart('user1', item);
      
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0]).toEqual(item);
      expect(cart.total).toBe(200);
    });

    test('should update quantity when adding existing item', () => {
      const item = {
        id: 'item1',
        name: 'Test Product',
        price: 100,
        quantity: 2
      };

      store.addToCart('user1', item);
      const cart = store.addToCart('user1', { ...item, quantity: 3 });
      
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(5);
      expect(cart.total).toBe(500);
    });

    test('should remove item from cart', () => {
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 1
      });

      store.addToCart('user1', {
        id: 'item2',
        name: 'Product 2',
        price: 50,
        quantity: 2
      });

      const cart = store.removeFromCart('user1', 'item1');
      
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].id).toBe('item2');
      expect(cart.total).toBe(100);
    });

    test('should clear cart', () => {
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 1
      });

      store.clearCart('user1');
      const cart = store.getCart('user1');
      
      expect(cart.items).toHaveLength(0);
      expect(cart.total).toBe(0);
    });
  });

  describe('Discount Code Operations', () => {
    test('should create discount code', () => {
      const discountCode = store.createDiscountCode();
      
      expect(discountCode).toHaveProperty('code');
      expect(discountCode.discountPercentage).toBe(10);
      expect(discountCode.used).toBe(false);
    });

    test('should validate valid unused discount code', () => {
      const { code } = store.createDiscountCode();
      const validation = store.validateDiscountCode(code);
      
      expect(validation.valid).toBe(true);
      expect(validation.discountPercentage).toBe(10);
    });

    test('should reject invalid discount code', () => {
      const validation = store.validateDiscountCode('INVALID');
      
      expect(validation.valid).toBe(false);
      expect(validation.message).toBe('Invalid discount code');
    });

    test('should reject used discount code', () => {
      const { code } = store.createDiscountCode();
      store.useDiscountCode(code);
      const validation = store.validateDiscountCode(code);
      
      expect(validation.valid).toBe(false);
      expect(validation.message).toBe('Discount code already used');
    });
  });

  describe('Checkout Operations', () => {
    test('should throw error when cart is empty', () => {
      expect(() => {
        store.checkout('user1');
      }).toThrow('Cart is empty');
    });

    test('should process checkout without discount', () => {
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 2
      });

      const result = store.checkout('user1');
      
      expect(result.order).toHaveProperty('orderId', 1);
      expect(result.order.subtotal).toBe(200);
      expect(result.order.discountAmount).toBe(0);
      expect(result.order.total).toBe(200);
      expect(result.order.itemCount).toBe(2);
    });

    test('should apply valid discount code', () => {
      const { code } = store.createDiscountCode();
      
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 2
      });

      const result = store.checkout('user1', code);
      
      expect(result.order.discountCode).toBe(code);
      expect(result.order.discountAmount).toBe(20);
      expect(result.order.total).toBe(180);
    });

    test('should generate discount code on nth order', () => {
      // Process 4 orders
      for (let i = 1; i <= 4; i++) {
        store.addToCart(`user${i}`, {
          id: 'item1',
          name: 'Product 1',
          price: 100,
          quantity: 1
        });
        const result = store.checkout(`user${i}`);
        expect(result.newDiscountCode).toBeNull();
      }

      // 5th order should generate discount code
      store.addToCart('user5', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 1
      });
      
      const result = store.checkout('user5');
      expect(result.newDiscountCode).not.toBeNull();
      expect(result.newDiscountCode).toHaveProperty('code');
    });

    test('should clear cart after checkout', () => {
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 1
      });

      store.checkout('user1');
      const cart = store.getCart('user1');
      
      expect(cart.items).toHaveLength(0);
      expect(cart.total).toBe(0);
    });
  });

  describe('Statistics', () => {
    test('should track total items sold', () => {
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 3
      });

      store.checkout('user1');
      const stats = store.getStats();
      
      expect(stats.totalItemsSold).toBe(3);
    });

    test('should track total revenue', () => {
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 2
      });

      store.checkout('user1');
      const stats = store.getStats();
      
      expect(stats.totalRevenue).toBe(200);
    });

    test('should track discount amount', () => {
      const { code } = store.createDiscountCode();
      
      store.addToCart('user1', {
        id: 'item1',
        name: 'Product 1',
        price: 100,
        quantity: 2
      });

      store.checkout('user1', code);
      const stats = store.getStats();
      
      expect(stats.totalDiscount).toBe(20);
    });

    test('should track discount codes generated', () => {
      store.createDiscountCode();
      store.createDiscountCode();
      
      const stats = store.getStats();
      expect(stats.discountCodesGenerated).toBe(2);
    });
  });
});
