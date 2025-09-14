// Crear objeto libro
let libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  año: 1967,
  genero: ["Realismo mágico", "Ficción", "Literatura latinoamericana"]
};

// Mostrar título y autor
console.log("Título:", libro.titulo);
console.log("Autor:", libro.autor);

// Actualizar el año
libro.año = 2020;

// Añadir propiedad páginas
libro.páginas = 417;

// Mostrar objeto actualizado
console.log("Libro actualizado:", libro);