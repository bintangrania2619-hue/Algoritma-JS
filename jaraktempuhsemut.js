const prompt = require('prompt-sync')();

let x = Number(prompt('Masukkan jumlah jarak (cm): '));

let km = Math.floor(x / 100000);
let sisa = x % 100000;

let m = Math.floor(sisa / 100);

let cm = sisa % 100;

console.log('Jarak tempuh semut');
console.log('------------------');
console.log(km + ' Kilometer');
console.log(m + ' Meter');
console.log(cm + ' Centimeter');