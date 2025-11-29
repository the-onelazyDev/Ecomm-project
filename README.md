# E-Commerce Store - MERN Stack with In-Memory Storage

A full-stack e-commerce application built with MongoDB-Express-React-Node (MERN) stack, featuring in-memory storage and a beautiful **Uniblox-inspired UI/UX design**.

## ✨ Design Highlights

This application features a **complete UI redesign** inspired by [Uniblox.com](https://uniblox.com), bringing:
- 🎨 **Modern Aesthetic**: Clean, minimalist design with soft gradients
- 🚀 **Smooth Animations**: Delightful micro-interactions throughout
- 💎 **Premium Feel**: Apple-like refinement with professional polish
- 🎯 **User-Centric**: Intuitive navigation and clear visual hierarchy

> 📖 See [UNIBLOX_DESIGN.md](./UNIBLOX_DESIGN.md) for complete design system documentation

## 🎯 Features

- **Shopping Cart**: Add/remove items, view cart total with beautiful UI
- **Checkout System**: Process orders with optional discount codes
- **Discount Code Generation**: Automatically generates discount codes every nth order (configurable, default: 5)
- **Admin Dashboard**: View statistics, manage discount codes, and track orders with modern design
- **In-Memory Storage**: All data stored in memory (no database required)
- **RESTful API**: Well-structured backend API with comprehensive endpoints
- **Responsive UI**: Beautiful React frontend with Tailwind CSS
- **Unit Tests**: Comprehensive test coverage for backend logic
- **Toast Notifications**: Real-time feedback with elegant toast messages
- **Loading States**: Skeleton loaders for better UX
- **Empty States**: Beautiful illustrations for empty cart/orders

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🚀 Quick Start

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (optional):
```bash
# Edit .env file to customize settings
PORT=5000
DISCOUNT_ORDER_INTERVAL=5
DISCOUNT_PERCENTAGE=10
```

4. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🧪 Running Tests

### Backend Tests

```bash
cd backend
npm test
```

For test coverage:
```bash
npm test -- --coverage
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Cart Endpoints

#### Get User Cart
```
GET /cart/:userId
```

**Response:**
```json
{
  "success": true,
  "cart": {
    "items": [
      {
        "id": "item1",
        "name": "Product Name",
        "price": 99.99,
        "quantity": 2
      }
    ],
    "total": 199.98
  }
}
```

#### Add Item to Cart
```
POST /cart/:userId/add
```

**Request Body:**
```json
{
  "id": "item1",
  "name": "Product Name",
  "price": 99.99,
  "quantity": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to cart",
  "cart": { ... }
}
```

#### Remove Item from Cart
```
DELETE /cart/:userId/item/:itemId
```

#### Clear Cart
```
DELETE /cart/:userId
```

### Checkout Endpoints

#### Process Checkout
```
POST /checkout/:userId
```

**Request Body:**
```json
{
  "discountCode": "DISCOUNT123" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "Checkout successful",
  "order": {
    "orderId": 1,
    "userId": "user1",
    "items": [...],
    "subtotal": 199.98,
    "discountCode": "DISCOUNT123",
    "discountAmount": 19.998,
    "total": 179.982,
    "itemCount": 2,
    "timestamp": "2025-11-29T..."
  },
  "newDiscountCode": {
    "code": "DISCOUNT456",
    "discountPercentage": 10,
    "used": false
  } // Only generated on nth order
}
```

#### Validate Discount Code
```
POST /checkout/validate-discount
```

**Request Body:**
```json
{
  "code": "DISCOUNT123"
}
```

### Admin Endpoints

#### Get Statistics
```
GET /admin/stats
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalItemsSold": 50,
    "totalRevenue": 4999.50,
    "totalDiscount": 499.95,
    "discountCodesGenerated": 10,
    "totalOrders": 25,
    "activeDiscountCodes": 3
  }
}
```

#### Generate Discount Code (Manual)
```
POST /admin/discount-code
```

**Response:**
```json
{
  "success": true,
  "message": "Discount code generated",
  "discountCode": {
    "code": "DISCOUNT789",
    "discountPercentage": 10,
    "used": false
  }
}
```

#### Get All Discount Codes
```
GET /admin/discount-codes
```

#### Get All Orders
```
GET /admin/orders
```

## 🏗️ Architecture

### Backend Structure
```
backend/
├── __tests__/           # Unit and integration tests
│   ├── store.test.js
│   └── routes.test.js
├── routes/              # API route handlers
│   ├── cart.js
│   ├── checkout.js
│   └── admin.js
├── store.js            # In-memory storage implementation
├── server.js           # Express server setup
├── package.json
└── .env                # Environment configuration
```

### Frontend Structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ProductList.js
│   │   ├── Cart.js
│   │   └── AdminDashboard.js
│   ├── services/
│   │   └── api.js      # API client
│   ├── App.js          # Main app component
│   ├── App.css         # Styles
│   └── index.js        # Entry point
└── package.json
```

