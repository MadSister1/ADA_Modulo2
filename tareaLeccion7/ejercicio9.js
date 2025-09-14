// fileServer.js
const net = require('net');
const fs = require('fs');

const MAX_SIZE = 1024 * 1024; // 1 MB
let buffer = Buffer.alloc(0);

const server = net.createServer((socket) => {
  socket.write('Envía tu archivo de texto:\n');

  socket.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);

    if (buffer.length > MAX_SIZE) {
      socket.write('Archivo demasiado grande. Conexión cerrada.\n');
      socket.end();
      return;
    }
  });

  socket.on('end', () => {
    fs.writeFile('archivo_recibido.txt', buffer, (err) => {
      if (err) {
        socket.write('Error al guardar el archivo.\n');
      } else {
        console.log('Archivo guardado correctamente.');
      }
    });
  });
});

server.listen(5008, () => {
  console.log('Servidor de transferencia de archivos en puerto 5008');
});