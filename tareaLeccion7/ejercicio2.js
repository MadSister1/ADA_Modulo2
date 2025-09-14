// timeoutServer.js
const net = require('net');

const server = net.createServer((socket) => {
  console.log('Cliente conectado');
  socket.setTimeout(10000); // 10 segundos

  socket.on('data', (data) => {
    console.log(`Datos recibidos: ${data}`);
    socket.setTimeout(10000); // Reinicia el timeout
  });

  socket.on('timeout', () => {
    console.log('Tiempo de espera agotado. Cerrando conexión...');
    socket.end('Conexión cerrada por inactividad.');
  });

  socket.on('end', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(5001, () => {
  console.log('Servidor con timeout escuchando en el puerto 5001');
});