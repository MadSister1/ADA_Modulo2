if (!fs.existsSync('perfil.json')) {
  const perfil = { nombre: 'Miguel', edad: 25, ciudadFavorita: 'Barcelona' };
  fs.writeFileSync('perfil.json', JSON.stringify(perfil, null, 2));
  console.log('📄 Perfil básico creado');
} else {
  console.log('✅ El perfil ya existe');
}