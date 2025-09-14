// clientePausa.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
  client.write('¡Hola, servidor!');
});

client.on('data', (data) => {
  console.log(`Recibido: ${data.toString()}`);
});

setTimeout(() => {
  console.log('⏸ Pausando recepción de datos por 5 segundos...');
  client.pause();
}, 3000);

setTimeout(() => {
  console.log('Reanudando recepción de datos');
  client.resume();
}, 8000);

setTimeout(() => {
  console.log('Finalizando conexión');
  client.end();
}, 15000);