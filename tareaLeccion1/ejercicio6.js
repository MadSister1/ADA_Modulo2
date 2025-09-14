function calcularPromedio(numeros) {
  let suma = 0;

  for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }

  let promedio = suma / numeros.length;
  return promedio;
}

// Ejemplo de uso
const lista = [10, 20, 30, 40, 50];
const resultado = calcularPromedio(lista);
console.log("Promedio:", resultado); // Resultado: 30