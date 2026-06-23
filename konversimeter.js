const prompt = require('prompt-sync')();

let meter = Number(prompt('Masukkan panjang (meter): '));

let inch = meter / 0.0254;
let kaki = meter / 0.3048;
let yard = meter / 0.9144;

console.log('Hasil konversi');
console.log('--------------');
console.log(inch.toFixed(1) + ' Inch');
console.log(kaki.toFixed(1) + ' Kaki');
console.log(yard.toFixed(2) + ' Yard');