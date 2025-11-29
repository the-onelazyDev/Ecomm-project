# Uniblox E-commerce Backend

Backend API for the Uniblox e-commerce assignment. Built with Node.js and Express, featuring an in-memory data store with cart management, checkout functionality, and automatic discount code generation for every nth order.

## Features

- **Cart Management**: Add items, remove items, and view cart
- **Checkout System**: Process orders with optional discount codes
- **Automatic Discount Generation**: Every nth order receives a 10% discount code
- **Admin Dashboard**: View statistics, manage discount codes, and track orders
- **In-Memory Storage**: Fast, simple data persistence without external database
- **Comprehensive Tests**: Full test coverage with Jest

## Tech Stack

- **Node.js** with Express.js
- **In-Memory Store** for data persistence
- **Jest** for unit testing
- **CORS** enabled for frontend integration

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server will start on `http://localhost:5000`

## Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

## API Endpoints

### Cart APIs

#### Get Cart
```
GET /api/cart/:userId
```
Retrieves the cart for a specific user.

**Response:**
```json
{
  "cart": {
    "items": [...],
    "total": 0
  }
}
```

#### Add to Cart
```
POST /api/cart/:userId/add
```
Adds an item to the user's cart.

**Request Body:**
```json
{
  "id": "product-1",
  "name": "Product Name",
  "price": 999,
  "quantity": 1
}
```

#### Remove from Cart
```
DELETE /api/cart/:userId/item/:itemId
```
Removes a specific item from the cart.

#### Clear Cart
```
DELETE /api/cart/:userId
```
Clears all items from the user's cart.

---

### Checkout APIs

#### Checkout
```
POST /api/checkout/:userId
```
Processes an order and generates discount code for every nth order.

**Request Body:**
```json
{
  "discountCode": "DISCOUNT10" // Optional
}
```

**Response:**
```json
{
  "order": {
    "orderId": "ORD-1701234567890",
    "userId": "user123",
    "items": [...],
    "subtotal": 1000,
    "discountAmount": 100,
    "total": 900,
    "timestamp": "2025-11-29T10:30:00.000Z"
  },
  "newDiscountCode": {
    "code": "DISCOUNT10-ABC123",
    "discountPercentage": 10
  }
}
```

#### Validate Discount Code
```
POST /api/checkout/validate-discount
```
Validates if a discount code is valid for a user.

**Request Body:**
```json
{
  "code": "DISCOUNT10-ABC123",
  "userId": "user123"
}
```

---

### Admin APIs

#### Get Statistics
```
GET /api/admin/stats
```
Returns store statistics.

**Response:**
```json
{
  "stats": {
    "totalOrders": 10,
    "totalRevenue": 15000,
    "totalItemsPurchased": 25,
    "totalDiscountAmount": 1500,
    "activeDiscountCodes": 3
  }
}
```

#### Get All Discount Codes
```
GET /api/admin/discount-codes
```
Returns all generated discount codes.

**Response:**
```json
{
  "discountCodes": [
    {
      "code": "DISCOUNT10-ABC123",
      "discountPercentage": 10,
      "userId": "user123",
      "used": false,
      "generatedAt": "2025-11-29T10:30:00.000Z"
    }
  ]
}
```

#### Generate Discount Code
```
POST /api/admin/generate-discount
```
Manually generates a discount code (for testing purposes).

#### Get All Orders
```
GET /api/admin/orders
```
Returns all orders placed in the system.

#### Reset All Data
```
DELETE /api/admin/reset
```
Clears all data (orders, carts, discount codes, statistics).

---

## Configuration

The nth order value can be configured in `server.js`:

```javascript
const NTH_ORDER = 3; // Every 3rd order gets a discount
```

## Project Structure

```
backend/
├── server.js           # Main server file with all API routes
├── store.js            # In-memory data store
├── routes/
│   ├── cart.js         # Cart management routes
│   ├── checkout.js     # Checkout and discount validation routes
│   └── admin.js        # Admin dashboard routes
├── __tests__/
│   ├── routes.test.js  # API endpoint tests
│   └── store.test.js   # Data store tests
├── jest.config.js      # Jest configuration
└── package.json        # Dependencies and scripts
```

## Design Decisions

### In-Memory Store
- Used JavaScript Maps for O(1) lookups
- Separate stores for carts, orders, and discount codes
- Simple and fast without external dependencies

### Discount Code Logic
- Generated for every nth order (configurable)
- Each user can have multiple codes but only one active at a time
- Codes are unique per user with timestamp-based IDs
- Once used, a code cannot be reused

### API Design
- RESTful endpoints
- User-centric cart management (each user has their own cart)
- Comprehensive validation and error handling
- Clear response structures

## Testing

The project includes comprehensive unit tests covering:
- All API endpoints
- Cart operations
- Checkout flow
- Discount code generation and validation
- Admin operations
- Edge cases and error scenarios

Run tests with:
```bash
npm test
```

## Error Handling

All endpoints include proper error handling:
- 400: Bad Request (invalid input)
- 404: Not Found (resource doesn't exist)
- 500: Server Error (unexpected errors)

## Author

Built for Uniblox Assignment
