const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'contactos.json');
let contactos = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarContactos() {
  fs.writeFileSync(filePath, JSON.stringify(contactos, null, 2));
}

function agregarContacto(nombre, telefono, correo) {
  contactos.push({ nombre, telefono, correo });
  guardarContactos();
}

function listarContactos() {
  console.log("📇 Contactos:");
  contactos.forEach(c => console.log(`${c.nombre} - ${c.telefono} - ${c.correo}`));
}

function eliminarContacto(correo) {
  contactos = contactos.filter(c => c.correo !== correo);
  guardarContactos();
}

