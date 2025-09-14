function platosEconomicos(menu) {
  let platosMenoresA20 = [];

  for (let plato in menu) {
    if (menu[plato] < 20) {
      platosMenoresA20.push(plato);
    }
  }

  return platosMenoresA20;
}

// Ejemplo de uso
const menuDelDia = {
  "Hamburguesa": 18,
  "Pizza": 22,
  "Ensalada": 15,
  "Sopa": 12,
  "Pasta": 25
};

const resultado = platosEconomicos(menuDelDia);
console.log("Platos por menos de $20:", resultado);