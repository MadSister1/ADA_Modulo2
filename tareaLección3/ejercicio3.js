const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tareas.json');
let tareas = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarTareas() {
  fs.writeFileSync(filePath, JSON.stringify(tareas, null, 2));
}

function agregarTarea(descripcion) {
  const nuevaTarea = { id: Date.now(), descripcion };
  tareas.push(nuevaTarea);
  guardarTareas();
}

function listarTareas() {
  console.log("📋 Tareas pendientes:");
  tareas.forEach(t => console.log(`${t.id}: ${t.descripcion}`));
}

function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  guardarTareas();
}

