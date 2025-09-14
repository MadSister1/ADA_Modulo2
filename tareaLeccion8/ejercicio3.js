// cliente3.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
});

let primera = true;

client.on('data', (data) => {
  console.log(`Mensaje: ${data.toString()}`);

  if (primera) {
    primera = false;
    client.pause();
    console.log('Recepción pausada por 3 segundos...');
    setTimeout(() => {
      console.log('Recepción reanudada');
      client.resume();
    }, 3000);
  }
});