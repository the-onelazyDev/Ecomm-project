/**
 * Empty State Components
 * Minimalist empty state illustrations
 */

import React from 'react';

export function EmptyCart() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-32 h-32 mx-auto mb-6 gradient-card rounded-full flex items-center justify-center">
        <svg className="w-16 h-16 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">Your cart is empty</h3>
      <p className="text-text-secondary">Add some products to get started!</p>
    </div>
  );
}

export function EmptyOrders() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-32 h-32 mx-auto mb-6 gradient-card rounded-full flex items-center justify-center">
        <svg className="w-16 h-16 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">No orders yet</h3>
      <p className="text-text-secondary">Orders will appear here once customers start shopping</p>
    </div>
  );
}

export function EmptyDiscounts() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-32 h-32 mx-auto mb-6 gradient-card rounded-full flex items-center justify-center">
        <svg className="w-16 h-16 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">No discount codes yet</h3>
      <p className="text-text-secondary">Generate codes to reward your customers</p>
    </div>
  );
}
