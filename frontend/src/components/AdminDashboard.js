/**
 * Admin Dashboard Component - Uniblox-inspired design
 * Beautiful admin panel with statistics, discount codes, and order management
 */

import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import { StatCardSkeleton, TableRowSkeleton } from './LoadingStates';
import { EmptyOrders, EmptyDiscounts } from './EmptyStates';

function AdminDashboard({ onDataCleared }) {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [discountCodes, setDiscountCodes] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'stats') {
        const response = await adminAPI.getStats();
        setStats(response.data.stats);
      } else if (activeTab === 'discounts') {
        const response = await adminAPI.getDiscountCodes();
        setDiscountCodes(response.data.discountCodes);
      } else if (activeTab === 'orders') {
        const response = await adminAPI.getOrders();
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setMessage({ type: 'error', text: 'Failed to load data' });
    } finally {
      setLoading(false);
    }
  };

  const generateDiscountCode = async () => {
    try {
      const response = await adminAPI.generateDiscountCode();
      setMessage({
        type: 'success',
        text: `Discount code generated: ${response.data.discountCode.code}`,
      });
      loadData();
    } catch (error) {
      console.error('Error generating code:', error);
      setMessage({ type: 'error', text: 'Failed to generate discount code' });
    }
  };

  const handleResetData = async () => {
    const confirmed = window.confirm(
      '⚠️ Are you sure you want to clear ALL data?\n\nThis will delete:\n• All orders\n• All discount codes\n• All statistics\n• All carts\n\nThis action cannot be undone!'
    );
    
    if (!confirmed) return;

    try {
      await adminAPI.resetAllData();
      setStats(null);
      setDiscountCodes([]);
      setOrders([]);
      setMessage({
        type: 'success',
        text: '✅ All data cleared successfully!',
      });
      
      // Clear all user-specific discount codes from localStorage
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('discountCodes_')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key));
      
      // Notify parent component to reload discount codes
      if (onDataCleared) {
        onDataCleared();
      }
      
      loadData();
    } catch (error) {
      console.error('Error resetting data:', error);
      setMessage({ type: 'error', text: 'Failed to reset data' });
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-2">Admin Dashboard</h2>
        <p className="text-text-secondary">Manage your store and track performance</p>
      </div>

      {/* Message Alert */}
      {message && (
        <div className={`mb-6 p-4 rounded-xl border-2 ${
          message.type === 'error' 
            ? 'bg-red-50 border-red-200 text-red-800' 
            : 'bg-green-50 border-green-200 text-green-800'
        } animate-slide-down`}>
          <p className="font-medium">{message.text}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-2 mb-8 overflow-x-auto scrollbar-hide">
        {[
          { id: 'stats', label: 'Statistics', icon: '📊' },
          { id: 'discounts', label: 'Discount Codes', icon: '🎟️' },
          { id: 'orders', label: 'Orders', icon: '📦' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300
              ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-400 text-white shadow-soft-lg'
                  : 'bg-white text-text-secondary hover:text-primary-500 hover:bg-primary-50 shadow-soft'
              }
            `}
          >
            <span className="flex items-center space-x-2">
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-4">
          {activeTab === 'stats' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <StatCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <>
              {[...Array(3)].map((_, i) => (
                <TableRowSkeleton key={i} />
              ))}
            </>
          )}
        </div>
      ) : (
        <>
          {/* Statistics Tab */}
          {activeTab === 'stats' && stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: 'Total Orders', value: stats.totalOrders, icon: '📦', color: 'from-blue-500 to-cyan-500' },
                { label: 'Items Sold', value: stats.totalItemsSold, icon: '📱', color: 'from-purple-500 to-pink-500' },
                { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`, icon: '💰', color: 'from-green-500 to-emerald-500' },
                { label: 'Total Discount', value: `₹${stats.totalDiscount.toLocaleString('en-IN')}`, icon: '🎁', color: 'from-orange-500 to-red-500' },
                { label: 'Codes Generated', value: stats.discountCodesGenerated, icon: '🎟️', color: 'from-indigo-500 to-purple-500' },
                { label: 'Active Codes', value: stats.activeDiscountCodes, icon: '✨', color: 'from-pink-500 to-rose-500' },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-soft`}>
                      {stat.icon}
                    </div>
                  </div>
                  <h3 className="text-text-secondary text-sm font-medium mb-2">{stat.label}</h3>
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Clear All Data Button - Danger Zone */}
          {activeTab === 'stats' && stats && (
            <div className="mt-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-soft p-6 border-2 border-red-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-red-700 mb-2 flex items-center">
                    <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    Danger Zone
                  </h3>
                  <p className="text-red-600 text-sm">
                    Clear all data including orders, statistics, discount codes, and carts. This action cannot be undone.
                  </p>
                </div>
                <button
                  onClick={handleResetData}
                  className="ml-4 px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl shadow-soft-lg hover:shadow-soft-xl transition-all flex items-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span>Clear All Data</span>
                </button>
              </div>
            </div>
          )}

          {/* Discount Codes Tab */}
          {activeTab === 'discounts' && (
            <div>
              <div className="mb-6">
                <button
                  onClick={generateDiscountCode}
                  className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-400 hover:from-primary-600 hover:to-secondary-500 text-white font-semibold rounded-xl shadow-soft-lg hover:shadow-soft-xl transition-all"
                >
                  <span className="flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Generate New Code</span>
                  </span>
                </button>
              </div>

              {discountCodes.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-soft p-6">
                  <EmptyDiscounts />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {discountCodes.map((code, index) => (
                    <div
                      key={code.code}
                      className={`
                        bg-white rounded-xl p-5 shadow-soft border-2 transition-all duration-300 animate-slide-up
                        ${code.used ? 'border-gray-200 opacity-60' : 'border-primary-200 hover:shadow-soft-lg hover:-translate-y-1'}
                      `}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-2xl">{code.used ? '🏷️' : '🎟️'}</span>
                            <code className="px-3 py-1 bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-600 font-mono font-bold text-lg rounded-lg">
                              {code.code}
                            </code>
                          </div>
                          <p className="text-sm text-text-secondary">
                            {code.discountPercentage}% discount
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          code.used 
                            ? 'bg-gray-100 text-gray-600' 
                            : 'bg-green-100 text-green-600'
                        }`}>
                          {code.used ? 'Used' : 'Active'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div>
              {orders.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-soft p-6">
                  <EmptyOrders />
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order, index) => (
                    <div
                      key={order.orderId}
                      className="bg-white rounded-xl p-6 shadow-soft hover:shadow-soft-lg transition-all duration-300 animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-bold text-text-primary mb-1">
                            Order #{order.orderId}
                          </h4>
                          <p className="text-sm text-text-secondary">
                            {new Date(order.timestamp).toLocaleString('en-IN', {
                              dateStyle: 'medium',
                              timeStyle: 'short'
                            })}
                          </p>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                          Completed
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-text-secondary mb-1">User</p>
                          <p className="text-sm font-semibold text-text-primary">{order.userId}</p>
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary mb-1">Items</p>
                          <p className="text-sm font-semibold text-text-primary">{order.itemCount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary mb-1">Subtotal</p>
                          <p className="text-sm font-semibold text-text-primary">
                            ₹{order.subtotal.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary mb-1">Total</p>
                          <p className="text-sm font-bold text-primary-500">
                            ₹{order.total.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      {order.discountCode && (
                        <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-800">
                            <span className="font-semibold">Discount Applied:</span> {order.discountCode} 
                            <span className="mx-2">•</span>
                            Saved ₹{order.discountAmount.toLocaleString('en-IN')}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
