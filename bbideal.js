const prompt = require('prompt-sync')();

let tb = Number(prompt('Masukkan tinggi badan anda (cm): '));

let hasil = tb - 100;

let bbideal = hasil - (hasil * 0.1);

console.log('Berat badan yang ideal untuk anda adalah ' + bbideal + ' Kg.');