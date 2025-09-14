// chatServer.js
const net = require('net');
const clientes = [];

const server = net.createServer((socket) => {
  clientes.push(socket);
  console.log('Nuevo cliente conectado');
  broadcast('Un nuevo usuario se ha unido al chat', socket);

  socket.on('data', (data) => {
    const mensaje = data.toString().trim();
    broadcast(`Mensaje: ${mensaje}`, socket);
  });

  socket.on('end', () => {
    clientes.splice(clientes.indexOf(socket), 1);
    console.log('Cliente desconectado');
    broadcast('Un usuario ha salido del chat', socket);
  });

  socket.on('error', () => {
    clientes.splice(clientes.indexOf(socket), 1);
  });
});

function broadcast(mensaje, remitente) {
  clientes.forEach((cliente) => {
    if (cliente !== remitente) {
      cliente.write(mensaje + '\n');
    }
  });
}

server.listen(5006, () => {
  console.log('Servidor de chat grupal en puerto 5006');
});