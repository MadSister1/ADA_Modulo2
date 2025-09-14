// respaldoMetas.js
const fs = require('fs');

fs.copyFile('metas.json', 'respaldo_metas.json', (err) => {
  if (err) throw err;
  console.log("Respaldo creado como respaldo_metas.json.");
});