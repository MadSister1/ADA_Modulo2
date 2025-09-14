// cliente4.js
const net = require('net');

const client = net.createConnection({ port: 5000 });

client.on('error', (err) => {
  console.log(`     Error: ${err.message}`);
});

client.on('close', () => {
  console.log('     Conexión cerrada inesperadamente');
});