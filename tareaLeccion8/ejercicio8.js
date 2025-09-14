// cliente8.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
});

client.unref(); // Permite que el proceso termine si no hay otras tareas

setTimeout(() => {
  client.ref(); // Mantiene el proceso activo
  console.log('ref() activado después de 5 segundos');
}, 5000);