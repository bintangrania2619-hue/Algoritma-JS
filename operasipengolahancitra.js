const prompt = require('prompt-sync')();

let nilai = Number(prompt('Masukkan nilai Pixel: '));

if (nilai < 0) {
    nilai = 0;
} else if (nilai > 255) {
    nilai = 255;
}

console.log('Nilai pixel setelah di clipping = ' + nilai);