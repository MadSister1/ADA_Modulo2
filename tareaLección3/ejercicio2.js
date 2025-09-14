const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'series.json');
let series = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarSeries() {
  fs.writeFileSync(filePath, JSON.stringify(series, null, 2));
}

function registrarSerie(nombre, temporadas) {
  series.push({ nombre, temporadas });
  guardarSeries();
}

function listarSeries() {
  console.log("📺 Series registradas:");
  series.forEach(s => console.log(`${s.nombre} - ${s.temporadas} temporadas`));
}

function actualizarTemporadas(nombre, nuevasTemporadas) {
  const serie = series.find(s => s.nombre === nombre);
  if (serie) {
    serie.temporadas = nuevasTemporadas;
    guardarSeries();
  }
}

