// Reno dan Yudha bermain basket. Pertandingan terdiri dari 3 babak, dan di setiap babak mereka mencetak poin masing-masing

// peraturan:
// Jika poin Reno di suatu babak lebih besar dari Yudha, Reno mendapat 1 poin kemenangan
// Jika poin Yudha di suatu babak lebih besar dari Reno, Yudha mendapat 1 poin kemenangan
// Jika poin mereka sama di suatu babak, tidak ada yang mendapat poin kemenangan.

const Reno = [ 10, 15, 45]
const Yudha = [ 4, 15, 42]

const HasilPertandingan = ( Reno, Yudha ) => {
    let poinReno = 0;
    let poinYudha = 0;

    for (let i = 0; i < 3; i++) {
        if (Reno[i] > Yudha[i]) {
            poinReno = poinReno + 1;
        } else if (Yudha[i] > Reno[i]) {
            poinYudha = poinYudha + 1;
        } // jika sama, tidak menambah poin
    }

    console.log("Poin Reno:", poinReno);
    console.log("Poin Yudha:", poinYudha);

};

 HasilPertandingan(Reno, Yudha);

