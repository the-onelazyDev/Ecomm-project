/**
 * My Coupons Component - Uniblox-inspired design
 * Shows user's active and expired discount codes
 */

import React from 'react';

function MyCoupons({ discountCodes = [] }) {
  // Separate active and expired codes
  const activeCodes = discountCodes.filter(code => !code.used);
  const expiredCodes = discountCodes.filter(code => code.used);

  if (discountCodes.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-soft p-8 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">My Coupons</h2>
        </div>
        <div className="text-center py-16 px-4">
          <div className="w-32 h-32 mx-auto mb-6 gradient-card rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No Coupons Yet</h3>
          <p className="text-text-secondary">Complete orders to earn discount codes. Every 3rd order gets you a 10% discount coupon!</p>
        </div>
      </div>
    );
  }

  const CouponCard = ({ code, isActive }) => (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
        isActive
          ? 'border-primary-200 bg-gradient-to-br from-primary-50 to-secondary-50 hover:shadow-soft-lg hover:-translate-y-1'
          : 'border-gray-200 bg-gray-50 opacity-75'
      }`}
    >
      {/* Decorative circles */}
      <div className="absolute -left-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white rounded-full"></div>
      <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white rounded-full"></div>
      
      {/* Dotted line separator */}
      <div className="absolute left-4 right-4 top-1/2 transform -translate-y-1/2 border-t-2 border-dashed border-gray-300"></div>

      <div className="p-6">
        {/* Top section */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-3xl">{isActive ? '🎉' : '⏰'}</span>
              <div>
                <h3 className={`text-xl font-bold ${isActive ? 'text-primary-600' : 'text-gray-500'}`}>
                  {code.discountPercentage}% OFF
                </h3>
                <p className="text-xs text-text-muted">Discount Coupon</p>
              </div>
            </div>
          </div>
          {isActive ? (
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
              ACTIVE
            </span>
          ) : code.expiredAt ? (
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">
              EXPIRED
            </span>
          ) : (
            <span className="px-3 py-1 bg-gray-200 text-gray-600 text-xs font-bold rounded-full">
              USED
            </span>
          )}
        </div>

        {/* Coupon code */}
        <div className={`mb-4 p-4 rounded-xl border-2 border-dashed ${
          isActive ? 'border-primary-300 bg-white' : 'border-gray-300 bg-gray-100'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-text-muted mb-1">Coupon Code</p>
              <code className={`text-2xl font-bold tracking-wider ${
                isActive ? 'text-primary-600' : 'text-gray-500'
              }`}>
                {code.code}
              </code>
            </div>
            {isActive && (
              <button
                onClick={() => {
                  navigator.clipboard.writeText(code.code);
                  // Optional: Show toast notification
                }}
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center space-x-2"
                title="Copy code"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy</span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom section - Details */}
        <div className="pt-4 border-t border-dashed border-gray-300">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-text-muted mb-1">Earned On</p>
              <p className={`font-semibold ${isActive ? 'text-text-primary' : 'text-gray-500'}`}>
                {new Date(code.earnedAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </p>
            </div>
            {code.used && (
              <div>
                <p className="text-text-muted mb-1">{code.expiredAt ? 'Expired On' : 'Used On'}</p>
                <p className="font-semibold text-gray-500">
                  {new Date(code.expiredAt || code.usedAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-soft p-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-1">My Coupons</h2>
          <p className="text-text-secondary">
            You have {activeCodes.length} active coupon{activeCodes.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center px-4 py-2 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl">
            <p className="text-2xl font-bold text-primary-600">{activeCodes.length}</p>
            <p className="text-xs text-text-muted">Active</p>
          </div>
          <div className="text-center px-4 py-2 bg-gray-50 rounded-xl">
            <p className="text-2xl font-bold text-gray-500">{expiredCodes.length}</p>
            <p className="text-xs text-text-muted">Used</p>
          </div>
        </div>
      </div>

      {/* Active Coupons */}
      {activeCodes.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Active Coupons ({activeCodes.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCodes.map((code, index) => (
              <div
                key={code.code}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CouponCard code={code} isActive={true} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expired/Used Coupons */}
      {expiredCodes.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            Expired & Used Coupons ({expiredCodes.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expiredCodes.map((code, index) => (
              <div
                key={code.code}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CouponCard code={code} isActive={false} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Banner */}
      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl">
        <div className="flex items-start space-x-3">
          <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div>
            <h4 className="font-bold text-blue-900 mb-1">How to earn coupons?</h4>
            <p className="text-sm text-blue-800">
              For every 3rd order you complete, you'll receive a personal 10% discount coupon. <strong>Important:</strong> Coupons are user-specific and can only be used by you. Only one coupon can be active at a time - when a new coupon is generated, your previous unused coupon automatically expires.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyCoupons;
