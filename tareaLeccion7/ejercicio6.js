// comandoServer.js
const net = require('net');

const server = net.createServer((socket) => {
  console.log('Cliente conectado');

  socket.on('data', (data) => {
    const comando = data.toString().trim().toLowerCase();

    if (comando === 'fecha') {
      socket.write(`Fecha y hora actual: ${new Date().toLocaleString()}`);
    } else if (comando === 'ip') {
      socket.write(`Tu IP es: ${socket.remoteAddress}`);
    } else if (comando === 'salir') {
      socket.write('Cerrando conexión...');
      socket.end();
    } else {
      socket.write('Comando no reconocido');
    }
  });

  socket.on('end', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(5005, () => {
  console.log('Servidor de comandos en puerto 5005');
});