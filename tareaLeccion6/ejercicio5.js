require('dotenv').config();
const readline = require('readline');

const mensaje = process.env.WELCOME_MESSAGE || '¡Bienvenido al conversor de temperaturas!';
console.log(mensaje);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa la temperatura en grados Celsius: ', (celsius) => {
  const fahrenheit = (Number(celsius) * 9/5) + 32;
  console.log(`${celsius}°C equivalen a ${fahrenheit.toFixed(2)}°F`);
  console.log('¡Gracias por usar el conversor!');
  rl.close();
});