// authServer.js
const net = require('net');

const USUARIO = 'admin';
const CONTRASEÑA = '1234';

const server = net.createServer((socket) => {
  socket.write('Usuario: ');

  let estado = 'usuario';
  let nombre = '';

  socket.on('data', (data) => {
    const entrada = data.toString().trim();

    if (estado === 'usuario') {
      nombre = entrada;
      socket.write('Contraseña: ');
      estado = 'contraseña';
    } else if (estado === 'contraseña') {
      if (nombre === USUARIO && entrada === CONTRASEÑA) {
        socket.write('Autenticación exitosa. Puedes enviar mensajes.\n');
        estado = 'autenticado';
      } else {
        socket.write('Credenciales incorrectas. Conexión cerrada.\n');
        socket.end();
      }
    } else if (estado === 'autenticado') {
      socket.write(`Mensaje recibido: ${entrada}\n`);
    }
  });
});

server.listen(5007, () => {
  console.log('Servidor con autenticación en puerto 5007');
});