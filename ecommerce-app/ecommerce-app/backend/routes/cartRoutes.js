const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const mongoose = require('mongoose');
const { getCartItems, addCartItem, deleteCartItem } = require('../sampleCart');

// GET all cart items
router.get('/', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.json(getCartItems());
        }
        const items = await CartItem.find().populate('productId');
        res.json(items);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch cart items' });
    }
});

// ADD to cart
router.post('/', async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        if (!productId) return res.status(400).json({ error: 'productId is required' });
        if (mongoose.connection.readyState !== 1) {
            const item = addCartItem(productId, quantity ?? 1);
            if (!item) return res.status(404).json({ error: 'Product not found' });
            const populated = getCartItems().find((i) => i._id === item._id);
            return res.status(201).json(populated);
        }
        const item = new CartItem({ productId, quantity: quantity ?? 1 });
        await item.save();
        const populated = await item.populate('productId');
        res.status(201).json(populated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to add to cart' });
    }
});

// DELETE from cart
router.delete('/:id', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            const ok = deleteCartItem(req.params.id);
            if (!ok) return res.status(404).json({ error: 'Cart item not found' });
            return res.json({ message: 'Removed' });
        }
        const deleted = await CartItem.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Cart item not found' });
        res.json({ message: 'Removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to remove from cart' });
    }
});

module.exports = router;