## 💡 Key Implementation Details

### In-Memory Storage
The application uses a singleton `Store` class to maintain all data in memory:
- **Carts**: Object mapping user IDs to cart objects
- **Orders**: Array of completed orders
- **Discount Codes**: Object mapping codes to their details
- **Statistics**: Aggregate metrics tracked in real-time

### Discount Logic
1. Every nth order (configurable via `DISCOUNT_ORDER_INTERVAL`) generates a discount code
2. Discount codes are single-use (10% off by default)
3. Codes are validated at checkout before applying the discount
4. Admin can manually generate codes anytime

### Data Validation
- Price must be a positive number
- Quantity must be a positive integer
- All required fields validated before processing
- Discount codes checked for validity and usage status

## 🎨 Frontend Features

### User Interface
- **Product Grid**: Browse available products with quantity selectors
- **Shopping Cart**: View cart items, total, and apply discount codes
- **Checkout Flow**: Simple one-click checkout with discount validation
- **Admin Dashboard**: Three tabs for stats, discount codes, and orders
- **Responsive Design**: Works on desktop and mobile devices

### User Experience
- Real-time cart updates
- Success/error messages for all actions
- Loading states during API calls
- Clean, modern UI with intuitive navigation

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
PORT=5000                      # Server port
DISCOUNT_ORDER_INTERVAL=5      # Generate discount every N orders
DISCOUNT_PERCENTAGE=10         # Discount percentage
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📝 Testing

The backend includes comprehensive test coverage:

### Unit Tests
- Store operations (cart, checkout, discounts)
- Discount code generation and validation
- Statistics tracking
- Order processing

### Integration Tests
- API endpoints
- Request/response validation
- Error handling
- End-to-end workflows

## 🚨 Important Notes

### In-Memory Storage Limitations
- **Data Persistence**: All data is lost when the server restarts
- **Scalability**: Not suitable for production or multi-instance deployments
- **Concurrency**: No built-in locking mechanisms for concurrent requests

### Production Considerations
For a production application, you would need to:
- Replace in-memory storage with a database (MongoDB, PostgreSQL, etc.)
- Add user authentication and authorization
- Implement session management
- Add payment processing integration
- Deploy to cloud infrastructure
- Add data persistence and backups

## 🎯 Assignment Requirements Checklist

- ✅ Full MERN Stack implementation
- ✅ In-memory storage (no database)
- ✅ Add to Cart API with validation
- ✅ Checkout API with discount code support
- ✅ Automatic discount code generation every nth order
- ✅ 10% discount application
- ✅ Admin APIs for stats and discount management
- ✅ React frontend with all features
- ✅ Clean, commented code
- ✅ Unit tests with good coverage
- ✅ Comprehensive README

## 📄 License

This project is created for educational purposes as part of an assignment.

## 👤 Author

Built with ❤️ for the E-Commerce Assignment

---

**Happy Shopping! 🛍️**
