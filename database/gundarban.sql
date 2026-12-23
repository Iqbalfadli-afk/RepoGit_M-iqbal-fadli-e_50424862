-- Buat databasenya kalau belum ada
CREATE DATABASE IF NOT EXISTS gundarban CHARACTER SET utf8mb4;
-- Pakai database itu
USE gundarban;

-- Hapus tabel lama biar file ini bisa di-import ulang (spesifikasi dulu karena nempel ke produk)
DROP TABLE IF EXISTS spesifikasi, produk;

-- Tabel isi data utama tiap velg
CREATE TABLE produk (
  id VARCHAR(20) PRIMARY KEY,      -- kode unik, dipakai di alamat halaman
  nama VARCHAR(100) NOT NULL,      -- nama velg
  varian VARCHAR(50) NOT NULL,     -- pilihan warna
  brand VARCHAR(50) NOT NULL,      -- merek, dipakai buat tombol filter
  model VARCHAR(100) NOT NULL,     -- tipe velg
  harga INT UNSIGNED NOT NULL,     -- harga rupiah tanpa titik
  gambar VARCHAR(150) NOT NULL,    -- lokasi file foto
  ringkas1 VARCHAR(100) NOT NULL,  -- info singkat baris pertama
  ringkas2 VARCHAR(100) NOT NULL   -- info singkat baris kedua
);

-- Tabel rincian spesifikasi, satu velg punya banyak baris
CREATE TABLE spesifikasi (
  id INT AUTO_INCREMENT PRIMARY KEY,  -- nomor otomatis, sekaligus urutan tampil
  produk_id VARCHAR(20) NOT NULL,     -- punya velg yang mana
  label VARCHAR(50) NOT NULL,         -- judul, misalnya Warna
  nilai VARCHAR(100) NOT NULL,        -- isinya, misalnya White
  FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE  -- produk dihapus, speknya ikut hilang
);

-- Masukkan 4 velg
INSERT INTO produk VALUES
('enkei','ENKEI RPF1','WHITE','Enkei','RPF1 SP',18000000,'assets/img/enkei-rpf1.png','Lebar: 7 – 9.5 inci','Ring 18'),
('te37','Rays Volk Racing TE37','BLACK','Rays Volk Racing','TE37S 30th Anniversary',20000000,'assets/img/rays-te37.png','Lebar: 8.5 – 9.5 inci','Ring 18'),
('sa27r','Weds Sport SA27R','SILVER','Weds Sport','SA27R',19000000,'assets/img/weds-sa27r.png','Lebar: 8.5 inci (rata fender)','Ring 18'),
('bbslm','BBS LM','SILVER','BBS','LM',24000000,'assets/img/bbs-lm.png','Lebar: 8.5 (depan) / 9.5 (belakang)','Ring 18 · Staggered');

-- Masukkan spesifikasi tiap velg
INSERT INTO spesifikasi (produk_id, label, nilai) VALUES
('enkei','Brand','Enkei'),('enkei','Model','RPF1 SP'),('enkei','Warna','White'),('enkei','Lebar Velg','7 – 9.5 inci'),('enkei','Ukuran Ring','Ring 18'),
('te37','Brand','Rays Volk Racing'),('te37','Model','TE37S 30th Anniversary'),('te37','Warna','Black'),('te37','Lebar Velg','8.5 – 9.5 inci (rata)'),('te37','Ukuran Ring','Ring 18'),
('sa27r','Brand','Weds Sport'),('sa27r','Model','SA27R'),('sa27r','Warna','Polish Silver Bronze'),('sa27r','Lebar Velg','8.5 inci (fitment presisi rata fender)'),('sa27r','Ukuran Ring','Ring 18'),
('bbslm','Brand','BBS'),('bbslm','Model','LM'),('bbslm','Warna','Silver'),('bbslm','Lebar Velg','8.5 (depan) / 9.5 (belakang)'),('bbslm','Setup','Staggered'),('bbslm','Ukuran Ring','Ring 18');
