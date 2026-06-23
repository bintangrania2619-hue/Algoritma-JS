const prompt = require('prompt-sync')();

let angka = Number(prompt('Masukkan Angka: '));

if (angka % 2 === 0) {
    console.log('Angka tersebut termasuk angka genap');
} else {
    console.log('angka tersebut termasuk angka ganjil')
}