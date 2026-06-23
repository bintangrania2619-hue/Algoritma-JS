const prompt = require('prompt-sync')();

let nilai = parseInt(prompt('Masukkan Nilai Anda: '));

if (nilai >= 80) {
    console.log('INCREDIBLE!! ANDA MENDAPAT NILAI SEMPURNA, A.');
} else if (nilai >= 70) {
    console.log('Anda mendapat nilai B.')
} else if (nilai >= 55) {
    console.log('Anda mendapat nilai C.')
} else if (nilai >= 40) {
    console.log('Anda mendapat nilai D.')
} else {
    console.log('Nilai anda E.')
}