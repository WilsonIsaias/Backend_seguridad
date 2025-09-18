// Importamos Prisma Client
const { PrismaClient } = require('@prisma/client');

// Creamos una única instancia de Prisma para toda la aplicación
const prisma = new PrismaClient();

// Exportamos la instancia para usar en controllers
module.exports = prisma;

//http://localhost:3000/api/categories
//http://localhost:3000/api/products
//http://localhost:3000/api/categories/2/products
//http://localhost:3000/api/products
//http://localhost:3000/api/products/count
//http://localhost:3000/api/products/sum-price

