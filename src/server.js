const express = require('express');
require('dotenv').config(); // Cargar variables de entorno
const cors = require('cors');

// Importar rutas y middlewares
const authRoutes = require('../routes/authRoutes');
const categoryRoutes = require('../routes/categoryRoutes');
const productRoutes = require('../routes/productRoutes');
const { errorHandler } = require('../middleware/errorMiddleware');

const PORT = process.env.PORT || 3000;
const app = express();

// Middlewares globales
app.use(cors()); // Permitir peticiones desde otros orígenes
app.use(express.json()); // Parsear JSON en requests
app.use(express.urlencoded({ extended: false })); // Parsear formularios

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API funcionando correctamente' });
});

// Rutas de la API
app.use('/api/auth', authRoutes); // Rutas de autenticación
app.use('/api/categories', categoryRoutes); // Rutas de categorías
app.use('/api/products', productRoutes); // Rutas de productos

// Middleware de manejo de errores (debe ir al final)
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});