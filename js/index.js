// Tunggu data datang, baru jalan
muatProduk().then(function () {
  // Mode ketat biar salah ketik cepat ketahuan
  "use strict";

  // Tempat kartu produk
  const grid = document.getElementById("productGrid");
  // Kalau tidak ada, berhenti
  if (!grid) return;

  // Kolom cari
  const searchInput = document.getElementById("searchInput");
  // Kotak pembungkusnya
  const searchBox = searchInput.closest(".search-box");
  // Tombol silang
  const searchClear = document.getElementById("searchClear");
  // Tempat tombol merek
  const brandChips = document.getElementById("brandChips");
  // Pilihan urutan
  const sortSelect = document.getElementById("sortSelect");
  // Teks jumlah hasil
  const resultCount = document.getElementById("resultCount");
  // Pesan kalau kosong
  const emptyState = document.getElementById("emptyState");
  // Tombol reset
  const resetFilter = document.getElementById("resetFilter");

  // Catatan pilihan pengunjung saat ini
  const state = { brand: "Semua", query: "", sort: "default" };
  // Simpan kartu berdasarkan id
  const kartu = new Map();

  // Kumpulkan teks yang bisa dicari
  function teksPencarian(p) {
    // Nama, warna, merek, tipe, info singkat
    return [p.nama, p.varian, p.brand, p.model, ...p.ringkas]
      // Digabung jadi satu kalimat
      .join(" ")
      // Huruf kecil semua biar gampang dicocokkan
      .toLowerCase();
  }

  // Buat satu kartu untuk tiap velg
  PRODUCTS.forEach((p, index) => {
    // Kartunya berupa link
    const el = document.createElement("a");
    // Kasih gaya kartu
    el.className = "product-card";
    // Diklik ke halaman detail
    el.href = "detail.html?id=" + p.id;
    // Simpan id
    el.dataset.id = p.id;
    // Simpan merek
    el.dataset.brand = p.brand;
    // Simpan harga
    el.dataset.harga = String(p.harga);
    // Simpan teks pencarian
    el.dataset.cari = teksPencarian(p);
    // Kartu muncul bergantian
    el.style.animationDelay = index * 45 + "ms";

    // Isi kartu: foto, nama, info, harga
    el.innerHTML = `
      <div class="product-card-img">
        <img src="${p.gambar}" alt="${p.nama} ${p.varian}" width="160" height="160" loading="lazy">
      </div>
      <div class="product-card-body">
        <h3>${p.nama} — ${p.varian}</h3>
        ${p.ringkas.map((baris) => `<p class="spec">${baris}</p>`).join("")}
        <p class="price">${formatRupiah(p.harga)}</p>
      </div>`;

    // Pasang kartu ke halaman
    grid.appendChild(el);
    // Catat kartunya
    kartu.set(p.id, el);
  });

  // Daftar merek tanpa dobel, ditambah Semua
  const daftarBrand = ["Semua", ...new Set(PRODUCTS.map((p) => p.brand))];

  // Buat tombol tiap merek
  daftarBrand.forEach((brand) => {
    // Elemen tombol
    const chip = document.createElement("button");
    // Tombol biasa
    chip.type = "button";
    // Kasih gaya
    chip.className = "chip";
    // Tulisannya nama merek
    chip.textContent = brand;
    // Simpan nama merek
    chip.dataset.brand = brand;
    // Tandai yang sedang dipilih
    chip.setAttribute("aria-pressed", String(brand === state.brand));

    // Saat diklik
    chip.addEventListener("click", () => {
      // Ganti merek pilihan
      state.brand = brand;
      // Perbarui tanda di tombol
      sinkronChip();
      // Saring ulang
      terapkan();
    });

    // Pasang tombolnya
    brandChips.appendChild(chip);
  });

  // Samakan tanda tombol dengan pilihan
  function sinkronChip() {
    // Cek satu per satu
    brandChips.querySelectorAll(".chip").forEach((chip) => {
      // Yang cocok ditandai aktif
      chip.setAttribute("aria-pressed", String(chip.dataset.brand === state.brand));
    });
  }

  // Inti saring dan urutkan
  function terapkan() {
    // Rapikan kata kunci
    const q = state.query.trim().toLowerCase();
    // Penghitung hasil
    let jumlah = 0;

    // Periksa tiap velg
    PRODUCTS.forEach((p) => {
      // Ambil kartunya
      const el = kartu.get(p.id);
      // Mereknya cocok?
      const cocokBrand = state.brand === "Semua" || p.brand === state.brand;
      // Kata kuncinya cocok?
      const cocokCari = q === "" || el.dataset.cari.includes(q);
      // Harus cocok dua-duanya
      const cocok = cocokBrand && cocokCari;

      // Sembunyikan yang tidak cocok
      el.hidden = !cocok;
      // Hitung yang lolos
      if (cocok) jumlah += 1;
    });

    // Salin daftar lalu urutkan
    const urutan = [...PRODUCTS].sort((a, b) => {
      // Sesuai pilihan urutan
      switch (state.sort) {
        // Termurah dulu
        case "termurah":
          // Selisih harga menentukan posisi
          return a.harga - b.harga;
        // Termahal dulu
        case "termahal":
          // Dibalik
          return b.harga - a.harga;
        // Menurut abjad
        case "nama":
          // Bandingkan nama
          return `${a.nama} ${a.varian}`.localeCompare(`${b.nama} ${b.varian}`, "id");
        // Selain itu
        default:
          // Biarkan urutan asli
          return 0;
      }
    });
    // Pasang ulang kartu sesuai urutan
    urutan.forEach((p) => grid.appendChild(kartu.get(p.id)));

    // Sembunyikan area kartu kalau kosong
    grid.hidden = jumlah === 0;
    // Munculkan pesan kosong
    emptyState.hidden = jumlah > 0;
    // Tulis jumlah hasil
    resultCount.textContent = `Menampilkan ${jumlah} dari ${PRODUCTS.length} produk`;
  }

  // Setiap mengetik
  searchInput.addEventListener("input", () => {
    // Catat kata kunci
    state.query = searchInput.value;
    // Munculkan silang kalau ada isinya
    searchBox.classList.toggle("has-value", state.query.length > 0);
    // Saring ulang
    terapkan();
  });

  // Saat tombol keyboard ditekan di kolom cari
  searchInput.addEventListener("keydown", (e) => {
    // Kalau Esc dan ada isinya
    if (e.key === "Escape" && searchInput.value !== "") {
      // Kosongkan
      bersihkanPencarian();
    }
  });

  // Fungsi kosongkan pencarian
  function bersihkanPencarian() {
    // Hapus tulisan
    searchInput.value = "";
    // Hapus catatan
    state.query = "";
    // Sembunyikan silang
    searchBox.classList.remove("has-value");
    // Kursor balik ke kolom cari
    searchInput.focus();
    // Saring ulang
    terapkan();
  }

  // Tombol silang menjalankan fungsi itu
  searchClear.addEventListener("click", bersihkanPencarian);

  // Saat urutan diganti
  sortSelect.addEventListener("change", () => {
    // Catat pilihannya
    state.sort = sortSelect.value;
    // Terapkan
    terapkan();
  });

  // Saat reset diklik
  resetFilter.addEventListener("click", () => {
    // Merek balik ke Semua
    state.brand = "Semua";
    // Kata kunci dikosongkan
    state.query = "";
    // Urutan balik ke awal
    state.sort = "default";
    // Kosongkan kolom
    searchInput.value = "";
    // Sembunyikan silang
    searchBox.classList.remove("has-value");
    // Balikkan pilihan urutan
    sortSelect.value = "default";
    // Perbarui tombol
    sinkronChip();
    // Terapkan
    terapkan();
  });

  // Jalan pintas keyboard di seluruh halaman
  document.addEventListener("keydown", (e) => {
    // Cek elemen yang sedang aktif
    const tag = document.activeElement.tagName;
    // Apakah sedang mengetik
    const sedangMengetik = /^(INPUT|TEXTAREA|SELECT)$/.test(tag);

    // Tombol / saat tidak mengetik
    if (e.key === "/" && !sedangMengetik) {
      // Jangan sampai / ikut terketik
      e.preventDefault();
      // Langsung ke kolom cari
      searchInput.focus();
    }
  });

  // Jalankan sekali saat awal
  terapkan();
// Kalau gagal, tampilkan peringatan
}).catch(tampilkanError);
