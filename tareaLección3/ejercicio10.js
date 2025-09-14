const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'compras.json');

// Cargar compras existentes o iniciar arreglo vacío
let compras = fs.existsSync(filePath)
  ? JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  : [];

// Guardar compras en el archivo
function guardarCompras() {
  fs.writeFileSync(filePath, JSON.stringify(compras, null, 2));
}

// 1️⃣ Agregar una compra
function agregarCompra(nombre, precio) {
  const nuevaCompra = {
    id: Date.now(),
    nombre,
    precio
  };
  compras.push(nuevaCompra);
  guardarCompras();
  console.log(`✅ Compra agregada: ${nombre} - ₡${precio}`);
}

// 2️⃣ Listar todas las compras
function listarCompras() {
  console.log("🧾 Compras registradas:");
  compras.forEach(c => {
    console.log(`${c.id} - ${c.nombre}: ₡${c.precio}`);
  });
}

// 3️⃣ Eliminar una compra por ID
function eliminarCompra(id) {
  const originalLength = compras.length;
  compras = compras.filter(c => c.id !== id);
  if (compras.length < originalLength) {
    guardarCompras();
    console.log(`🗑 Compra con ID ${id} eliminada.`);
  } else {
    console.log(`⚠️ No se encontró ninguna compra con ID ${id}.`);
  }
}

