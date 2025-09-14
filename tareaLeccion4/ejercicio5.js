if (fs.existsSync('perfil.json')) {
  fs.unlinkSync('perfil.json');
  console.log('🧹 Perfil eliminado');
} else {
  console.log('⚠️ No existe el archivo perfil.json');
}