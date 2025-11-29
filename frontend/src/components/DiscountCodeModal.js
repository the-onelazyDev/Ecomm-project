/**
 * Discount Code Modal Component
 * Shows earned discount code after checkout
 */

import React from 'react';

function DiscountCodeModal({ code, onClose }) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    alert('Discount code copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-soft-xl max-w-md w-full mx-4 animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-6 rounded-t-3xl">
          <div className="text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h2 className="text-2xl font-bold">Congratulations!</h2>
            <p className="text-white/90 mt-2">You've earned a discount code</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-6 mb-6">
            <p className="text-text-secondary text-sm text-center mb-3">Your 10% Discount Code</p>
            <div className="bg-white rounded-xl p-4 shadow-soft">
              <code className="text-2xl font-bold text-center block bg-gradient-to-r from-primary-600 via-purple-600 to-secondary-600 bg-clip-text text-transparent">
                {code}
              </code>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3 text-sm text-text-secondary">
              <span className="text-lg">✅</span>
              <p>This code gives you <strong className="text-primary-600">10% off</strong> your entire next order</p>
            </div>
            <div className="flex items-start gap-3 text-sm text-text-secondary">
              <span className="text-lg">⏰</span>
              <p>Code can be used <strong className="text-primary-600">only once</strong></p>
            </div>
            <div className="flex items-start gap-3 text-sm text-text-secondary">
              <span className="text-lg">💾</span>
              <p>Don't worry! Your code is saved and will appear in your cart</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={copyToClipboard}
              className="flex-1 btn-secondary py-3"
            >
              📋 Copy Code
            </button>
            <button
              onClick={onClose}
              className="flex-1 btn-primary py-3"
            >
              Got it! ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiscountCodeModal;
