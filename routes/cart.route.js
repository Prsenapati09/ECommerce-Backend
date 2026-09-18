const express = require('express');
const router = express.Router();
const { addToCart, getCart, removeFromCart } = require('../controller/Cart.controller');
const auth = require('../middleware/Auth.middleware');

// Get cart data for UI
router.get('/', auth, getCart);

// Add item to cart
router.post('/add', auth, addToCart);

// Remove specific item (using productId as a param)
router.delete('/:productId',auth, removeFromCart);

module.exports = router;