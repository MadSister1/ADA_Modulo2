const eliminarDuplicados = numeros => [...new Set(numeros)];

// Ejemplo de uso
const lista = [1, 2, 2, 3, 4, 4, 5, 1, 6];
const resultado = eliminarDuplicados(lista);
console.log("Array sin duplicados:", resultado); // [1, 2, 3, 4, 5, 6]