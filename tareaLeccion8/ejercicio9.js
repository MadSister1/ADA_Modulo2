// cliente9.js
const net = require('net');

function conectar() {
  const client = net.createConnection({ port: 5000 });

  client.on('connect', () => {
    console.log('Conectado al servidor');
    client.write('¡Hola de nuevo!');
  });

  client.on('error', () => {
    console.log('Error de conexión. Reintentando en 3 segundos...');
    setTimeout(conectar, 3000);
  });
}

conectar();