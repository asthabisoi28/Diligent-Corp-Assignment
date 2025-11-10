// backend/seed/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');

(async function seed() {
  try {
    await connectDB();

    const sampleProducts = [
      {
        name: 'Wireless Headphones',
        description: 'Noise-cancelling over-ear headphones with 30h battery.',
        price: 129.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1518443872-2cddef957f48?q=80&w=1200',
      },
      {
        name: 'Gaming Mouse',
        description: 'Ergonomic mouse with RGB and 8 programmable buttons.',
        price: 49.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1200',
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight running shoes with breathable mesh.',
        price: 89.99,
        category: 'Footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200',
      },
    ];

    await Product.deleteMany({});
    const created = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${created.length} products.`);
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
})();
