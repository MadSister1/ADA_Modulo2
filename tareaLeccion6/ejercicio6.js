const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.setPrompt('Escribe una palabra (o "salir" para terminar): ');
rl.prompt();

rl.on('line', (input) => {
  if (input.toLowerCase() === 'salir') {
    console.log('¡Hasta pronto!');
    rl.close();
  } else {
    console.log(`→ ${input.toUpperCase()}`);
    rl.prompt();
  }
});