/**
 * Loading Skeleton Components
 * Beautiful loading states with shimmer effect
 */

import React from 'react';

export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft animate-pulse">
      <div className="shimmer h-48 bg-gray-200 rounded-xl mb-4"></div>
      <div className="shimmer h-6 bg-gray-200 rounded-lg mb-2"></div>
      <div className="shimmer h-4 bg-gray-200 rounded-lg w-3/4 mb-4"></div>
      <div className="shimmer h-10 bg-gray-200 rounded-xl"></div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft animate-pulse">
      <div className="shimmer h-4 bg-gray-200 rounded-lg w-1/2 mb-3"></div>
      <div className="shimmer h-8 bg-gray-200 rounded-lg w-3/4"></div>
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 mb-3 shadow-soft animate-pulse">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="shimmer h-5 bg-gray-200 rounded-lg w-1/3 mb-2"></div>
          <div className="shimmer h-4 bg-gray-200 rounded-lg w-1/2"></div>
        </div>
        <div className="shimmer h-8 bg-gray-200 rounded-lg w-20"></div>
      </div>
    </div>
  );
}
