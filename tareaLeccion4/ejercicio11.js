// contactos.js
const fs = require('fs');

function cargarContactos() {
  if (!fs.existsSync('contactos.json')) return [];
  return JSON.parse(fs.readFileSync('contactos.json', 'utf-8'));
}

function guardarContactos(contactos) {
  fs.writeFileSync('contactos.json', JSON.stringify(contactos, null, 2));
}

function agregarContacto(nombre, telefono, email) {
  const contactos = cargarContactos();
  if (contactos.find(c => c.nombre === nombre)) {
    console.log("Ese contacto ya existe.");
    return;
  }
  contactos.push({ nombre, telefono, email });
  guardarContactos(contactos);
  console.log("Contacto agregado.");
}

function listarContactos() {
  const contactos = cargarContactos();
  console.log("Lista de contactos:", contactos);
}

function buscarContacto(nombre) {
  const contactos = cargarContactos();
  const encontrado = contactos.find(c => c.nombre === nombre);
  console.log(encontrado || "Contacto no encontrado.");
}

