// cliente6.js
const net = require('net');
const readline = require('readline');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado. Escribe tu mensaje:');
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

client.on('data', (data) => {
  console.log(`Servidor: ${data.toString()}`);
});

rl.on('line', (input) => {
  if (input.trim().toLowerCase() === 'salir') {
    client.end();
    rl.close();
  } else {
    client.write(input);
  }
});