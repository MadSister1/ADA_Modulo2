// clienteRefUnref.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
  client.write('¡Hola, servidor!');
});

client.on('data', (data) => console.log(`Data: ${data.toString()}`));
client.on('end', () => console.log('Conexión finalizada por el servidor'));
client.on('close', () => console.log('Conexión cerrada'));
client.on('error', (err) => console.log(`Error: ${err.message}`));

setTimeout(() => {
  console.log('client.unref() activado');
  client.unref();
}, 10000);

setTimeout(() => {
  console.log('client.ref() activado');
  client.ref();
}, 15000);

setTimeout(() => {
  console.log('Finalizando conexión');
  client.end();
}, 20000);