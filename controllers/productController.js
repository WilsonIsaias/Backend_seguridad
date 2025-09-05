const db = require('../db');

// --- CREATE ---
// Crear un nuevo producto (POST /api/products)
exports.createProduct = async (req, res) => {
    const { name, description, price, category_id } = req.body; // incluir category_id
    try {
        const result = await db.query(
            'INSERT INTO products (name, description, price, category_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, description, price, category_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

// --- READ ---
// Obtener todos los productos (GET /api/products)
exports.getProducts = async (req, res) => { 
    try {
        const result = await db.query('SELECT * FROM products');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

// --- NUEVOS ENDPOINTS ---

// 1. Contar todos los productos (GET /api/products/count)
exports.countProducts = async (req, res) => {
    try {
        const result = await db.query('SELECT COUNT(*) FROM products');
        res.status(200).json({ total_products: parseInt(result.rows[0].count) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al contar los productos' });
    }
};

// 2. Sumatoria del precio de todos los productos (GET /api/products/sum-price)
exports.sumPriceProducts = async (req, res) => {
    try {
        const result = await db.query('SELECT SUM(price) FROM products');
        res.status(200).json({ total_price: parseFloat(result.rows[0].sum) || 0 });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al sumar los precios' });
    }
};

// 3. Obtener productos por categoría (GET /api/categories/:id/products)
exports.getProductsByCategory = async (req, res) => {
    const categoryId = req.params.id;
    try {
        const result = await db.query(
            'SELECT * FROM products WHERE category_id = $1',
            [categoryId]
        );
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener los productos por categoría' });
    }
};
