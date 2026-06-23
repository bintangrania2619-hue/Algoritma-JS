const prompt = require('prompt-sync')();

let karakter = prompt('Masukkan karakter: ');

let kode = karakter.charCodeAt(0);

let angka;

if (kode >= 48 && kode <= 57) {
    angka = kode - 48;
} else {
    angka = -99;
}

console.log('Hasil konversi = ' + angka);