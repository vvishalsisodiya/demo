const express = require('express');
const router = express.Router();
const DataService = require('../services/dataService');

// Middleware for query parameter validation
const validatePagination = (req, res, next) => {
  const { page, limit } = req.query;
  
  if (page && (isNaN(page) || parseInt(page) < 1)) {
    return res.status(400).json({
      error: 'Invalid page parameter',
      message: 'Page must be a positive integer'
    });
  }
  
  if (limit && (isNaN(limit) || parseInt(limit) < 1 || parseInt(limit) > 100)) {
    return res.status(400).json({
      error: 'Invalid limit parameter',
      message: 'Limit must be a positive integer between 1 and 100'
    });
  }
  
  next();
};

// GET /api/data - Get overview/stats
router.get('/', (req, res) => {
  try {
    const stats = DataService.getStats();
    res.json({
      message: 'Data API Overview',
      stats,
      availableEndpoints: {
        users: '/api/data/users',
        products: '/api/data/products',
        orders: '/api/data/orders',
        search: '/api/data/search'
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/users - Get all users with optional filtering and pagination
router.get('/users', validatePagination, (req, res) => {
  try {
    const { department, active, role, page, limit } = req.query;
    
    const filters = {
      department,
      active: active !== undefined ? active === 'true' : undefined,
      role,
      page,
      limit
    };

    const result = DataService.getAllUsers(filters);
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/users/:id - Get user by ID
router.get('/users/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        error: 'Invalid user ID',
        message: 'User ID must be a number'
      });
    }

    const user = DataService.getUserById(id);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: `User with ID ${id} does not exist`
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/products - Get all products with optional filtering, sorting, and pagination
router.get('/products', validatePagination, (req, res) => {
  try {
    const { 
      category, 
      inStock, 
      brand, 
      minPrice, 
      maxPrice, 
      minRating,
      sortBy,
      sortOrder,
      page, 
      limit 
    } = req.query;
    
    const filters = {
      category,
      inStock: inStock !== undefined ? inStock === 'true' : undefined,
      brand,
      minPrice,
      maxPrice,
      minRating,
      sortBy,
      sortOrder,
      page,
      limit
    };

    const result = DataService.getAllProducts(filters);
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/products/:id - Get product by ID
router.get('/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        error: 'Invalid product ID',
        message: 'Product ID must be a number'
      });
    }

    const product = DataService.getProductById(id);
    
    if (!product) {
      return res.status(404).json({
        error: 'Product not found',
        message: `Product with ID ${id} does not exist`
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/products/category/:category - Get products by category
router.get('/products/category/:category', (req, res) => {
  try {
    const { category } = req.params;
    const products = DataService.getProductsByCategory(category);
    
    res.json({
      success: true,
      data: products,
      count: products.length,
      category: category
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/orders - Get all orders with optional filtering and pagination
router.get('/orders', validatePagination, (req, res) => {
  try {
    const { status, userId, minAmount, maxAmount, page, limit } = req.query;
    
    const filters = {
      status,
      userId,
      minAmount,
      maxAmount,
      page,
      limit
    };

    const result = DataService.getAllOrders(filters);
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/orders/:id - Get order by ID
router.get('/orders/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        error: 'Invalid order ID',
        message: 'Order ID must be a number'
      });
    }

    const order = DataService.getOrderById(id);
    
    if (!order) {
      return res.status(404).json({
        error: 'Order not found',
        message: `Order with ID ${id} does not exist`
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/orders/user/:userId - Get orders by user ID
router.get('/orders/user/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    
    if (isNaN(userId)) {
      return res.status(400).json({
        error: 'Invalid user ID',
        message: 'User ID must be a number'
      });
    }

    const orders = DataService.getOrdersByUserId(userId);
    
    res.json({
      success: true,
      data: orders,
      count: orders.length,
      userId: parseInt(userId)
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/search - Search across users and products
router.get('/search', (req, res) => {
  try {
    const { q, type } = req.query;
    
    if (!q) {
      return res.status(400).json({
        error: 'Missing search query',
        message: 'Please provide a search query using the "q" parameter'
      });
    }

    let results = {};

    if (!type || type === 'users') {
      results.users = DataService.searchUsers(q);
    }

    if (!type || type === 'products') {
      results.products = DataService.searchProducts(q);
    }

    res.json({
      success: true,
      query: q,
      results,
      totalResults: Object.values(results).reduce((sum, arr) => sum + arr.length, 0)
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

// GET /api/data/stats - Get detailed statistics
router.get('/stats', (req, res) => {
  try {
    const stats = DataService.getStats();
    res.json({
      success: true,
      data: stats,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
});

module.exports = router;