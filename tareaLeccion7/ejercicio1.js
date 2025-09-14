// ecoServer.js
const net = require('net');

const server = net.createServer((socket) => {
  console.log('Cliente conectado');

  socket.on('data', (data) => {
    console.log(`Datos recibidos: ${data}`);
    socket.write(data); // Eco
  });

  socket.on('end', () => {
    console.log('Cliente desconectado (end)');
  });

  socket.on('close', () => {
    console.log('Conexión cerrada (close)');
  });
});

server.listen(5000, () => {
  console.log('Servidor de eco escuchando en el puerto 5000');
});