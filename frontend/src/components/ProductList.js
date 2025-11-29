/**
 * Product List Component - Uniblox-inspired design
 * Beautiful product grid with smooth animations and modern card design
 */

import React, { useState } from 'react';

// Sample products (in a real app, this would come from an API)
const PRODUCTS = [
  { id: '1', name: 'Laptop', price: 82999, description: 'High-performance laptop', emoji: '💻' },
  { id: '2', name: 'Smartphone', price: 58999, description: 'Latest smartphone model', emoji: '📱' },
  { id: '3', name: 'Headphones', price: 16999, description: 'Wireless noise-cancelling', emoji: '🎧' },
  { id: '4', name: 'Keyboard', price: 6499, description: 'Mechanical gaming keyboard', emoji: '⌨️' },
  { id: '5', name: 'Mouse', price: 3999, description: 'Ergonomic wireless mouse', emoji: '🖱️' },
  { id: '6', name: 'Monitor', price: 24999, description: '27-inch 4K display', emoji: '🖥️' },
];

function ProductList({ onAddToCart }) {
  const [quantities, setQuantities] = useState({});
  const [addingToCart, setAddingToCart] = useState(null);

  const handleQuantityChange = (productId, value) => {
    const quantity = Math.max(1, parseInt(value) || 1);
    setQuantities({ ...quantities, [productId]: quantity });
  };

  const handleAddToCart = async (product) => {
    const quantity = quantities[product.id] || 1;
    setAddingToCart(product.id);
    
    try {
      await onAddToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
      });
      // Reset quantity after adding
      setQuantities({ ...quantities, [product.id]: 1 });
    } finally {
      setTimeout(() => setAddingToCart(null), 500);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-2">
          Premium Products
        </h2>
        <p className="text-text-secondary">Discover our curated collection of tech essentials</p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-2xl shadow-soft hover:shadow-soft-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
          >
            {/* Product Image Placeholder with Emoji */}
            <div className="relative h-48 gradient-card flex items-center justify-center overflow-hidden">
              <span className="text-7xl transform group-hover:scale-110 transition-transform duration-300">
                {product.emoji}
              </span>
              <div className="absolute top-4 right-4">
                <span className="badge badge-info text-xs font-semibold">New</span>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-500 transition-colors">
                {product.name}
              </h3>
              <p className="text-text-secondary text-sm mb-4">{product.description}</p>

              {/* Price */}
              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-sm font-medium text-text-secondary">Qty:</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() =>
                      handleQuantityChange(product.id, (quantities[product.id] || 1) - 1)
                    }
                    className="w-8 h-8 rounded-lg border-2 border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all flex items-center justify-center text-text-primary font-semibold"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantities[product.id] || 1}
                    onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                    className="w-16 h-8 text-center border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none text-text-primary font-semibold"
                  />
                  <button
                    onClick={() =>
                      handleQuantityChange(product.id, (quantities[product.id] || 1) + 1)
                    }
                    className="w-8 h-8 rounded-lg border-2 border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all flex items-center justify-center text-text-primary font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(product)}
                disabled={addingToCart === product.id}
                className={`
                  w-full py-3 rounded-xl font-semibold transition-all duration-300
                  ${
                    addingToCart === product.id
                      ? 'bg-green-500 text-white'
                      : 'bg-gradient-to-r from-primary-500 to-secondary-400 hover:from-primary-600 hover:to-secondary-500 text-white shadow-soft hover:shadow-soft-lg'
                  }
                `}
              >
                {addingToCart === product.id ? (
                  <span className="flex items-center justify-center space-x-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Added!</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>Add to Cart</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
