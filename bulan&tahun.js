const prompt = require('prompt-sync')();

let bulan = Number(prompt('Masukkan Bulan: '));
let tahun = Number(prompt('Masukkan Tahun: '));

if (bulan === 1 || bulan === 3 || bulan === 5 || bulan === 7 || bulan === 8 || bulan === 10 || bulan === 12) {
    console.log('Jumlah hari dalam bulan tersebut sebanyak 31 Hari.');
} else if (bulan === 4 || bulan === 6 || bulan === 9 || bulan === 11 ) {
    console.log('Jumlah hari dalam bulan tersebut sebanyak 30 Hari.')
} else if (bulan === 2) {
    if (tahun % 4 === 0) {
        console.log('Jumlah hari dalam bulan februari(kabisat) sebanyak 29 Hari.')
    } else (
        console.log('jumlah hari dalam bulan februari(bukan kabisat) sebanyak 28 Hari.')
    )
} else {
    console.log('Nomor bulan yang dimasukkan salah.')
}