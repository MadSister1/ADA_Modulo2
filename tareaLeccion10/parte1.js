// server.js
const net = require('net');

const clientes = [];

const server = net.createServer((socket) => {
  clientes.push(socket);
  console.log('Nuevo cliente conectado');

  socket.on('data', (data) => {
    const mensaje = data.toString().trim();
    console.log(`Mensaje recibido: ${mensaje}`);
    socket.write('Mensaje recibido');
  });

  socket.on('close', () => {
    console.log('Cliente desconectado');
    clientes.splice(clientes.indexOf(socket), 1);
  });

  socket.on('error', (err) => {
    console.error(`Error en la conexión: ${err.message}`);
  });
});

server.listen(5000, () => {
  console.log('Servidor TCP escuchando en el puerto 5000');
});