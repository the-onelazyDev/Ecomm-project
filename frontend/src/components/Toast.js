/**
 * Toast Notification Component
 * Beautiful toast messages with Uniblox styling
 */

import React, { useEffect } from 'react';

function Toast({ message, type = 'success', onClose, duration = 5000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
    warning: '⚠',
  };

  const styles = {
    success: 'bg-gradient-to-r from-green-500 to-emerald-500',
    error: 'bg-gradient-to-r from-red-500 to-pink-500',
    info: 'bg-gradient-to-r from-blue-500 to-indigo-500',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500',
  };

  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-down">
      <div className={`${styles[type]} text-white px-6 py-4 rounded-2xl shadow-soft-xl min-w-[300px] max-w-md`}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <span className="text-2xl">{icons[type]}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium leading-relaxed whitespace-pre-line">
              {message}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-white/80 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Toast;
