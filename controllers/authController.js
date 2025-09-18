const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const prisma = require('../db');
const asyncHandler = require('express-async-handler');

// Registrar nuevo usuario
const register = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Validación básica
    if (!email || !password) {
        res.status(400);
        throw new Error('Por favor, proporciona email y contraseña.');
    }

    // Verificar si el usuario ya existe
    const userExists = await prisma.users.findUnique({ 
        where: { email } 
    });
    
    if (userExists) {
        res.status(400);
        throw new Error('Usuario ya existe.');
    }

    // Encriptar contraseña
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Crear usuario en la base de datos
    const user = await prisma.users.create({
        data: { 
            email, 
            password: hashedPassword 
        }
    });

    // Responder con datos del usuario y token JWT
    res.status(201).json({
        id: user.id,
        email: user.email,
        token: generateToken(user.id)
    });
});

// Login de usuario
const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    
    // Buscar usuario por email
    const user = await prisma.users.findUnique({ 
        where: { email } 
    });

    // Verificar usuario y contraseña
    if (user && await bcrypt.compare(password, user.password)) {
        res.json({
            id: user.id,
            email: user.email,
            token: generateToken(user.id)
        });
    } else {
        res.status(401);
        throw new Error('Credenciales inválidas.');
    }
});

// Generar token JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

module.exports = { register, login };