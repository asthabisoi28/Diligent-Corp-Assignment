const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const mongoose = require('mongoose');
const { getAllProducts, getProductById } = require('../sampleData');

// GET all products
router.get('/', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            // Fallback to in-memory data when DB is not connected
            return res.json(getAllProducts());
        }
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// GET single product
router.get('/:id', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            const p = getProductById(req.params.id);
            if (!p) return res.status(404).json({ error: 'Product not found' });
            return res.json(p);
        }
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});

module.exports = router;
