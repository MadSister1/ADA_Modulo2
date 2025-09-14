const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'libros.json');

// Cargar libros existentes o iniciar arreglo vacío
let libros = fs.existsSync(filePath)
  ? JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  : [];

// Función para guardar libros
function guardarLibros() {
  fs.writeFileSync(filePath, JSON.stringify(libros, null, 2));
}

// 1. Agregar un libro
function agregarLibro(nombre) {
  libros.push({ nombre });
  guardarLibros();
  console.log(`Libro agregado: ${nombre}`);
}

// 2. Listar libros
function listarLibros() {
  console.log("📚 Libros favoritos:");
  libros.forEach((libro, index) => {
    console.log(`${index + 1}. ${libro.nombre}`);
  });
}

