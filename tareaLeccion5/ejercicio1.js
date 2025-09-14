// servidor.js
const net = require('net');

const servidor = net.createServer(); // Servidor sin lógica aún

servidor.listen(5000, () => {
  console.log('Servidor TCP escuchando en el puerto 5000...');
});