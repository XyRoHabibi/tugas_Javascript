const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Masukkan nomor: ', (number) => {
  const num = parseInt(number);

  if (num % 2 === 0) {
    console.log(`${num} adalah nomor genap.`);
  } else {
    console.log(`${num} adalah nomor ganjil.`);
  }

  rl.close();
});
