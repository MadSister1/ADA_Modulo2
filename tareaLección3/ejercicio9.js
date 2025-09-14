const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'eventos.json');
let eventos = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarEventos() {
  fs.writeFileSync(filePath, JSON.stringify(eventos, null, 2));
}

function agregarEvento(nombre, fecha, lugar) {
  eventos.push({ id: Date.now(), nombre, fecha, lugar });
  guardarEventos();
}

function listarEventos() {
  console.log("🎉 Eventos:");
  eventos.forEach(e => console.log(`${e.id} - ${e.nombre} (${e.fecha}) en ${e.lugar}`));
}

function eliminarEvento(id) {
  eventos = eventos.filter(e => e.id !== id);
  guardarEventos();
}

