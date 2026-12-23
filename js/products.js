// Tempat menampung daftar velg
let PRODUCTS = [];

// Ambil data dari database lewat PHP
async function muatProduk() {
  // Minta datanya, tunggu sampai datang
  const jawaban = await fetch("api/produk.php");
  // Kalau gagal, lempar error
  if (!jawaban.ok) throw new Error("Gagal mengambil data");
  // Ubah JSON jadi data JavaScript
  PRODUCTS = await jawaban.json();
}

// Pesan yang tampil kalau ada yang gagal
function tampilkanError() {
  // Ganti isi halaman
  document.querySelector("main").innerHTML =
    // Dengan kotak peringatan
    '<div class="empty-state"><h2>Data gagal dimuat</h2><p>Pastikan Apache dan MySQL di XAMPP sudah jalan.</p></div>';
}

// Pengubah angka jadi format rupiah
const formatRupiah = (() => {
  // Disiapkan sekali saja, pakai aturan Indonesia
  const formatter = new Intl.NumberFormat("id-ID", {
    // Bentuknya uang
    style: "currency",
    // Mata uang rupiah
    currency: "IDR",
    // Tanpa angka di belakang koma
    maximumFractionDigits: 0,
  });
  // Hasilnya fungsi yang tinggal dipanggil
  return (angka) => formatter.format(angka);
})();
