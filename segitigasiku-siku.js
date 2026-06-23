const prompt = require('prompt-sync')();

let a = Number(prompt('Masukkan sisi a: '));
let b = Number(prompt('Masukkan sisi b: '));
let c = Number(prompt('Masukkan sisi c: '));

let hasil = (a * a) + (b * b);

if (hasil === c * c) {
    console.log('Segitiga Siku-Siku');
} else if (hasil > c * c) {
    console.log('Segitiga Lancip');
} else {
    console.log('Segitiga tumpul');
}