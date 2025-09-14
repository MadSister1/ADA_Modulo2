const curso = require('./datos');

console.log("Información del curso:");
console.log("Nombre:", curso.nombreCurso);
console.log("Duración:", curso.duracion);
console.log("Temas:", curso.temas.join(", "));