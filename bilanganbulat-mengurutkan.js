const prompt = require('prompt-sync')();

let a = Number(prompt('Masukkan angka pertama: '));
let b = Number(prompt('Masukkan angka kedua: '));
let c = Number(prompt('Masukkan angka ketiga: '));

let temp;

if (a > b) {
    temp = a;
    a = b;
    b = temp;
}

if (a > c) {
    temp = a;
    a = c;
    c = temp;
}

if (b > c) {
    temp = b;
    b = c;
    c = temp;
}

console.log(a, b, c);