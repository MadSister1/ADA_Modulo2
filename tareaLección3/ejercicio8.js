const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'proyectos.json');
let proyectos = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarProyectos() {
  fs.writeFileSync(filePath, JSON.stringify(proyectos, null, 2));
}

function agregarProyecto(nombre, estado = "pendiente") {
  proyectos.push({ id: Date.now(), nombre, estado });
  guardarProyectos();
}

function listarProyectos() {
  console.log("📁 Proyectos:");
  proyectos.forEach(p => console.log(`${p.id} - ${p.nombre}: ${p.estado}`));
}

function actualizarEstado(id, nuevoEstado) {
  const proyecto = proyectos.find(p => p.id === id);
  if (proyecto) {
    proyecto.estado = nuevoEstado;
    guardarProyectos();
  }
}

