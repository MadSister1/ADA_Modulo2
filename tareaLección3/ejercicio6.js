const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'diario.json');
let entradas = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarDiario() {
  fs.writeFileSync(filePath, JSON.stringify(entradas, null, 2));
}

function agregarEntrada(fecha, texto) {
  entradas.push({ id: Date.now(), fecha, texto });
  guardarDiario();
}

function listarEntradas() {
  console.log("📖 Diario:");
  entradas.forEach(e => console.log(`${e.id} - ${e.fecha}: ${e.texto}`));
}

function eliminarEntrada(id) {
  entradas = entradas.filter(e => e.id !== id);
  guardarDiario();
}

