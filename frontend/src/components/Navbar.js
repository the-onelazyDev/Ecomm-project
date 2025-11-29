/**
 * Navbar Component - Uniblox-inspired minimal design
 * Clean top navigation with logo and navigation links
 */

import React from 'react';
import UserSelector from './UserSelector';

function Navbar({ activeView, onViewChange, cartItemCount, activeCouponCount = 0, currentUser, onUserChange }) {
  const navLinks = [
    { id: 'shop', label: 'Shop', icon: '🛍️' },
    { id: 'cart', label: 'Cart', icon: '🛒', badge: cartItemCount },
    { id: 'coupons', label: 'My Coupons', icon: '🎟️', badge: activeCouponCount },
    { id: 'admin', label: 'Admin', icon: '⚙️' },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-soft-lg">
              <span className="text-white text-xl font-bold">U</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent">
                Uniblox Store
              </h1>
              <p className="text-xs text-text-secondary">AI-Powered Shopping</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onViewChange(link.id)}
                className={`
                  relative px-4 py-2 rounded-xl font-medium transition-all duration-300
                  ${
                    activeView === link.id
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-400 text-white shadow-soft-lg'
                      : 'text-text-secondary hover:text-primary-500 hover:bg-primary-50'
                  }
                `}
              >
                <span className="flex items-center space-x-2">
                  <span>{link.icon}</span>
                  <span className="hidden sm:inline">{link.label}</span>
                </span>
                {link.badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-scale-in">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
            
            {/* User Selector */}
            {currentUser && (
              <div className="ml-2 pl-2 border-l border-gray-200">
                <UserSelector currentUser={currentUser} onUserChange={onUserChange} />
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
