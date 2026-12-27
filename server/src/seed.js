import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';

const products = [
  { name: 'Everyday Backpack', description: 'A durable everyday backpack with a padded laptop sleeve and water-resistant finish.', price: 59.99, category: 'Accessories', stock: 24, featured: true, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900' },
  { name: 'Wireless Headphones', description: 'Comfortable over-ear headphones with rich sound and long battery life.', price: 89.00, category: 'Electronics', stock: 18, featured: true, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900' },
  { name: 'Ceramic Coffee Set', description: 'Minimal ceramic cup and pour-over set for a calmer morning routine.', price: 34.50, category: 'Home', stock: 30, featured: false, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900' },
  { name: 'Classic Sneakers', description: 'Versatile low-top sneakers designed for everyday comfort.', price: 74.99, category: 'Fashion', stock: 12, featured: true, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900' },
  { name: 'Desk Lamp', description: 'A clean, adjustable desk lamp for focused work and reading.', price: 42.00, category: 'Home', stock: 16, featured: false, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900' },
  { name: 'Smart Watch', description: 'Track your activity and stay connected throughout the day.', price: 129.00, category: 'Electronics', stock: 9, featured: true, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900' }
];
try {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  const email = 'admin@shopsphere.demo';
  await User.deleteOne({ email });
  await User.create({ name: 'ShopSphere Admin', email, password: 'Admin12345!', role: 'admin' });
  console.log('Seed complete. Demo admin: admin@shopsphere.demo / Admin12345!');
} finally { await mongoose.disconnect(); }
