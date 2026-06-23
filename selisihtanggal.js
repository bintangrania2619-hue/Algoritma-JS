const prompt = require('prompt-sync')();

let tgl1 = Number(prompt('Masukkan Tanggal pertama: '));
let bln1 = Number(prompt('Masukkan Bulan pertama: '));
let thn1 = Number(prompt('Masukkan Tahun pertama: '));

console.log('\n')

let tgl2 = Number(prompt('Masukkan Tanggal kedua: '));
let bln2 = Number(prompt('Masukkan Bulan kedua: '));
let thn2 = Number(prompt('Masukkan Tahun kedua: '));

let totalhari1 = (thn1 * 365) + (bln1 * 30) + tgl1;
let totalhari2 = (thn2 * 365) + (bln2 * 30) + tgl2;

let selisih = Math.abs(totalhari2 - totalhari1);

let tahun = Math.floor(selisih / 365);

let sisa = selisih % 365;

let bulan = Math.floor(sisa / 30);

let hari = sisa % 30;

console.log('Selisih kedua tanggal');
console.log('---------------');
console.log(tahun + ' Tahun');
console.log(bulan + ' Bulan');
console.log(hari + ' Hari');