/**
 * Cart Component - Uniblox-inspired design
 * Beautiful cart UI with discount code validation and checkout
 */

import React, { useState } from 'react';
import { EmptyCart } from './EmptyStates';
import { checkoutAPI } from '../services/api';

function Cart({ cart, userId, onRemoveItem, onCheckout, loading, availableDiscountCodes = [] }) {
  const [discountCode, setDiscountCode] = useState('');
  const [validatingDiscount, setValidatingDiscount] = useState(false);
  const [discountValid, setDiscountValid] = useState(null);
  const [discountPercentage, setDiscountPercentage] = useState(0);

  // Get unused discount codes
  const unusedCodes = availableDiscountCodes.filter(c => !c.used);

  // Debug: log codes
  console.log('Available Discount Codes:', availableDiscountCodes);
  console.log('Unused Codes:', unusedCodes);

  // Calculate discounted total
  const discountAmount = discountValid ? (cart.total * discountPercentage) / 100 : 0;
  const finalTotal = cart.total - discountAmount;

  const handleCheckout = () => {
    onCheckout(discountCode || null);
    setDiscountCode('');
    setDiscountValid(null);
    setDiscountPercentage(0);
  };

  const validateDiscount = async () => {
    if (!discountCode) return;
    setValidatingDiscount(true);
    try {
      const response = await checkoutAPI.validateDiscount(discountCode, userId);
      setValidatingDiscount(false);
      if (response.data.success) {
        setDiscountValid(true);
        setDiscountPercentage(response.data.discountPercentage);
      } else {
        setDiscountValid(false);
        setDiscountPercentage(0);
      }
    } catch (error) {
      setValidatingDiscount(false);
      setDiscountValid(false);
      setDiscountPercentage(0);
      console.error('Error validating discount:', error);
    }
  };

  if (!cart || !cart.items) {
    return (
      <div className="bg-white rounded-2xl shadow-soft p-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Shopping Cart</h2>
        <div className="text-center py-8">
          <div className="animate-spin h-8 w-8 border-4 border-primary-200 border-t-primary-500 rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-soft p-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Shopping Cart</h2>
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft p-6 animate-fade-in sticky top-20">
      <h2 className="text-2xl font-bold text-text-primary mb-6">Shopping Cart</h2>

      {/* Cart Items */}
      <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto scrollbar-hide">
        {cart.items.map((item, index) => (
          <div
            key={item.id}
            className="group p-4 rounded-xl border-2 border-gray-100 hover:border-primary-200 transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-text-primary group-hover:text-primary-500 transition-colors">
                  {item.name}
                </h4>
                <p className="text-sm text-text-secondary mt-1">
                  ₹{item.price.toLocaleString('en-IN')} × {item.quantity}
                </p>
                <p className="text-lg font-bold text-primary-500 mt-2">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </p>
              </div>
              <button
                onClick={() => onRemoveItem(item.id)}
                className="ml-4 p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                title="Remove item"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Total */}
      <div className="border-t-2 border-gray-100 pt-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-text-primary font-semibold">₹{cart.total.toLocaleString('en-IN')}</span>
        </div>
        
        {/* Show discount if applied */}
        {discountValid && discountAmount > 0 && (
          <div className="flex items-center justify-between mb-2 text-green-600">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Discount ({discountPercentage}%)
            </span>
            <span className="font-semibold">-₹{discountAmount.toLocaleString('en-IN')}</span>
          </div>
        )}
        
        <div className="flex items-center justify-between text-xl font-bold">
          <span className="text-text-primary">Total</span>
          <span className="bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent">
            ₹{finalTotal.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Discount Code Section */}
      <div className="mb-6">
        {/* Available Codes */}
        {unusedCodes.length > 0 && (
          <div className="mb-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl">
            <h3 className="text-sm font-bold text-green-800 mb-3 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
              🎉 You have {unusedCodes.length} discount code{unusedCodes.length > 1 ? 's' : ''} available!
            </h3>
            <div className="space-y-2">
              {unusedCodes.map((code, index) => (
                <div key={index} className="bg-white rounded-lg p-3 flex items-center justify-between shadow-sm">
                  <div className="flex-1">
                    <code className="text-primary-600 font-bold text-sm">{code.code}</code>
                    <p className="text-xs text-text-muted mt-1">
                      {code.discountPercentage}% off • Earned {new Date(code.earnedAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <button
                    onClick={async () => {
                      setDiscountCode(code.code);
                      setDiscountValid(null);
                      setValidatingDiscount(true);
                      try {
                        const response = await checkoutAPI.validateDiscount(code.code, userId);
                        setValidatingDiscount(false);
                        if (response.data.success) {
                          setDiscountValid(true);
                          setDiscountPercentage(response.data.discountPercentage);
                        }
                      } catch (error) {
                        setValidatingDiscount(false);
                        console.error('Error validating discount:', error);
                      }
                    }}
                    className="px-3 py-1 text-xs font-semibold text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    Use Code
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Discount Code Input */}
        <div className="p-4 gradient-card rounded-xl">
          <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            Enter discount code
          </h3>
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Enter code"
            value={discountCode}
            onChange={(e) => {
              setDiscountCode(e.target.value.toUpperCase());
              setDiscountValid(null);
            }}
            className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none text-sm font-medium uppercase"
          />
          <button
            onClick={validateDiscount}
            disabled={!discountCode || validatingDiscount}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {validatingDiscount ? '...' : 'Apply'}
          </button>
        </div>
        {discountValid && (
          <div className="mt-3 px-3 py-2 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {discountPercentage}% discount applied! You'll save ₹{discountAmount.toLocaleString('en-IN')}
          </div>
        )}
        {discountValid === false && (
          <div className="mt-3 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            Invalid or expired discount code
          </div>
        )}
        </div>
      </div>

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="w-full py-4 bg-gradient-to-r from-primary-500 to-secondary-400 hover:from-primary-600 hover:to-secondary-500 text-white font-bold rounded-xl shadow-soft-lg hover:shadow-soft-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center space-x-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Processing...</span>
          </span>
        ) : (
          <span className="flex items-center justify-center space-x-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <span>Proceed to Checkout</span>
          </span>
        )}
      </button>

      {/* Security Badge */}
      <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-text-secondary">
        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <span>Secure checkout powered by Uniblox</span>
      </div>
    </div>
  );
}

export default Cart;
