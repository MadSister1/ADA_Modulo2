const metas = ['Aprender Node.js', 'Viajar a Japón'];
fs.writeFileSync('metas.json', JSON.stringify(metas, null, 2));
console.log('📌 Metas guardadas');