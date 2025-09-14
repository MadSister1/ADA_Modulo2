// tareas.js
const fs = require('fs');

function cargarTareas() {
  if (!fs.existsSync('tareas.json')) return [];
  return JSON.parse(fs.readFileSync('tareas.json', 'utf-8'));
}

function guardarTareas(tareas) {
  fs.writeFileSync('tareas.json', JSON.stringify(tareas, null, 2));
}

function agregarTarea(nombre, descripcion) {
  const tareas = cargarTareas();
  tareas.push({ nombre, descripcion, estado: "pendiente" });
  guardarTareas(tareas);
  console.log("Tarea agregada.");
}

function completarTarea(nombre) {
  let tareas = cargarTareas();
  tareas = tareas.map(t =>
    t.nombre === nombre ? { ...t, estado: "completa" } : t
  );
  guardarTareas(tareas);
  console.log("Tarea actualizada a completa.");
}

function listarPorEstado() {
  const tareas = cargarTareas();
  const pendientes = tareas.filter(t => t.estado === "pendiente");
  const completas = tareas.filter(t => t.estado === "completa");
  console.log("Pendientes:", pendientes);
  console.log("Completas:", completas);
}

