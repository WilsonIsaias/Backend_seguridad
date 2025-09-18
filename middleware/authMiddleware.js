const jwt = require('jsonwebtoken');
const prisma = require('../db');

const protect = async (req, res, next) => {
    let token;

    // Revisamos si existe un header Authorization con Bearer token
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extraemos el token después de 'Bearer '
            token = req.headers.authorization.split(' ')[1];
            
            // Verificamos y decodificamos el token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Buscamos usuario por id del token y lo agregamos a req.user
            req.user = await prisma.users.findUnique({
                where: { id: decoded.id },
                select: { id: true, email: true }
            });

            if (!req.user) {
                res.status(401);
                throw new Error('No autorizado, usuario no encontrado.');
            }

            next(); // Continuamos al siguiente middleware/controlador
        } catch (error) {
            res.status(401);
            next(new Error('No autorizado, el token falló.'));
        }
    }

    if (!token) {
        res.status(401);
        next(new Error('No autorizado, no se proporcionó un token.'));
    }
};

module.exports = { protect };