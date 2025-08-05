// Sample data for the API
const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    age: 30,
    department: "Engineering",
    role: "Senior Developer",
    joinDate: "2022-01-15",
    active: true
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    age: 28,
    department: "Design",
    role: "UX Designer",
    joinDate: "2022-03-20",
    active: true
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    age: 35,
    department: "Marketing",
    role: "Marketing Manager",
    joinDate: "2021-11-10",
    active: true
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    age: 32,
    department: "Engineering",
    role: "Tech Lead",
    joinDate: "2021-08-05",
    active: false
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.brown@example.com",
    age: 29,
    department: "Sales",
    role: "Sales Representative",
    joinDate: "2023-02-14",
    active: true
  }
];

const products = [
  {
    id: 101,
    name: "Laptop Pro",
    category: "Electronics",
    price: 1299.99,
    description: "High-performance laptop for professionals",
    inStock: true,
    quantity: 25,
    brand: "TechCorp",
    rating: 4.5,
    tags: ["laptop", "professional", "high-performance"]
  },
  {
    id: 102,
    name: "Wireless Headphones",
    category: "Audio",
    price: 199.99,
    description: "Premium noise-cancelling wireless headphones",
    inStock: true,
    quantity: 50,
    brand: "AudioMax",
    rating: 4.7,
    tags: ["headphones", "wireless", "noise-cancelling"]
  },
  {
    id: 103,
    name: "Smart Watch",
    category: "Wearables",
    price: 299.99,
    description: "Feature-rich smartwatch with health tracking",
    inStock: false,
    quantity: 0,
    brand: "WearTech",
    rating: 4.3,
    tags: ["smartwatch", "health", "fitness"]
  },
  {
    id: 104,
    name: "Gaming Mouse",
    category: "Accessories",
    price: 79.99,
    description: "Precision gaming mouse with RGB lighting",
    inStock: true,
    quantity: 75,
    brand: "GameGear",
    rating: 4.6,
    tags: ["mouse", "gaming", "rgb"]
  },
  {
    id: 105,
    name: "4K Monitor",
    category: "Displays",
    price: 449.99,
    description: "Ultra-sharp 4K display for work and entertainment",
    inStock: true,
    quantity: 15,
    brand: "DisplayPro",
    rating: 4.8,
    tags: ["monitor", "4k", "display"]
  }
];

const orders = [
  {
    id: 1001,
    userId: 1,
    productIds: [101, 102],
    totalAmount: 1499.98,
    status: "completed",
    orderDate: "2024-01-15T10:30:00Z",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA"
    }
  },
  {
    id: 1002,
    userId: 2,
    productIds: [103],
    totalAmount: 299.99,
    status: "pending",
    orderDate: "2024-01-20T14:45:00Z",
    shippingAddress: {
      street: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      country: "USA"
    }
  },
  {
    id: 1003,
    userId: 3,
    productIds: [104, 105],
    totalAmount: 529.98,
    status: "shipped",
    orderDate: "2024-01-18T09:15:00Z",
    shippingAddress: {
      street: "789 Pine St",
      city: "Chicago",
      state: "IL",
      zipCode: "60601",
      country: "USA"
    }
  }
];

module.exports = {
  users,
  products,
  orders
};