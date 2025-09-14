// Crear objeto estudiante
const estudiante = {
  nombre: "Ana",
  edad: 22,
  curso: "Desarrollo Web",
  notas: [85, 90, 78, 92]
};

// Convertir a JSON
const estudianteJSON = JSON.stringify(estudiante);
console.log("Cadena JSON:", estudianteJSON);

// Convertir de nuevo a objeto
const estudianteObjeto = JSON.parse(estudianteJSON);
console.log("Objeto convertido:", estudianteObjeto);