// clienteTimeout.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
  client.write('¡Hola, servidor!');
});

let timeout = setTimeout(() => {
  console.log('No se recibieron datos en 10 segundos. Destruyendo conexión...');
  client.destroy();
}, 10000);

client.on('data', (data) => {
  console.log(`Recibido: ${data.toString()}`);
  clearTimeout(timeout);
});