const invertirPalabras = texto => texto.split(" ").reverse().join(" ");

// Ejemplo de uso
const frase = "Aprender a programar abre puertas";
const resultado = invertirPalabras(frase);
console.log("Frase invertida:", resultado); // "puertas abre programar a Aprender"