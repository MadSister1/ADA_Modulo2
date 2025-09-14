function ordenarNumeros(array) {
  // Copiamos el array para no modificar el original
  const copia = [...array];

  // Usamos sort con una función de comparación
  copia.sort(function(a, b) {
    return a - b;
  });

  return copia;
}

// Ejemplo de uso
const numeros = [42, 7, 19, 3, 88, 15];
const ordenados = ordenarNumeros(numeros);
console.log("Array ordenado de menor a mayor:", ordenados);