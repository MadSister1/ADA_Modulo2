fs.readFile('perfil.json', 'utf-8', (err, data) => {
  if (err) throw err;
  const perfil = JSON.parse(data);
  console.log('👤 Tu perfil:', perfil);
});