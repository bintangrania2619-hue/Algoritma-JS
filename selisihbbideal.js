const prompt = require('prompt-sync')();

let tb = Number(prompt('Masukkan tinggi badan anda (cm): '));
let bb = Number(prompt('Masukkan berat badan anda: '));

let bbideal = (tb - 100) * 0.9;

batasrendah = bbideal - 2;
batastinggi = bbideal + 2;

if (bb >= batasrendah && bb <= batastinggi) {
    console.log('Berat badan kamu ideal.');
} else {
    console.log('Berat badan kamu kurang ideal.');
}