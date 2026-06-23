const prompt = require('prompt-sync')();

let total = Number(prompt('Masukkan nominal total belanja: '));

let diskon;

if (total > 100000) {
    diskon = total * 10 / 100;
} else {
    diskon = 0;
}

let bayar = total - diskon;

console.log('Diskon yang didapat sebesar = ' + diskon);
console.log('Total harga yang harus dibayar = ' + bayar);