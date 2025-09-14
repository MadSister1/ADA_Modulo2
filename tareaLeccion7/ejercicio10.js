// historialServer.js
const net = require('net');
const historial = [];

const server = net.createServer((socket) => {
  socket.write('Historial de mensajes:\n');
  historial.forEach((msg) => socket.write(msg + '\n'));

  socket.on('data', (data) => {
    const mensaje = data.toString().trim();
    historial.push(mensaje);
    if (historial.length > 10) historial.shift(); // Mantener solo los últimos 10
    socket.write('Mensaje recibido\n');
  });

  socket.on('end', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(5009, () => {
  console.log('Servidor con historial de mensajes en puerto 5009');
});