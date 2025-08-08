// mirip sama looping yaa

const Data = [ 1000000001, 1000000002, 1000000003, 1000000004, 1000000005 ]
const Data2 = [ 10000000012, 10000000023, 10000000034, 10000000045, 10000000055 ]

const Hasil = ( Data ) => {
    let jumlah = 0;
    for (let i = 0; i < Data.length; i++) {
        jumlah = jumlah + Data[i];
    }
    console.log("Jumlah:", jumlah);
}
Hasil(Data);
Hasil(Data2);