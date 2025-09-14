// contadorServer.js
const net = require('net');

let contador = 0;

const server = net.createServer((socket) => {
  contador++;
  console.log(`Nuevo cliente conectado. Total: ${contador}`);
  socket.write(`Eres el cliente número ${contador}`);

  socket.on('close', () => {
    contador--;
    console.log(`Cliente desconectado. Total: ${contador}`);
  });
});

server.listen(5004, () => {
  console.log('Servidor con contador de conexiones en puerto 5004');
});