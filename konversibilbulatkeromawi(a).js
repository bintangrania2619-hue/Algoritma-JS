const prompt = require('prompt-sync')();

let angka = Number(prompt('Masukkan Angka: '));

let romawi;

if (angka === 1) {
    romawi = "I";
} else if (angka === 2) {
    romawi = "II";
} else if (angka === 3) {
    romawi = "III";
} else if (angka === 4) {
    romawi = "IV";
} else if (angka === 5) {
    romawi = "V";
} else if (angka === 6) {
    romawi = "VI";
} else if (angka === 7) {
    romawi = "VII";
} else if (angka === 8) {
    romawi = "VIII";
} else if (angka === 9) {
    romawi = "IX";
} else if (angka === 10) {
    romawi = "X";
} else {
    romawi = 'Angka tidak tersedia.';
}

console.log('= ' + romawi);