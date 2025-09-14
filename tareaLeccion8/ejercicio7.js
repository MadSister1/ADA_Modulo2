// cliente7.js
const net = require('net');

const client = net.createConnection({ port: 5000 });

client.on('error', (err) => {
  console.log(`Error: ${err.message}`);
  client.destroy();
  console.log('     Conexión destruida');
});