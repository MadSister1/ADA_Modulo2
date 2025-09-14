function contarLetra(texto, letra) {
  let contador = 0;
  const textoNormalizado = texto.toLowerCase();
  const letraNormalizada = letra.toLowerCase();

  for (let i = 0; i < textoNormalizado.length; i++) {
    if (textoNormalizado[i] === letraNormalizada) {
      contador++;
    }
  }

  return contador;
}

// Ejemplo de uso
const frase = "Programar es poder";
const letraBuscada = "r";
const resultado = contarLetra(frase, letraBuscada);
console.log(`La letra "${letraBuscada}" aparece ${resultado} veces.`); // 3