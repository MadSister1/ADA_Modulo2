// clienteReintentos.js
const net = require('net');

let intentos = 0;
const MAX_INTENTOS = 5;

function conectar() {
  const client = net.createConnection({ port: 5000 });

  client.on('connect', () => {
    console.log('Conectado al servidor');
    intentos = 0;
    client.write('¡Hola, servidor!');
  });

  client.on('data', (data) => {
    console.log(`Respuesta: ${data.toString()}`);
  });

  client.on('error', () => {
    intentos++;
    console.log(`Error de conexión. Intento ${intentos}/${MAX_INTENTOS}`);
    if (intentos >= MAX_INTENTOS) {
      console.log('Máximo de intentos alcanzado. Abortando...');
      process.exit(1);
    } else {
      setTimeout(conectar, 2000);
    }
  });

  client.on('close', () => {
    console.log('Conexión cerrada');
  });
}

conectar();