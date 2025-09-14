function contarPersonasAptas(edades) {
  let contador = 0;
  for (let i = 0; i < edades.length; i++) {
    if (edades[i] > 12 && edades[i] < 60) {
      contador++;
    }
  }
  return contador;
}

// Ejemplo de uso
const listaEdades = [10, 15, 25, 60, 45, 12, 59, 61];
const resultado = contarPersonasAptas(listaEdades);
console.log("Cantidad de personas que pueden entrar al parque:", resultado);