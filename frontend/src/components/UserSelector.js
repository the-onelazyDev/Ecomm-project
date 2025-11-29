/**
 * User Selector Component - Simple user login/logout
 * Allows switching between different users to test multi-user functionality
 */

import React, { useState } from 'react';

function UserSelector({ currentUser, onUserChange }) {
  const [showDropdown, setShowDropdown] = useState(false);

  const predefinedUsers = [
    { id: 'surya', name: 'Surya Jakhotia', emoji: '👩', color: 'from-pink-500 to-rose-500' },
    { id: 'amit', name: 'Amit Singh', emoji: '👨', color: 'from-blue-500 to-cyan-500' },
    { id: 'shubham', name: 'Shubham Singh', emoji: '👤', color: 'from-green-500 to-emerald-500' },
    { id: 'drashty', name: 'Drashty Dadhaniya', emoji: '👩‍💼', color: 'from-purple-500 to-pink-500' },
  ];

  const currentUserData = predefinedUsers.find(u => u.id === currentUser) || predefinedUsers[0];

  const handleUserSelect = (userId) => {
    onUserChange(userId);
    setShowDropdown(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout? Your cart will be saved for when you login again.')) {
      onUserChange(null);
      setShowDropdown(false);
    }
  };

  if (!currentUser) {
    // Login screen
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-primary-500 to-secondary-400 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-soft-xl p-8 max-w-md w-full animate-scale-in">
          <div className="text-center mb-8">
            <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center shadow-soft-lg mx-auto mb-4">
              <span className="text-white text-4xl font-bold">U</span>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent mb-2">
              Uniblox Store
            </h1>
            <p className="text-text-secondary">Select a user to continue shopping</p>
          </div>

          <div className="space-y-3">
            {predefinedUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => handleUserSelect(user.id)}
                className="w-full p-4 rounded-xl border-2 border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all duration-300 flex items-center space-x-4 group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${user.color} flex items-center justify-center text-3xl shadow-soft group-hover:scale-110 transition-transform`}>
                  {user.emoji}
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-text-primary text-lg">{user.name}</h3>
                  <p className="text-sm text-text-muted">User ID: {user.id}</p>
                </div>
                <svg className="w-6 h-6 text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
            <p className="text-sm text-blue-800">
              <strong>💡 Tip:</strong> Each user has their own cart, orders, and discount codes. Try switching between users to see how the multi-user system works!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // User dropdown when logged in
  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center space-x-2 px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors"
      >
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${currentUserData.color} flex items-center justify-center text-lg shadow-soft`}>
          {currentUserData.emoji}
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-text-primary">{currentUserData.name}</p>
          <p className="text-xs text-text-muted">@{currentUserData.id}</p>
        </div>
        <svg className={`w-4 h-4 text-text-secondary transition-transform ${showDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {showDropdown && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
          <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-soft-xl border border-gray-100 z-50 animate-scale-in overflow-hidden">
            {/* Current User */}
            <div className="p-4 bg-gradient-to-br from-primary-50 to-secondary-50 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${currentUserData.color} flex items-center justify-center text-2xl shadow-soft`}>
                  {currentUserData.emoji}
                </div>
                <div>
                  <p className="font-bold text-text-primary">{currentUserData.name}</p>
                  <p className="text-sm text-text-muted">Currently logged in</p>
                </div>
              </div>
            </div>

            {/* Switch User */}
            <div className="p-2">
              <p className="px-3 py-2 text-xs font-semibold text-text-muted uppercase">Switch User</p>
              {predefinedUsers
                .filter(u => u.id !== currentUser)
                .map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleUserSelect(user.id)}
                    className="w-full p-3 rounded-xl hover:bg-primary-50 transition-colors flex items-center space-x-3 group"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${user.color} flex items-center justify-center text-xl shadow-soft group-hover:scale-110 transition-transform`}>
                      {user.emoji}
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-semibold text-text-primary text-sm">{user.name}</p>
                      <p className="text-xs text-text-muted">@{user.id}</p>
                    </div>
                  </button>
                ))}
            </div>

            {/* Logout */}
            <div className="p-2 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="w-full p-3 rounded-xl hover:bg-red-50 text-red-600 font-semibold transition-colors flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default UserSelector;
