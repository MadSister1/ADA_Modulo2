// clienteReconexion.js
const net = require('net');

function conectar() {
  const client = net.createConnection({ port: 5000 }, () => {
    console.log('Conectado al servidor');
    client.write('¡Hola, servidor!');
  });

  client.on('data', (data) => {
    console.log(`Respuesta: ${data.toString()}`);
  });

  client.on('error', (err) => {
    console.log(`Error: ${err.message}`);
  });

  client.on('close', () => {
    console.log('Conexión cerrada. Reintentando en 3 segundos...');
    setTimeout(conectar, 3000);
  });
}

conectar();