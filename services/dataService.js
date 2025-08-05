const { users, products, orders } = require('../data/sampleData');

class DataService {
  // Users methods
  static getAllUsers(filters = {}) {
    let filteredUsers = [...users];

    // Apply filters
    if (filters.department) {
      filteredUsers = filteredUsers.filter(user => 
        user.department.toLowerCase().includes(filters.department.toLowerCase())
      );
    }

    if (filters.active !== undefined) {
      filteredUsers = filteredUsers.filter(user => user.active === filters.active);
    }

    if (filters.role) {
      filteredUsers = filteredUsers.filter(user => 
        user.role.toLowerCase().includes(filters.role.toLowerCase())
      );
    }

    return this.applyPagination(filteredUsers, filters.page, filters.limit);
  }

  static getUserById(id) {
    const userId = parseInt(id);
    return users.find(user => user.id === userId);
  }

  static searchUsers(query) {
    const searchTerm = query.toLowerCase();
    return users.filter(user => 
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.department.toLowerCase().includes(searchTerm) ||
      user.role.toLowerCase().includes(searchTerm)
    );
  }

  // Products methods
  static getAllProducts(filters = {}) {
    let filteredProducts = [...products];

    // Apply filters
    if (filters.category) {
      filteredProducts = filteredProducts.filter(product => 
        product.category.toLowerCase().includes(filters.category.toLowerCase())
      );
    }

    if (filters.inStock !== undefined) {
      filteredProducts = filteredProducts.filter(product => product.inStock === filters.inStock);
    }

    if (filters.brand) {
      filteredProducts = filteredProducts.filter(product => 
        product.brand.toLowerCase().includes(filters.brand.toLowerCase())
      );
    }

    if (filters.minPrice !== undefined) {
      filteredProducts = filteredProducts.filter(product => product.price >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter(product => product.price <= parseFloat(filters.maxPrice));
    }

    if (filters.minRating !== undefined) {
      filteredProducts = filteredProducts.filter(product => product.rating >= parseFloat(filters.minRating));
    }

    // Sort products
    if (filters.sortBy) {
      filteredProducts.sort((a, b) => {
        const field = filters.sortBy;
        const order = filters.sortOrder === 'desc' ? -1 : 1;
        
        if (typeof a[field] === 'number') {
          return (a[field] - b[field]) * order;
        } else {
          return a[field].localeCompare(b[field]) * order;
        }
      });
    }

    return this.applyPagination(filteredProducts, filters.page, filters.limit);
  }

  static getProductById(id) {
    const productId = parseInt(id);
    return products.find(product => product.id === productId);
  }

  static searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }

  static getProductsByCategory(category) {
    return products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Orders methods
  static getAllOrders(filters = {}) {
    let filteredOrders = [...orders];

    // Apply filters
    if (filters.status) {
      filteredOrders = filteredOrders.filter(order => 
        order.status.toLowerCase() === filters.status.toLowerCase()
      );
    }

    if (filters.userId) {
      filteredOrders = filteredOrders.filter(order => order.userId === parseInt(filters.userId));
    }

    if (filters.minAmount !== undefined) {
      filteredOrders = filteredOrders.filter(order => order.totalAmount >= parseFloat(filters.minAmount));
    }

    if (filters.maxAmount !== undefined) {
      filteredOrders = filteredOrders.filter(order => order.totalAmount <= parseFloat(filters.maxAmount));
    }

    return this.applyPagination(filteredOrders, filters.page, filters.limit);
  }

  static getOrderById(id) {
    const orderId = parseInt(id);
    return orders.find(order => order.id === orderId);
  }

  static getOrdersByUserId(userId) {
    return orders.filter(order => order.userId === parseInt(userId));
  }

  // Utility methods
  static applyPagination(data, page = 1, limit = 10) {
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    const paginatedData = data.slice(startIndex, endIndex);

    return {
      data: paginatedData,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(data.length / limitNum),
        totalItems: data.length,
        itemsPerPage: limitNum,
        hasNextPage: endIndex < data.length,
        hasPrevPage: pageNum > 1
      }
    };
  }

  static getStats() {
    return {
      totalUsers: users.length,
      activeUsers: users.filter(user => user.active).length,
      totalProducts: products.length,
      inStockProducts: products.filter(product => product.inStock).length,
      totalOrders: orders.length,
      completedOrders: orders.filter(order => order.status === 'completed').length,
      totalRevenue: orders
        .filter(order => order.status === 'completed')
        .reduce((sum, order) => sum + order.totalAmount, 0),
      categories: [...new Set(products.map(product => product.category))],
      departments: [...new Set(users.map(user => user.department))]
    };
  }
}

module.exports = DataService;