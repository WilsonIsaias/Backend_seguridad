const express = require('express');
const router = express.Router();
const {
    createCategory,
    getCategories,
    getProductsByCategory
} = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');

// Todas las rutas protegidas (requieren token JWT)
router.post('/', protect, createCategory);
router.get('/', protect, getCategories);
router.get('/:id/products', protect, getProductsByCategory);

module.exports = router;