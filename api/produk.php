<?php
// Ambil sambungan database
require __DIR__ . "/../config/koneksi.php";

// Tempat menampung data, kuncinya id produk
$produk = [];
// Ambil semua velg, urut sesuai urutan dimasukkan
foreach ($koneksi->query("SELECT * FROM produk ORDER BY FIELD(id,'enkei','te37','sa27r','bbslm')") as $p) {
    $p["harga"] = (int) $p["harga"];                  // jadikan angka biar bisa diurutkan
    $p["ringkas"] = [$p["ringkas1"], $p["ringkas2"]]; // gabung dua info singkat
    $p["specs"] = [];                                 // diisi di bawah
    $produk[$p["id"]] = $p;                           // simpan
}
// Ambil semua spesifikasi lalu taruh ke velg pemiliknya
foreach ($koneksi->query("SELECT * FROM spesifikasi ORDER BY id") as $s) {
    $produk[$s["produk_id"]]["specs"][] = [$s["label"], $s["nilai"]];
}

// Beri tahu browser bahwa yang dikirim itu JSON
header("Content-Type: application/json; charset=utf-8");
// Kirim datanya sebagai daftar
echo json_encode(array_values($produk));
