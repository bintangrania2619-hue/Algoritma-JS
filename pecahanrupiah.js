const prompt = require('prompt-sync')();

let uang = Number(prompt('Masukkan nominal rupiah: '));

let seribu = Math.floor(uang / 1000);
uang = uang % 1000;

let gope = Math.floor(uang / 500);
uang = uang % 500;

let seratus = Math.floor(uang / 100);
uang = uang % 100;

let limapuluh = Math.floor(uang / 50);
uang = uang % 50;

let dualima = Math.floor(uang / 25);
uang = uang % 25;

console.log('Jumlah pecahan uang yang diperlukan');
console.log('--------------------------------------');
console.log('Uang pecahan 1000 ' + seribu + ' lembar');
console.log('Uang pecahan 500 ' + gope + ' lembar');
console.log('Uang pecahan 100 ' + seratus + ' lembar');
console.log('Uang pecahan 50 ' + limapuluh + ' lembar');
console.log('Uang pecahan 25 ' + seribu + ' lembar');