const prompt = require('prompt-sync')();

let x = Number(prompt('Masukkan Nilai X: '));
let y = Number(prompt('Masukkan Nilai Y: '));
let z = Number(prompt('Masukkan Nilai Z: '));

console.log('Nilai sebelum ditukar');
console.log('---------------------');
console.log('X = ' + x);
console.log('Y = ' + y);
console.log('Z = ' + z);

console.log('\n');

let temp = x;

x = y;

y = z;

z = temp;

console.log('Nilai setelah ditukar');
console.log('---------------------');
console.log('X = ' + x);
console.log('Y = ' + y);
console.log('Z = ' + z);
