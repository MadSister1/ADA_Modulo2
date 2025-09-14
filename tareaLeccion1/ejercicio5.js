function obtenerIniciales(nombreCompleto) {
  let partes = nombreCompleto.split(" ");
  let iniciales = "";

  for (let i = 0; i < partes.length; i++) {
    if (partes[i].length > 0) {
      iniciales += partes[i][0].toUpperCase();
    }
  }

  return iniciales;
}

// Ejemplo de uso
const nombre = "annette rodríguez solano";
const resultado = obtenerIniciales(nombre);
console.log("Iniciales:", resultado); // Resultado: ARS