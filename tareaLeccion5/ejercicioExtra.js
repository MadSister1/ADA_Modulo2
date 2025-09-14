// servidor.js
const net = require('net');

// Paso 1
let clientesConectados = 0;

// Paso 2 y 3
const servidor = net.createServer((socket) => {
  clientesConectados++;
  console.log(`Un cliente se ha conectado. Clientes conectados: ${clientesConectados}`);

  socket.on('end', () => {
    clientesConectados--;
    console.log(`Un cliente se ha desconectado. Clientes conectados: ${clientesConectados}`);
  });
});

// Paso 4
servidor.listen(5000, () => {
  console.log('Servidor TCP escuchando en el puerto 5000...');
});