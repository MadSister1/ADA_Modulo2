// clienteComandos.js
const net = require('net');
const readline = require('readline');

const client = net.createConnection({ port: 5000 }, () => {
  console.log('Conectado al servidor');
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

client.on('data', (data) => {
  const respuesta = data.toString().trim();
  console.log(`Servidor: ${respuesta}`);
  if (respuesta === 'EXIT') {
    console.log('Servidor solicitó cierre. Finalizando...');
    client.end();
    rl.close();
  }
});

rl.on('line', (input) => {
  if (/^CMD_/.test(input)) {
    client.write(input);
  } else {
    console.log('Comando inválido. Usa el formato CMD_...');
  }
});