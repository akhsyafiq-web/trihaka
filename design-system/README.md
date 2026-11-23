# Trihaka

Sistem desain untuk trihaka.id: putih, tenang, dan lega. Struktur halamannya mengikuti attio.com dan cap.so. Warna dasarnya netral dingin, tombol utamanya ungu logo Trihaka (#A71281) yang berkilap, dan di luar tombol itu ungu hanya muncul sebagai tanda kecil.

## Rasa

Halaman terasa seperti produk yang tertata, bukan brosur. Hampir semuanya putih atau `canvas`, dengan garis tipis untuk menata konten, bukan kartu dan bayangan. Visual utamanya tangkapan layar produk asli di dalam panel kanvas yang lembut. Gerak secukupnya: hover yang halus, tab yang berganti, tanpa animasi yang berulang terus.

## Warna

Hampir semua permukaan memakai netral. Ungu adalah tanda tangan, bukan latar.

| Peran | Token |
| --- | --- |
| Permukaan | `page`, `canvas`, `canvas-deep`, `raised` |
| Teks | `ink`, `ink-secondary`, `ink-muted`, dan `ink-quiet` untuk lanjutan judul dua nada (hanya 24px ke atas) |
| Garis | `line-subtle`, `line`, dan `line-control` untuk kolom formulir |
| Aksi | Tombol utama memakai `brand` (berkilap) dan `on-primary`. Token `primary` (gelap) tetap ada untuk permukaan gelap seperti simpul ProductHub |
| Tanda merek | `brand`, `brand-soft`, `brand-line` |

Ungu boleh muncul di tujuh tempat: tombol utama ("Hubungi Kami"), Tag, ikon di FeatureList dan IconTile, garis Stat, tombol `soft` ("Jadwalkan Demo"), logo-icon di Navbar dan Footer, dan cincin fokus. Di luar itu, ungu tidak dipakai. Dalam satu layar, ungu solid hanya di tombol utama: tombol di Navbar dan satu tombol utama di konten.

Tombol utama (keputusan pemilik, 23 November 2026) memakai teknik tombol wonder.design dengan warna Trihaka: dasar `brand` tanpa campuran (sudah pekat), gradien vertikal 8% lebih gelap, kilap putih di separuh atas, garis dalam putih di tepi atas. Hover `brightness(1.06)`, tekan `brightness(0.96)` dan turun 0,5px, transisi 150 ms. Kode ada di `components/bundle.css`.

Warna sub brand (`willa`, `navapos`, `iptv`, `hris`) hanya untuk logo dan ilustrasi produk, tidak untuk komponen situs.

## Tipografi

Satu keluarga: **Geist**, dengan **Geist Mono** untuk tanggal, angka teknis, dan segmen pengguna di ProductGrid. Judul berukuran besar dengan berat sedang (450 sampai 500) dan tracking rapat. Teks isi berat 400. Hierarki dibangun dari ukuran dan nada warna, bukan dari ketebalan huruf.

Judul section ditulis dua nada: kalimat pertama adalah pesan, lanjutannya penjelas berwarna `ink-quiet`. Contoh: **"Satu ekosistem."** diikuti "Reservasi, kasir, hiburan kamar, hingga absensi saling terhubung."

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&display=swap">
```

## Tata letak

- **Bingkai halaman.** Konten berada di kolom maksimal 1200px yang diapit dua rel vertikal `line`, dengan setiap section dipisah garis horizontal, seperti Attio. Rel ini menata konten, bukan hiasan.
- **Kanvas.** Hero dan Showcase berada di panel `canvas-deep` beradius 24px, seperti Cap.
- **Irama.** Padding section 96px di desktop dan 64px di seluler. Tag paling banyak di satu dari tiga section.
- **Radius.** Tombol 10px, kolom formulir 8px, kartu 16px, panel 24px, Segmented penuh.

## Susunan halaman

| Bagian halaman | Komponen |
| --- | --- |
| Navigasi | Navbar |
| Hero | Headline `display`, lalu Showcase |
| Ekosistem produk | Headline, lalu ProductGrid |
| Fitur produk | Headline, lalu FeatureList |
| Empat kata | IconTile, dengan judul dan satu kalimat per kata |
| Bukti | Stat, lalu Quote |
| Ajakan di tengah | CTABand |
| Pertanyaan | FAQ |
| Penutup | Headline rata tengah dengan satu tombol |
| Kaki | Footer |

Setiap jenis susunan dipakai sekali per halaman. CTA utama selalu berlabel "Hubungi Kami".

## Ikon

Lucide dengan garis 1.5px, grid 24px, satu tinta. Grup **Icons** berisi 56 ikon yang sudah dipetakan ke produk, modul, layanan, dan empat kata. Ukurannya 16px di tombol dan 20px di tempat lain. Tombol WhatsApp memakai logo resmi WhatsApp.

## Konten

Mengikuti Tone of Voice Brand Foundation: bahasa Indonesia baku yang hangat, "kami" dan "Anda", tanpa superlatif, tanpa tanda seru, tanpa em dash. Judul maksimal delapan kata, subjudul maksimal 20 kata. Angka, logo klien, testimoni, dan tangkapan layar hanya dipakai bila asli. Selama belum ada, pakai placeholder bernama yang tercatat di `docs/TODO-konten.md`.

## Logo

Logo-icon resmi Trihaka ada di `assets/trihaka-icon.svg` (rasio 38:49, isi putih, diterima 23 November 2026). Di situs, logo dirender oleh `LogoMark` dengan warna `brand` di Navbar dan Footer, dipakai sebagai favicon, dan menjadi bentuk pertama kanvas partikel di Beranda. Wordmark resmi belum ada, jadi nama "trihaka" ditulis dengan Geist di sebelah logo.

## Komponen

Button, Tag, Headline, FeatureList, Segmented, Showcase, ProductGrid, Stat, Quote, FAQ, CTABand, TextField, Navbar, Footer, Icon, dan IconTile tersedia di `window.Trihaka` dan membutuhkan React 18. Kelas CSS berawalan `th-`. Setiap komponen punya panduan di `components/<Nama>/README.md`.

Belum ada: mega-menu, kartu studi kasus, dan strip logo klien.
