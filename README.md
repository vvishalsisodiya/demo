# Data API

A REST API for retrieving various types of data including users, products, and orders. Built with Node.js and Express.

## Features

- **Multiple Data Endpoints**: Users, Products, Orders
- **Advanced Filtering**: Filter data by various criteria
- **Search Functionality**: Search across different data types
- **Pagination**: Efficient data pagination
- **Sorting**: Sort products by different fields
- **Error Handling**: Comprehensive error handling and validation
- **Statistics**: Get overview statistics

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

3. **Access the API**
   - Base URL: `http://localhost:3000`
   - Health Check: `http://localhost:3000/health`
   - API Overview: `http://localhost:3000/api/data`

## API Endpoints

### Overview
- `GET /` - API information and available endpoints
- `GET /health` - Health check
- `GET /api/data` - API overview with statistics

### Users
- `GET /api/data/users` - Get all users with optional filtering
- `GET /api/data/users/:id` - Get user by ID

**Query Parameters for Users:**
- `department` - Filter by department
- `active` - Filter by active status (true/false)
- `role` - Filter by role
- `page` - Page number for pagination
- `limit` - Items per page (max 100)

### Products
- `GET /api/data/products` - Get all products with filtering and sorting
- `GET /api/data/products/:id` - Get product by ID
- `GET /api/data/products/category/:category` - Get products by category

**Query Parameters for Products:**
- `category` - Filter by category
- `inStock` - Filter by stock status (true/false)
- `brand` - Filter by brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `minRating` - Minimum rating filter
- `sortBy` - Sort field (name, price, rating, etc.)
- `sortOrder` - Sort order (asc/desc)
- `page` - Page number for pagination
- `limit` - Items per page (max 100)

### Orders
- `GET /api/data/orders` - Get all orders with optional filtering
- `GET /api/data/orders/:id` - Get order by ID
- `GET /api/data/orders/user/:userId` - Get orders by user ID

**Query Parameters for Orders:**
- `status` - Filter by order status
- `userId` - Filter by user ID
- `minAmount` - Minimum order amount
- `maxAmount` - Maximum order amount
- `page` - Page number for pagination
- `limit` - Items per page (max 100)

### Search & Statistics
- `GET /api/data/search?q=query` - Search across users and products
- `GET /api/data/stats` - Get detailed statistics

## Example Requests

### Get All Users
```bash
curl http://localhost:3000/api/data/users
```

### Get Users by Department with Pagination
```bash
curl "http://localhost:3000/api/data/users?department=Engineering&page=1&limit=5"
```

### Get Products Sorted by Price
```bash
curl "http://localhost:3000/api/data/products?sortBy=price&sortOrder=asc"
```

### Filter Products by Price Range
```bash
curl "http://localhost:3000/api/data/products?minPrice=100&maxPrice=500"
```

### Search for Items
```bash
curl "http://localhost:3000/api/data/search?q=laptop"
```

### Get Statistics
```bash
curl http://localhost:3000/api/data/stats
```

## Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 3,
    "totalItems": 25,
    "itemsPerPage": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

## Error Handling

Errors are returned with appropriate HTTP status codes and descriptive messages:

```json
{
  "error": "Error Type",
  "message": "Detailed error description",
  "status": 400,
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

## Development

### Scripts
- `npm start` - Start the production server
- `npm run dev` - Start development server with auto-reload

### Environment Variables
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## Sample Data

The API comes with sample data including:
- **5 Users** with different departments and roles
- **5 Products** across various categories
- **3 Orders** with different statuses

This makes it easy to test all endpoints immediately after setup.

## Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **dotenv** - Environment configuration
