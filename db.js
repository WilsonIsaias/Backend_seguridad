const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
 user: process.env.DB_USER,
 host: process.env.DB_HOST,
 database: process.env.DB_DATABASE,
 password: process.env.DB_PASSWORD,
 port: parseInt(process.env.DB_PORT) || 5432,
});

// Verifica la conexión al iniciar
pool.connect((err, client, release) => {
 if (err) {
 return console.error('Error adquiriendo cliente', err.stack);
 }
 console.log('Conexión a PostgreSQL establecida exitosamente.');
 client.release();
});

module.exports = {
 query: (text, params) => pool.query(text, params),
};

//http://localhost:3000/api/categories
//http://localhost:3000/api/products
//http://localhost:3000/api/categories/2/products
//http://localhost:3000/api/products
//http://localhost:3000/api/products/count
//http://localhost:3000/api/products/sum-price


