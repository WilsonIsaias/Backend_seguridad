const prisma = require('../db');
const asyncHandler = require('express-async-handler');

// Obtener todos los productos (ruta protegida)
const getProducts = asyncHandler(async (req, res) => {
    const products = await prisma.products.findMany({
        orderBy: { id: 'desc' }
    });
    
    res.status(200).json({ 
        user: req.user, // Info del usuario autenticado
        products 
    });
});

// Crear nuevo producto (ruta protegida)
const createProduct = asyncHandler(async (req, res) => {
    const { name, description, price, category_id } = req.body;

    // Validación básica
    if (!name || !price) {
        res.status(400);
        throw new Error('Nombre y precio son requeridos.');
    }

    // Crear producto en la base de datos
    const product = await prisma.products.create({
        data: { 
            name, 
            description, 
            price: parseFloat(price), 
            category_id: category_id ? Number(category_id) : null
        }
    });

    res.status(201).json({ 
        message: 'Producto creado exitosamente',
        product 
    });
});

// Contar todos los productos
const countProducts = asyncHandler(async (req, res) => {
    const total = await prisma.products.count();
    res.json({ total_products: total });
});

// Sumar precios de todos los productos
const sumPriceProducts = asyncHandler(async (req, res) => {
    const products = await prisma.products.findMany({
        select: { price: true }
    });

    const total = products.reduce((acc, p) => acc + parseFloat(p.price), 0);
    res.json({ total_price: total });
});

// Obtener productos por categoría
const getProductsByCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const products = await prisma.products.findMany({
        where: { category_id: Number(id) },
        orderBy: { id: 'desc' }
    });
    
    res.json(products);
});

module.exports = {
    getProducts,
    createProduct,
    countProducts,
    sumPriceProducts,
    getProductsByCategory
};