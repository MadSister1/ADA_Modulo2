// errorServer.js
const net = require('net');

const server = net.createServer((socket) => {
  console.log('Cliente conectado');

  socket.on('data', (data) => {
    console.log(`Datos recibidos: ${data}`);
  });

  socket.on('error', (err) => {
    console.error(`Error en conexión: ${err.message}`);
    socket.destroy();
  });

  socket.on('end', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(5003, () => {
  console.log('Servidor con manejo de errores en puerto 5003');
});