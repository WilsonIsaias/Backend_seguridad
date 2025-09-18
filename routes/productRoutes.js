const express = require('express');
const router = express.Router();
const {
    getProducts,
    createProduct,
    countProducts,
    sumPriceProducts,
    getProductsByCategory
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

// Rutas protegidas (requieren token JWT)
router.get('/', protect, getProducts);
router.post('/', protect, createProduct);

// Rutas públicas
router.get('/count', countProducts);
router.get('/sum-price', sumPriceProducts);
router.get('/categories/:id/products', getProductsByCategory);

module.exports = router;