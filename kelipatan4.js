const prompt = require('prompt-sync')();

let angka = Number(prompt('Masukkan bilangan: '));

if (angka % 4 === 0) {
    console.log('Bilangan tersebut merupakan kelipatan 4.')
} else {
    console.log('Bilangan tersebut tidak termasuk kelipatan 4.')
}