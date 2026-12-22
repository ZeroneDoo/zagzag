# LP-01 · 22 Desember 2026

Rute statis `/` mencakup token warna, Manrope lokal, navigasi responsif, 20 pratinjau fitur, hero dan dasbor SVG. Dialog demo mendukung pemilihan rumah sakit dan pencarian pasien fiktif. Dialog masuk tidak menerima kredensial. Potret staf sintetis.

GSAP mengatur kemunculan elemen, penghitung, garis grafik dan pembesaran saat menggulir. Mode pengurangan gerak meniadakan animasi.

TypeScript, ESLint dan build produksi lulus. Playwright dengan Edge menguji 1920×1080, 1440×900, 1366×768, 1280×800, 1024×768, 768×1024, 390×844 dan 360×800 tanpa luapan halaman atau galat konsol. Interaksi utama diuji pada 1440 dan 360 piksel.

Tersisa untuk fase berikutnya adalah perbandingan visual dengan berkas asli Daytake dan Medcare saat tersedia, serta bagian setelah hero. Tidak ada layanan autentikasi atau modul operasional.

## LP-01.1 · Zagzag

BrandLogo mendukung logo standar, putih, ikon dan tinggi responsif. Navigasi, dasbor, dialog, palet, judul dan favicon memakai Zagzag. SIMRS tetap menjadi kategori produk.

TypeScript dan ESLint lulus. Edge pada 1440 dan 390 px mengonfirmasi proporsi logo, favicon, efek sorot, pembesaran saat menggulir dan mode pengurangan gerak. Logo menu seluler telah diperbaiki dan diukur ulang pada 97 × 32 px.

## LP-01.2 · Penyempurnaan pratinjau

Empat visual statistik, grafik kunjungan interaktif, jadwal dokter, tabel empat pasien fiktif dan pulsa ECG diperbarui. Demo mendukung layar penuh dalam jendela, pratinjau fitur dan pemulihan fokus.

TypeScript dan ESLint lulus. Edge 1440×900, 1366×768 dan 390×844 lulus uji tooltip, latar dialog, penguncian gulir, layar penuh, pilihan rumah sakit, pencarian, navigasi fitur, Escape, pemulihan fokus dan pengurangan gerak.

## LP-02 · Fitur dan alur pelayanan

Enam kartu interaktif di /#fitur memakai dialog bersama. Tujuh tahap di /#alur-pelayanan mengikuti Rina Pratiwi (KJ-00128) dengan pratinjau tetap di desktop dan linimasa ringkas di tablet serta ponsel. Tautan Fitur terpisah dari tombol menu 20 modul.

TypeScript, ESLint dan build produksi lulus. Edge pada 1440, 1366, 768 dan 390 px menguji navigasi, pratinjau, alur maju dan mundur, pemilihan langsung, pengurangan gerak serta regresi demo. Tidak ada dependensi baru.

## LP-03 · Tim rumah sakit dan Digital Trust

Galeri tujuh peran di /#tim-rumah-sakit menggunakan potret sintetis lokal, pilihan awal Dokter dan pratinjau peran. /#digital-trust menampilkan dokumen fiktif Rina, tanda tangan ilustratif, pola QR demonstrasi dan riwayat persetujuan. Simulasi GSAP berdurasi 6,12 detik dapat diputar ulang.

TypeScript dan ESLint lulus. Edge pada 1440, 1366, 768 dan 390 px menguji navigasi, galeri, status dokumen, pemutaran ulang, pengurangan gerak dan regresi demo, fitur serta alur pasien. Geser sentuh diuji lewat emulasi tablet dan ponsel.

## LP-03.1 · Multi Rumah Sakit dan Analitik

Tiga rumah sakit dari demo berbagi pilihan antara /#multi-rumah-sakit dan /#analitik. Laporan memiliki empat periode hingga 12 Oktober 2026. Kunjungan hari ini mengikuti titik terakhir grafik dasbor, terpisah dari janji temu. Nama modul di menu membuka bagian terkait dan ikon mata membuka pratinjau.

TypeScript dan ESLint lulus. Edge pada 1440, 1366, 768 dan 390 px memeriksa 12 kombinasi data, total grafik, persentase poli, filter, navigasi, pengurangan gerak dan regresi LP-01–03. Pergantian cepat mempertahankan posisi gulir dan nilai akhir.

## LP-04 · FAQ, ajakan demo dan footer

Sembilan pertanyaan di /#faq, ajakan demo dengan ECG di /#mulai-demo, dan footer terhubung ke bagian halaman serta dialog yang ada. Produk tetap membuka demo. Tentang Produk menuju /#produk.

TypeScript, ESLint dan build produksi lulus. Edge pada 1440×900, 1366×768, 768×1024 dan 390×844 menguji navigasi, keyboard, pergantian FAQ cepat, demo layar penuh, fokus, footer, kembali ke atas, pengurangan gerak dan regresi LP-01 hingga LP-03.1. Tidak ada kesalahan konsol. Akordeon juga diuji saat ukuran layar berubah.

## LP-04.1 · Penyempurnaan teks dan antarmuka

Sepuluh deskripsi utama dan teks pendukung diringkas. Hanya grafik Laporan dan Analitik di kartu fitur yang tidak menampilkan garis tren. ScrollToTop menggantikan tautan footer dan muncul setelah 300 piksel.

TypeScript dan ESLint lulus. Edge pada 1440, 768, 390 dan 375 px menguji keterbacaan, animasi batang, grafik dialog, ambang dan posisi tombol, pemulihan posisi gulir, keyboard, dialog, menu seluler serta pengurangan gerak. Tidak ditemukan teks terpotong atau luapan horizontal.
