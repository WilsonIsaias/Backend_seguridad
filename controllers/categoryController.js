const prisma = require('../db');
const asyncHandler = require('express-async-handler');

// Crear nueva categoría (ruta protegida)
const createCategory = asyncHandler(async (req, res) => {
    const { name } = req.body;

    // Validación
    if (!name || typeof name !== 'string') {
        res.status(400);
        throw new Error('name es requerido y debe ser string');
    }

    // Verificar si la categoría ya existe
    const categoryExists = await prisma.categories.findUnique({
        where: { name: name.trim() }
    });

    if (categoryExists) {
        res.status(409);
        throw new Error('La categoría ya existe');
    }

    // Crear categoría
    const category = await prisma.categories.create({
        data: { name: name.trim() }
    });

    res.status(201).json(category);
});

// Obtener todas las categorías (ruta protegida)
const getCategories = asyncHandler(async (req, res) => {
    const categories = await prisma.categories.findMany({
        orderBy: { id: 'desc' }
    });

    res.status(200).json(categories);
});

// Obtener productos por categoría (ruta protegida)
const getProductsByCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (isNaN(Number(id))) {
        res.status(400);
        throw new Error('id de categoría inválido');
    }

    const products = await prisma.products.findMany({
        where: { category_id: Number(id) },
        orderBy: { id: 'desc' }
    });

    res.status(200).json(products);
});

module.exports = {
    createCategory,
    getCategories,
    getProductsByCategory
};