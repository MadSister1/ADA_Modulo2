// servidor.js
const net = require('net');

const servidor = net.createServer((socket) => {
  console.log('¡Un cliente se ha conectado!');

  socket.on('data', (data) => {
    const mensaje = data.toString();
    console.log(`Mensaje recibido del cliente: ${mensaje}`);

    socket.write('¡Hola, cliente! Tu mensaje fue recibido correctamente.');
  });

  socket.on('end', () => {
    console.log('El cliente se ha desconectado.');
  });
});

servidor.listen(5000, () => {
  console.log('Servidor TCP escuchando en el puerto 5000...');
});