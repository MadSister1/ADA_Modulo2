function contarVocales(texto) {
  let contador = 0;
  const vocales = ['a', 'e', 'i', 'o', 'u'];

  for (let i = 0; i < texto.length; i++) {
    let caracter = texto[i].toLowerCase();
    if (vocales.includes(caracter)) {
      contador++;
    }
  }

  return contador;
}

// Ejemplo de uso
const frase = "¡Hola, Annette! ¿Cómo estás hoy?";
const totalVocales = contarVocales(frase);
console.log("Cantidad de vocales:", totalVocales);