// mensajeServer.js
const net = require('net');

const server = net.createServer((socket) => {
  console.log('Cliente conectado');

  socket.on('data', (data) => {
    const mensaje = data.toString().trim();

    if (mensaje === 'Hola') {
      socket.write('¡Bienvenido!');
    } else if (mensaje === 'Adiós') {
      socket.write('¡Hasta luego!');
      socket.end();
    } else {
      socket.write(`Mensaje recibido: ${mensaje}`);
    }
  });

  socket.on('end', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(5002, () => {
  console.log('Servidor de mensajes personalizados en puerto 5002');
});