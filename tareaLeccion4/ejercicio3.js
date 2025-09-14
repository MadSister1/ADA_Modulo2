const perfil = JSON.parse(fs.readFileSync('perfil.json'));
perfil.hobby = 'Aprender ciberseguridad';
fs.writeFileSync('perfil.json', JSON.stringify(perfil, null, 2));
console.log('🎯 Hobby agregado al perfil');