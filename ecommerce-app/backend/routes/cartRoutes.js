const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');

// GET all cart items
router.get('/', async (req, res) => {
    try {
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
        const item = new CartItem({ productId, quantity: quantity ?? 1 });
        await item.save();
        res.status(201).json(item);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to add to cart' });
    }
});

// DELETE from cart
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await CartItem.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Cart item not found' });
        res.json({ message: 'Removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to remove from cart' });
    }
});

module.exports = router;

