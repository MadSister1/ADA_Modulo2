const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tareasDiarias.json');
let tareas = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarTareas() {
  fs.writeFileSync(filePath, JSON.stringify(tareas, null, 2));
}

function agregarTarea(descripcion) {
  tareas.push({ descripcion, estado: "pendiente" });
  guardarTareas();
}

function listarTareas() {
  console.log("🗓 Tareas diarias:");
  tareas.forEach(t => console.log(`${t.descripcion} - ${t.estado}`));
}

function marcarCompletada(descripcion) {
  const tarea = tareas.find(t => t.descripcion === descripcion);
  if (tarea) {
    tarea.estado = "completada";
    guardarTareas();
  }
}
