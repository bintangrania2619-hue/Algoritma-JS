const prompt = require('prompt-sync')();

let x = Number(prompt('Masukkan nilai X: '));
let y = Number(prompt('Masukkan nilai Y: '));

if (x > 0 && y > 0) {
    console.log('Titik berada di kuadran I');
} else if (x < 0 && y > 0) {
    console.log('Titik berada di kuadran II');
} else if (x < 0 && y < 0) {
    console.log('Titik berada di kuadran III');
} else if (x > 0 && y < 0) {
    console.log('Titik berada di kuadran IV');
} else {
    console.log('Titik tidak berada di kuadran ');
}
