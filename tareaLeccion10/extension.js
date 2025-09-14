socket.on('data', (data) => {
  const mensaje = data.toString().trim();
  console.log(`${mensaje}`);

  // Confirmación al remitente
  socket.write('Mensaje recibido');

  // Broadcast a otros clientes
  clientes.forEach((cliente) => {
    if (cliente !== socket) {
      cliente.write(`Otro cliente dijo: ${mensaje}`);
    }
  });
});