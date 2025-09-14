// cliente2.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
  client.write('¡Hola, servidor!');
  client.setTimeout(5000);
});

client.on('data', (data) => {
  console.log(`Respuesta: ${data.toString()}`);
  client.setTimeout(5000); // Reinicia el timeout
});

client.on('timeout', () => {
  console.log('        Tiempo de espera agotado');
  client.end();
});