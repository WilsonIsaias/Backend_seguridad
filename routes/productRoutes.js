const express = require('express')
const router = express.Router();
const productController = require('../controllers/productController');

// Rutas de productos
router.post('/products', productController.createProduct)
router.get('/products', productController.getProducts);

// NUEVOS ENDPOINTS
router.get('/products/count', productController.countProducts);
router.get('/products/sum-price', productController.sumPriceProducts);

// Ruta para obtener productos por categoría
router.get('/categories/:id/products', productController.getProductsByCategory);
module.exports = router;

