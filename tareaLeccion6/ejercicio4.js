require('dotenv').config();
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const saludo = process.env.START_MESSAGE || '¡Bienvenido!';

console.log(saludo);

rl.question('Por favor, ingresa tu nombre: ', (nombre) => {
  console.log(`¡Hasta luego, ${nombre}!`);
  rl.close();
});