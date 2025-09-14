const filtrarPalabrasLargas = (palabras, longitudMinima) => 
  palabras.filter(palabra => palabra.length > longitudMinima);

// Ejemplo de uso
const lista = ["sol", "montaña", "cielo", "universo", "luz"];
const resultado = filtrarPalabrasLargas(lista, 5);
console.log("Palabras con más de 5 caracteres:", resultado); // ["montaña", "universo"]