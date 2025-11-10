// backend/sampleData.js
const sampleProducts = [
  {
    _id: 'p1',
    name: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with 30h battery.',
    price: 129.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1518443872-2cddef957f48?q=80&w=1200',
  },
  {
    _id: 'p2',
    name: 'Gaming Mouse',
    description: 'Ergonomic mouse with RGB and 8 programmable buttons.',
    price: 49.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1200',
  },
  {
    _id: 'p3',
    name: 'Running Shoes',
    description: 'Lightweight running shoes with breathable mesh.',
    price: 89.99,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200',
  },
];

function getAllProducts() {
  return sampleProducts;
}

function getProductById(id) {
  return sampleProducts.find((p) => String(p._id) === String(id));
}

module.exports = { sampleProducts, getAllProducts, getProductById };
