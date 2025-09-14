// cliente5.js
const net = require('net');

const client = net.createConnection({ port: 5000 }, () => {
  client.write('¿Sigues ahí, servidor?');
});

client.on('end', () => {
  console.log('        El servidor cerró la conexión');
});