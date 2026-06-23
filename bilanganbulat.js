const prompt = require('prompt-sync')();

let angka = Number(prompt('Masukkan Angka: '));

if (angka > 0) {
    console.log('Angka tersebut positif.');
} else if (angka < 0) {
    console.log('Angka tersebut negatif.');
} else {
    console.log('Angka tersebut tidak memiliki nilai, (0).');
}