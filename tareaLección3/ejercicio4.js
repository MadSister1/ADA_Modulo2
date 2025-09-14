const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'inventario.json');
let productos = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath)) : [];

function guardarInventario() {
  fs.writeFileSync(filePath, JSON.stringify(productos, null, 2));
}

function agregarProducto(nombre, cantidad) {
  productos.push({ id: Date.now(), nombre, cantidad });
  guardarInventario();
}

function listarProductos() {
  console.log("📦 Inventario:");
  productos.forEach(p => console.log(`${p.id} - ${p.nombre}: ${p.cantidad}`));
}

function actualizarCantidad(id, nuevaCantidad) {
  const producto = productos.find(p => p.id === id);
  if (producto) {
    producto.cantidad = nuevaCantidad;
    guardarInventario();
  }
}

