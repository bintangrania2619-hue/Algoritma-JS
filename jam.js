const prompt = require('prompt-sync')();

let jam = Number(prompt('Masukkan Jam: '));
let menit = Number(prompt('Masukkan Menit: '));
let dtk = Number(prompt('Masukkan Detik: '));

dtk = dtk + 1;

if (dtk === 60) {
    dtk = 0;
    menit = menit + 1;
} 

if (menit === 60) {
    menit = 0;
    jam = jam + 1;
}

if (jam === 24) {
    jam = 0;    
}

console.log(
    `${jam} : ${menit} : ${dtk}`
);