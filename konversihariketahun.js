const prompt = require('prompt-sync')();

let jumlahHari = Number(prompt('Masukkan jumlah hari proyek: '));

let tahun = Math.floor(jumlahHari / 365);

let sisa = jumlahHari % 365;

let bulan = Math.floor(sisa / 30);

let hari = Math.floor(jumlahHari % 30);

console.log('Hasil Konversi');
console.log('---------------');
console.log( tahun + ' Tahun');
console.log( bulan + ' Bulan');
console.log(hari + ' Hari');