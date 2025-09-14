// client.js
const net = require('net');
const readlineSync = require('readline-sync');

const client = net.createConnection({ port: 5000, host: 'localhost' }, () => {
  console.log('Conectado al servidor');

  while (true) {
    const mensaje = readlineSync.question('Escribe un mensaje (o "salir" para desconectar): ');
    if (mensaje.toLowerCase() === 'salir') {
      client.end();
      break;
    }
    client.write(mensaje);
  }
});

client.on('data', (data) => {
  console.log(`Respuesta del servidor: ${data.toString()}`);
});

client.on('end', () => {
  console.log('Desconectado del servidor');
});

client.on('error', (err) => {
  console.error(`Error: ${err.message}`);
});