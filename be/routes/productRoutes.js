const express = require('express');
const Product = require('../models/Product');
const { verifyToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// GET /api/products (Common: list all veggies)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/products (Admin: add a new veggie)
router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { name, price, unit, stock, description } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Product name and price are required' });
    }

    const product = await Product.create({
      name,
      price: Number(price),
      unit: unit || 'kg',
      stock: Number(stock) || 0,
      description: description || '',
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
