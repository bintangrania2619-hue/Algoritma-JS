const prompt = require('prompt-sync')();

let nama = prompt('Masukkan nama anda: ');
let gol = prompt('Masukkan jenis Golongan anda (A/B/C/D): ').toUpperCase();
let jamkerja = Number(prompt('Masukkan total jam kerja: '));

let upah;

if (gol == "A") {
    upah = 4000;
} else if (gol == "B") {
    upah = 5000;
} else if (gol == "C") {
    upah = 6000;
} else if (gol == "D") {
    upah = 7500;
} else {
    console.log('Golongan tidak tersedia.');
}

let gaji;

if (jamkerja <= 48) {
    gaji = jamkerja * upah;
} else {
    let lembur = jamkerja - 48;
    gaji = (48 * upah) + (lembur * 3000);
}


console.log('===================================')
console.log('Nama ' + nama);
console.log('Golongan ' + gol);
console.log('Upah anda minggu ini = Rp ' + gaji.toLocaleString("id-ID"));