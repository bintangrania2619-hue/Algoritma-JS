const prompt = require('prompt-sync')();

let jumlahdetik = Number(prompt('Masukkan jumlah detik: '));

let hari = Math.floor(jumlahdetik / 86400);

let sisa = jumlahdetik % 86000;

let jam = Math.floor(sisa / 3600);

sisa = sisa % 3600;

let menit = Math.floor(sisa / 60);

let detik = sisa % 60;

console.log('Hasil Konversi= ');
console.log('---------------');
console.log( hari + ' Hari');
console.log( jam + ' Jam');
console.log(menit + ' Menit');
console.log(detik + ' Detik');