// filtrarCompletas.js
const fs = require('fs');

fs.readFile('metas.json', 'utf-8', (err, data) => {
  if (err) throw err;
  const metas = JSON.parse(data);

  // Asegúrate de que las metas sean objetos con estado
  const metasConEstado = metas.map(meta =>
    typeof meta === 'string' ? { nombre: meta, estado: "pendiente" } : meta
  );

  const completas = metasConEstado.filter(meta => meta.estado === "completa");
  console.log("Metas completas:", completas);
});