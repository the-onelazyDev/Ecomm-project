/**
 * Main App Component - Uniblox-inspired design
 * Beautiful, modern e-commerce application
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import AdminDashboard from './components/AdminDashboard';
import MyCoupons from './components/MyCoupons';
import Toast from './components/Toast';
import DiscountCodeModal from './components/DiscountCodeModal';
import UserSelector from './components/UserSelector';
import { cartAPI, checkoutAPI } from './services/api';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('shop');
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [earnedDiscountCode, setEarnedDiscountCode] = useState(null);
  const [availableDiscountCodes, setAvailableDiscountCodes] = useState([]);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
    }
  }, []);

  // Load cart and discount codes when user changes
  useEffect(() => {
    if (currentUser) {
      loadCart();
      loadDiscountCodes();
    } else {
      // Clear cart and codes when logged out
      setCart({ items: [], total: 0 });
      setAvailableDiscountCodes([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  const handleUserChange = (userId) => {
    if (userId) {
      localStorage.setItem('currentUser', userId);
      setCurrentUser(userId);
      showToast(`Welcome back, ${userId}! 👋`, 'success');
    } else {
      // Logout
      localStorage.removeItem('currentUser');
      setCurrentUser(null);
      setActiveView('shop');
      showToast('Logged out successfully', 'info');
    }
  };

  const loadCart = async () => {
    if (!currentUser) return;
    
    try {
      const response = await cartAPI.getCart(currentUser);
      setCart(response.data.cart);
    } catch (error) {
      console.error('Error loading cart:', error);
      showToast('Failed to load cart', 'error');
    }
  };

  const loadDiscountCodes = () => {
    if (!currentUser) return;
    
    // Load user-specific discount codes from localStorage
    const stored = localStorage.getItem(`discountCodes_${currentUser}`);
    if (stored) {
      setAvailableDiscountCodes(JSON.parse(stored));
    } else {
      // Clear the state if localStorage is empty
      setAvailableDiscountCodes([]);
    }
  };

  const saveDiscountCode = (code) => {
    if (!currentUser) return;
    
    // Mark all previous codes as expired when new code is generated
    const expiredCodes = availableDiscountCodes.map(c => ({
      ...c,
      used: true,
      expiredAt: new Date().toISOString()
    }));
    
    const newCode = {
      code: code.code,
      discountPercentage: code.discountPercentage,
      earnedAt: new Date().toISOString(),
      used: false
    };
    
    const updated = [...expiredCodes, newCode];
    console.log('💾 Saving discount code for user:', currentUser);
    console.log('💾 Code:', newCode);
    console.log('⏰ Expired previous codes:', expiredCodes);
    console.log('📝 Updated codes list:', updated);
    setAvailableDiscountCodes(updated);
    localStorage.setItem(`discountCodes_${currentUser}`, JSON.stringify(updated));
  };

  const markCodeAsUsed = (code) => {
    if (!currentUser) return;
    
    const updated = availableDiscountCodes.map(c => 
      c.code === code ? { ...c, used: true } : c
    );
    setAvailableDiscountCodes(updated);
    localStorage.setItem(`discountCodes_${currentUser}`, JSON.stringify(updated));
  };

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
  };

  const handleAddToCart = async (item) => {
    if (!currentUser) {
      showToast('Please login to add items to cart', 'error');
      return;
    }
    
    try {
      const response = await cartAPI.addToCart(currentUser, item);
      setCart(response.data.cart);
      showToast(`${item.name} added to cart! 🎉`, 'success');
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('Failed to add item to cart', 'error');
    }
  };

  const handleRemoveFromCart = async (itemId) => {
    if (!currentUser) return;
    
    try {
      const response = await cartAPI.removeFromCart(currentUser, itemId);
      setCart(response.data.cart);
      showToast('Item removed from cart', 'info');
    } catch (error) {
      console.error('Error removing from cart:', error);
      showToast('Failed to remove item', 'error');
    }
  };

  const handleCheckout = async (discountCode) => {
    if (!currentUser) {
      showToast('Please login to checkout', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const response = await checkoutAPI.checkout(currentUser, discountCode);
      const { order, newDiscountCode } = response.data;

      let messageText = `Order #${order.orderId} placed successfully! 🎊\nTotal: ₹${order.total.toLocaleString('en-IN')}`;
      
      if (order.discountAmount > 0) {
        messageText += `\nYou saved ₹${order.discountAmount.toLocaleString('en-IN')}! 💰`;
        // Mark code as used
        if (discountCode) {
          markCodeAsUsed(discountCode);
        }
      }
      
      if (newDiscountCode) {
        console.log('🎉 New discount code earned:', newDiscountCode);
        // Save the new code and show modal
        saveDiscountCode(newDiscountCode);
        setEarnedDiscountCode(newDiscountCode);
      } else {
        console.log('ℹ️ No new discount code for this order');
      }

      showToast(messageText, 'success');
      setCart({ items: [], total: 0 });
      
      // Switch to shop view
      setTimeout(() => setActiveView('shop'), 1000);
    } catch (error) {
      console.error('Error during checkout:', error);
      showToast(
        error.response?.data?.message || 'Failed to complete checkout',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* User Selector / Login Screen - Only show if not logged in */}
      {!currentUser && (
        <UserSelector currentUser={currentUser} onUserChange={handleUserChange} />
      )}

      {/* Only show content if user is logged in */}
      {currentUser && (
        <>
          {/* Navbar */}
          <Navbar
            activeView={activeView}
            onViewChange={setActiveView}
            cartItemCount={cart.items.length}
            activeCouponCount={availableDiscountCodes.filter(c => !c.used).length}
            currentUser={currentUser}
            onUserChange={handleUserChange}
          />

          {/* Toast Notifications */}
          {toast && (
            <Toast
              message={toast.text}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}

          {/* Discount Code Modal */}
          {earnedDiscountCode && (
            <DiscountCodeModal
              code={earnedDiscountCode.code}
              onClose={() => setEarnedDiscountCode(null)}
            />
          )}

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {activeView === 'shop' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <ProductList onAddToCart={handleAddToCart} />
                </div>
                <div className="lg:col-span-1">
                  <Cart
                    cart={cart}
                    userId={currentUser}
                    onRemoveItem={handleRemoveFromCart}
                    onCheckout={handleCheckout}
                    loading={loading}
                    availableDiscountCodes={availableDiscountCodes}
                  />
                </div>
              </div>
            )}

            {activeView === 'cart' && (
              <div className="max-w-2xl mx-auto">
                <Cart
                  cart={cart}
                  userId={currentUser}
                  onRemoveItem={handleRemoveFromCart}
                  onCheckout={handleCheckout}
                  loading={loading}
                  availableDiscountCodes={availableDiscountCodes}
                />
              </div>
            )}

            {activeView === 'coupons' && (
              <div className="max-w-6xl mx-auto">
                <MyCoupons discountCodes={availableDiscountCodes} />
              </div>
            )}

            {activeView === 'admin' && (
              <AdminDashboard onDataCleared={loadDiscountCodes} />
            )}
          </div>

          {/* Footer */}
          <footer className="mt-16 border-t border-gray-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-text-secondary text-sm">
                  Powered by <span className="font-semibold bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent">Uniblox</span>
                </p>
                <p className="text-text-muted text-xs mt-2">
                  AI-Powered E-Commerce Platform
                </p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
