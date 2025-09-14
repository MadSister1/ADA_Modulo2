// cliente10.js
const net = require('net');

const client = net.createConnection({ port: 5000 });

let timeout;

function reiniciarTimeout() {
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    console.log('     No hay datos del servidor');
    client.end();
  }, 10000);
}

client.on('data', (data) => {
  console.log(`Mensaje: ${data.toString()}`);
  reiniciarTimeout();
});

client.on('connect', () => {
  console.log('Conectado al servidor');
  reiniciarTimeout();
});