// tambahin semua angka nya biar hasilnya 31

const Arr = [ 1, 2, 3, 4, 10, 11 ]

const Hasil = (Arr) => {
     let total = 0;
    for (let i = 0; i < Arr.length; i++) {
        total = total + Arr[i];
    }
    console.log("Total:", total);
}
Hasil(Arr);