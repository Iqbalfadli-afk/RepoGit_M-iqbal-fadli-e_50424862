<?php
// Kalau ada masalah database, PHP langsung kasih tahu lewat error
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
// Sambung ke MySQL: alamat, user, password (bawaan XAMPP kosong), nama database
$koneksi = new mysqli("localhost", "root", "", "gundarban");
// Supaya simbol seperti – dan · tampil benar
$koneksi->set_charset("utf8mb4");
