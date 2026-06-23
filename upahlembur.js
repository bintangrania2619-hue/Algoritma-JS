const prompt = require('prompt-sync')();

let jamkerja = Number(prompt('Masukkan total jam kerja: '));

let upah;

if (jamkerja <= 48) {
    upah = jamkerja * 20000;
} else {
    let lembur = jamkerja - 48;
    upah = (48 * 20000) + (lembur * 3000);
    
} console.log('Upah anda minggu ini = Rp.' + upah.toLocaleString("id-ID"))