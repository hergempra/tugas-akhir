const form = document.getElementById("form_usia");
const input = document.getElementById("tahun_lahir");
const hasil = document.getElementById("hasil");

input.max = new Date().getFullYear();

form.addEventListener("submit", (event) => {
    event.preventDefault(); // tidak ada data yang dikirim ke server

    const tahunSekarang = new Date().getFullYear();
    const teks = input.value.trim();
    const tahunLahir = Number(teks);
    let pesan;
    let salah = true;

    if (teks === "" || !Number.isInteger(tahunLahir)) {
        pesan = "Tahun lahir harus berupa angka bulat.";
    } else if (tahunLahir < 1900 || tahunLahir > tahunSekarang) {
        pesan = `Masukkan tahun antara 1900 dan ${tahunSekarang}.`;
    } else {
        pesan = `Usia Anda saat ini adalah ${tahunSekarang - tahunLahir} tahun`;
        salah = false;
    }

    hasil.textContent = pesan;
    hasil.classList.toggle("salah", salah);
    hasil.hidden = false;
});
