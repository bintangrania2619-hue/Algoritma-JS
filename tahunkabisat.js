const prompt = require('prompt-sync')();

let tahun = Number(prompt('Masukkan Tahun: '));

if (tahun % 4 == 0) {
    console.log('Tahun tersebut merupakan tahun Kabisat.')
} else {
    console.log('Tahun tersebut bukan  tahun Kabisat.')
}