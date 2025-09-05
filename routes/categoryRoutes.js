// src/routes/categoryRoutes.js
const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');

// Crear categoría
router.post('/categories', categoryController.createCategory);

// Listar categorías
router.get('/categories', categoryController.getCategories);

// Productos de una categoría (1–N)
router.get('/categories/:id/products', categoryController.getProductsByCategory);

module.exports = router;
