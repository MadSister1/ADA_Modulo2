const estudiantes = require('./estudiantes');

// Mostrar nombres
console.log("Nombres de estudiantes:");
estudiantes.forEach(e => console.log(e.nombre));

// Calcular promedio de notas de María
const maria = estudiantes.find(e => e.nombre === "María");
const promedioMaria = maria.notas.reduce((a, b) => a + b, 0) / maria.notas.length;
console.log(`Promedio de María: ${promedioMaria.toFixed(2)}`);

// Agregar nuevo estudiante
const nuevoEstudiante = {
  nombre: "Sofía",
  edad: 22,
  curso: "Fullstack",
  notas: [90, 93, 88]
};

estudiantes.push(nuevoEstudiante);

// Mostrar array actualizado en formato JSON
console.log("Lista actualizada de estudiantes:");
console.log(JSON.stringify(estudiantes, null, 2));