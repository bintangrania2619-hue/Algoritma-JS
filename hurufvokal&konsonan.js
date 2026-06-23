const prompt = require('prompt-sync')();

let huruf = prompt('Masukkan Huruf: ').toUpperCase();

if (huruf === "A" || huruf === "I" || huruf === "U" || huruf === "E" || huruf === "O") {
    console.log('Huruf tersebut termasuk huruf konsonan.');
} else {
    console.log('Huruf tersebut bukan huruf konsonan.');
}