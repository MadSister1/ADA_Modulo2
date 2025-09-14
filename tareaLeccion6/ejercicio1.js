require('dotenv').config();

const saludo = process.env.GREETING || '¡Bienvenido!';
const nombre = process.argv[2] || 'Invitado';

console.log(`${saludo} ${nombre}`);