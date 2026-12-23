// Tunggu data datang, baru jalan
muatProduk().then(function () {
  // Mode ketat biar salah ketik cepat ketahuan
  "use strict";

  // Baca id dari alamat, contoh ?id=te37
  const id = new URLSearchParams(location.search).get("id");
  // Cari velg dengan id itu
  const produk = PRODUCTS.find((p) => p.id === id);
  // Area isi utama
  const main = document.querySelector("main");

  // Kalau id-nya tidak ada
  if (!produk) {
    // Ganti judul tab
    document.title = "Produk tidak ditemukan — VelocityWheels";
    // Ganti isi halaman dengan pesan dan tombol kembali
    main.innerHTML = `
      <div class="detail-wrapper">
        <div class="detail-info">
          <h1>Produk tidak ditemukan</h1>
          <p class="detail-price">Halaman ini tidak tersedia.</p>
          <a href="index.html" class="btn-back">&#8592; Kembali ke Beranda</a>
        </div>
      </div>`;
    // Berhenti di sini
    return;
  }

  // Gabung nama dan warna
  const judul = `${produk.nama} — ${produk.varian}`;

  // Judul tab sesuai produk
  document.title = `${judul} — VelocityWheels`;

  // Ambil elemen foto
  const gambar = document.getElementById("detailImage");
  // Pasang fotonya
  gambar.src = produk.gambar;
  // Teks pengganti kalau foto gagal
  gambar.alt = judul;

  // Tulis nama
  document.getElementById("detailTitle").textContent = judul;
  // Tulis harga
  document.getElementById("detailPrice").textContent = formatRupiah(produk.harga);

  // Susun tabel spesifikasi
  document.getElementById("specTable").innerHTML = produk.specs
    // Satu data jadi satu baris
    .map(([label, nilai]) => `<tr><td>${label}</td><td>${nilai}</td></tr>`)
    // Sambung semua baris
    .join("");
// Kalau gagal, tampilkan peringatan
}).catch(tampilkanError);
