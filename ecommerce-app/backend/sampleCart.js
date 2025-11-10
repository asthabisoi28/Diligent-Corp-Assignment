// backend/sampleCart.js
const { getProductById } = require('./sampleData');

let cart = [];
let idCounter = 1;

function getCartItems() {
  // include populated product for parity with DB populate
  return cart.map((item) => ({
    _id: item._id,
    productId: getProductById(item.productId),
    quantity: item.quantity,
  }));
}

function addCartItem(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return null;
  const existing = cart.find((c) => String(c.productId) === String(productId));
  if (existing) {
    existing.quantity += quantity;
    return { ...existing };
  }
  const newItem = { _id: `c${idCounter++}`, productId, quantity };
  cart.push(newItem);
  return { ...newItem };
}

function deleteCartItem(id) {
  const idx = cart.findIndex((c) => String(c._id) === String(id));
  if (idx === -1) return false;
  cart.splice(idx, 1);
  return true;
}

module.exports = { getCartItems, addCartItem, deleteCartItem };
