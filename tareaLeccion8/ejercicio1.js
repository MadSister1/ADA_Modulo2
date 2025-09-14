// cliente1.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
  client.write('¡Hola, servidor!');
});

client.on('data', (data) => {
  console.log(`Respuesta del servidor: ${data.toString()}`);
});