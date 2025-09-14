const fs = require('fs');

const perfil = {
  nombre: 'Annette',
  edad: 25,
  ciudadFavorita: 'San José'
};

fs.writeFileSync('perfil.json', JSON.stringify(perfil, null, 2));
console.log('✅ Perfil creado');