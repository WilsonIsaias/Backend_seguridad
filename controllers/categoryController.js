// src/controllers/categoryController.js
const db = require('../db');

/**
 * Crear categoría
 * Endpoint: POST /api/categories
 * Body: { name }
 */
exports.createCategory = async (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'name es requerido y debe ser string' });
  }

  try {
    const result = await db.query(
      'INSERT INTO categories (name) VALUES ($1) RETURNING *',
      [name.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error al crear categoría:', err);
    // Maneja conflicto por UNIQUE name
    if (err.code === '23505') {
      return res.status(409).json({ error: 'La categoría ya existe' });
    }
    res.status(500).json({ error: 'Error al crear la categoría' });
  }
};

/**
 * Listar categorías
 * Endpoint: GET /api/categories
 */
exports.getCategories = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM categories ORDER BY id DESC');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error al obtener categorías:', err);
    res.status(500).json({ error: 'Error al obtener categorías' });
  }
};

/**
 * Obtener productos por categoría (relación 1–N)
 * Endpoint: GET /api/categories/:id/products
 */
exports.getProductsByCategory = async (req, res) => {
  const { id } = req.params;

  // Validación básica del id
  if (isNaN(Number(id))) {
    return res.status(400).json({ error: 'id de categoría inválido' });
  }

  try {
    const result = await db.query(
      `
      SELECT p.*
      FROM products p
      WHERE p.category_id = $1
      ORDER BY p.id DESC
      `,
      [Number(id)]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error al obtener productos por categoría:', err);
    res.status(500).json({ error: 'Error al obtener productos por categoría' });
  }
};
