// clienteTemporizado.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
  client.write('Inicio de sesión');
});

client.on('data', (data) => {
  console.log(`Servidor: ${data.toString()}`);
});

const intervalo = setInterval(() => {
  client.write('Mensaje automático');
}, 5000);

setTimeout(() => {
  clearInterval(intervalo);
  console.log('Cerrando conexión tras 20 segundos');
  client.end();
}, 20000);