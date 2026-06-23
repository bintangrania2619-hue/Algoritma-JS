const prompt = require('prompt-sync')();

let harga = prompt('Masukkan total harga belanja: ');

let sisa = harga % 25;

let hargaAkhir = harga - sisa;

console.log('Total harga yang telah dibulatkan adalah = Rp ' + hargaAkhir);