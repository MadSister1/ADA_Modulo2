fs.readFile('metas.json', 'utf-8', (err, data) => {
  const metas = JSON.parse(data);
  if (!metas.includes('Viajar a Japón')) {
    metas.push('Viajar a Japón');
    fs.writeFileSync('metas.json', JSON.stringify(metas, null, 2));
    console.log('🗺️ Meta agregada');
  } else {
    console.log('✅ La meta ya existe');
  }
});