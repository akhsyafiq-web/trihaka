# TODO konten

Daftar placeholder di situs yang menunggu data atau konfirmasi tim Trihaka. Cari teks dalam kurung siku (misalnya `[LOGO KLIEN]`) atau komentar `PLACEHOLDER` di kode.

## Identitas dan kontak

| Item | Lokasi | Status |
| --- | --- | --- |
| Logo resmi Trihaka (SVG, versi ikon dan wordmark) | `src/components/layout/Navbar.astro`, `Footer.astro`, `public/favicon.svg` | Logo-icon sudah ada di `design-system/assets/trihaka-icon.svg` (23 Nov), dipakai di Navbar, Footer, favicon, dan kanvas partikel Beranda. Wordmark resmi belum ada, sementara memakai teks "trihaka" |
| Nomor WhatsApp bisnis | `src/data/site.ts` (`whatsappNumber`) | Kosong. Tombol WhatsApp membuka pemilih kontak |
| Email kontak | `src/data/site.ts` (`email`) | Kosong |
| Alamat kantor Yogyakarta | `src/data/site.ts` (`address`) | Placeholder |
| Gambar Open Graph final | `public/og/default.png` | Versi sementara dengan logo pengganti. Perlu dibuat ulang dengan logo-icon resmi |

## Beranda

| Section | Item | Lokasi | Status |
| --- | --- | --- | --- |
| 1. Hero | Tangkapan layar Willa PMS, Navapos, IPTV, HRIS (Showcase empat tampilan) | `src/content/products.json` (`shot`) | Slot `[TANGKAPAN LAYAR WILLA PMS]` dan seterusnya |
| 2. Strip logo | 6 sampai 12 logo klien beserta izin penggunaannya | `src/content/clients.json` | 6 slot `[LOGO KLIEN]` |
| 2. Strip logo | Kalimat "Dipakai oleh properti dan usaha di Yogyakarta dan Jambi." | `src/pages/index.astro` | Dari PRD, perlu dicek ulang |
| Mega-menu | Deskripsi, kemampuan, dan segmen tiap produk | `src/content/products.json` | Disusun dari PRD dan pemetaan ikon. Perlu dikonfirmasi tim produk. ProductGrid dihapus dari Beranda pada 22 Nov |
| 4. Fitur per produk | Kalimat bab dan dua modul per produk (ProductTour) | `src/pages/index.astro` (`tour`) | Dari PRODUCTTOUR-SPEC. Perlu dikonfirmasi tim produk. Gambar lihat "Ditambahkan selama build" |
| 5. Solusi | Kombinasi produk per industri | `src/pages/index.astro` (`solutions`) | Perlu dikonfirmasi. Belum ditautkan karena halaman Solusi masuk Fase 2 |
| 5. Layanan | Band gelap "Sistem khusus" dengan satu CTA ke /layanan | `src/components/blocks/BuildBand.astro` | Daftar lima layanan dihapus dari Beranda pada 23 Nov |
| (dihapus) | Empat kata | Pindah sepenuhnya ke Tentang Kami pada 22 Nov | |
| 8. Angka | Jumlah properti Willa, outlet Navapos, proyek kustom | `src/content/stats.json` | `[ANGKA]`. Hanya "2020" yang sudah pasti |
| 8. Studi kasus | Nama klien, metrik, judul, ringkasan, kutipan, nama dan jabatan | `src/content/cases.json` | Seluruhnya placeholder |
| 9. FAQ | Jawaban keamanan data dan status PSE | `src/content/faq.json` (`keamanan`) | Placeholder |
| 9. FAQ | Kanal dan jam dukungan | `src/content/faq.json` (`dukungan`) | Placeholder |
| 9. FAQ | Jawaban "memakai produk secara bertahap" | `src/content/faq.json` (`bertahap`) | Perlu dikonfirmasi |

## Halaman produk

Isi halaman ada di `src/data/produk.ts`. FAQ per produk ada di `src/content/faq.json` (kolom `page`).

| Halaman | Item | Status |
| --- | --- | --- |
| Semua | Tangkapan layar produk | Tidak dipakai di halaman produk sejak 22 Nov. Pratinjau UI hanya di Beranda (hero dan ProductTour) |
| HRIS, IPTV | Tiga langkah penerapan (`steps` di `src/data/produk.ts`) | Tidak ditampilkan sejak 22 Nov. Proses kerja dijelaskan di halaman Layanan |
| HRIS, IPTV | Modul, masalah yang diselesaikan, dan segmen pengguna | Disusun dari PRD dan pemetaan ikon. Perlu dikonfirmasi tim produk |
| HRIS, IPTV | Pasangan masalah dan modul di tabel "Sekarang / Dengan produk" (`fix` di `src/data/produk.ts`) | Disusun dari isi halaman. Perlu dikonfirmasi tim produk |
| HRIS | Alur integrasi dengan Willa dan Navapos | Placeholder |
| HRIS | Blok keamanan: hak akses, praktik keamanan data, status PSE dan UU PDP | Placeholder |
| HRIS | Testimoni pengguna beserta izin | Placeholder |
| HRIS | FAQ: durasi penyiapan, keamanan data karyawan | Placeholder |
| IPTV | Detail panel pengelolaan konten | Placeholder |
| IPTV | Alur integrasi dengan Willa | Placeholder |
| IPTV | Testimoni pengguna beserta izin | Placeholder |
| IPTV | FAQ: kebutuhan perangkat, cara memperbarui konten | Placeholder |
| Willa, Navapos | Tiga manfaat utama | Perlu dikonfirmasi |
| Willa, Navapos | Alamat situs produk (willahotels.com, navapos.com) | Dari PRD. Tautan memakai parameter UTM |

## Layanan (`src/pages/layanan.astro`)

| Item | Status |
| --- | --- |
| Deskripsi lima layanan dan contoh pekerjaan di tiap kartu | Disusun dari PRD. Perlu dikonfirmasi, terutama "Situs multi-bahasa" dan "Notifikasi berbasis kondisi" |
| Foto atau contoh proyek per layanan di ServiceIndex (`[FOTO ATAU CONTOH PROYEK WEBSITE]`, `CMS`, `ADMIN TOOL`, `IOT`, `UI/UX`), rasio 1:1 di desktop dan 4:3 di seluler | Placeholder (ditambahkan 23 Nov). Hanya pakai proyek yang boleh ditampilkan klien |
| Penjelasan lima tahap proses (Brief, Rancang, Bangun, Uji, Dampingi) | Nama tahap dari PRD. Penjelasannya perlu dikonfirmasi |
| Daftar teknologi yang digunakan | 8 slot `[TEKNOLOGI]` |

## Tentang Kami (`src/pages/tentang.astro`)

| Item | Status |
| --- | --- |
| Brand statement lengkap dari Brand Foundation | Placeholder |
| Kalimat penjelas empat kata | Sama dengan Beranda. Perlu diselaraskan dengan Brand Foundation |
| Cerita [01]: kisah awal pendirian 2020 | Tahun pasti, ceritanya placeholder |
| Cerita [02]: produk pertama dan tahunnya | Placeholder |
| Cerita [03]: tahun ekosistem terbentuk | Placeholder |
| Empat sifat kepribadian brand beserta penjelasannya | Placeholder |
| Tim inti: nama, jabatan, dan foto (4 orang) | Placeholder |
| Angka kunci | Memakai `src/content/stats.json` yang sama dengan Beranda |
| Alamat kantor | Memakai `SITE.address` |

## Analitik (`src/components/layout/Analytics.astro`)

| Item | Lokasi | Status |
| --- | --- | --- |
| ID pengukuran GA4 | `.env` (`PUBLIC_GA4_ID`), contoh di `.env.example` | Kosong. Tanpa ID, analitik dan banner cookie tidak aktif |
| Verifikasi Google Search Console | Belum | Perlu akses domain trihaka.id |

## Kontak (`src/pages/kontak.astro`)

| Item | Lokasi | Status |
| --- | --- | --- |
| Endpoint penerima formulir (kirim ke email tim dan simpan ke CMS atau spreadsheet, F1) | `.env` (`PUBLIC_FORM_ENDPOINT`), contoh di `.env.example` | Kosong. Pengiriman disimulasikan dan hanya dicatat di konsol |
| Rentang skala usaha (jumlah kamar atau outlet) | `src/pages/kontak.astro` (`skala`) | `[RENTANG SKALA 1]` sampai `[RENTANG SKALA 3]` |
| Kutipan klien di kolom kiri | `src/pages/kontak.astro` | `[KUTIPAN KLIEN MENUNGGU IZIN]` |
| URL sematan Google Maps | `src/data/site.ts` (`mapEmbedUrl`) | Kosong. Panel menampilkan `[PETA LOKASI KANTOR]` |
| Proteksi spam tambahan selain honeypot (misalnya Turnstile) | `src/pages/kontak.astro` | Belum. Bergantung pada layanan endpoint |

## Halaman legal (`src/pages/kebijakan-privasi.astro`, `src/pages/syarat-ketentuan.astro`)

Kedua halaman masih draf yang disusun dari cara kerja situs saat ini, ditandai "Draf" di halaman, dan wajib ditinjau tim hukum sebelum rilis.

| Item | Status |
| --- | --- |
| Tanggal berlaku | `[TANGGAL BERLAKU]` |
| Alat analitik dan cookie | Sudah ditulis sesuai implementasi GA4 dengan persetujuan. Perlu ditinjau tim hukum |
| Dasar pemrosesan selain persetujuan | Placeholder |
| Lokasi penyimpanan dan masa simpan data | Placeholder |
| Daftar penyedia layanan pemroses data | Placeholder |
| Jangka waktu menanggapi permintaan hak subjek data | Placeholder |
| Kepemilikan merek Willa, Navapos, IPTV, dan HRIS | Placeholder |
| Batasan tanggung jawab, hukum yang berlaku, dan penyelesaian sengketa | Placeholder |

## Ditambahkan selama build

### Beranda, section 4 (ProductTour, `src/pages/index.astro` `tour`)

Gambar besar rasio 16:10, gambar modul rasio 4:3. Isi `src` dan `alt` di data `tour` bila gambar sudah ada.

| Placeholder | Isi yang dibutuhkan | Status |
| --- | --- | --- |
| `[TANGKAPAN LAYAR WILLA PMS]` | Layar utama Willa PMS: status kamar, reservasi, tagihan | Sudah tercatat di Hero, dipakai ulang |
| `[TANGKAPAN LAYAR BOOKING ENGINE]` | Halaman pemesanan Booking Engine Willa | Placeholder |
| `[TANGKAPAN LAYAR CMS]` | Panel landing page dan CMS Willa | Placeholder |
| `[TANGKAPAN LAYAR NAVAPOS]` | Layar kasir Navapos | Placeholder |
| `[TANGKAPAN LAYAR NAVAPOS F&B]` | Navapos untuk F&B: pesanan dapur dan kasir | Placeholder |
| `[TANGKAPAN LAYAR NAVAPOS RITEL]` | Navapos untuk ritel: transaksi dan stok | Placeholder |
| `[FOTO TAMPILAN IPTV]` | Foto tampilan IPTV di layar | Placeholder |
| `[FOTO IPTV HOTEL]` | Foto IPTV di kamar hotel | Placeholder |
| `[FOTO IPTV RUMAH SAKIT]` | Foto IPTV di ruang rawat rumah sakit | Placeholder |
| `[TANGKAPAN LAYAR HRIS]` | Layar utama HRIS | Placeholder |
| `[TANGKAPAN LAYAR ABSENSI]` | Absensi HRIS di ponsel | Placeholder |
| `[TANGKAPAN LAYAR CUTI]` | Pengajuan cuti dan izin HRIS | Placeholder |

### Halaman produk, ProductPeek (`src/components/blocks/ProductPeek.astro`, ditambahkan 23 Nov)

Bento sekilas produk tepat setelah hero. Tile utama memakai slot yang sama dengan Showcase Beranda, jadi cukup satu gambar untuk keduanya. Tile modul dipotong di tepi bawah, jadi bagian atas layar yang paling penting.

| Produk | Placeholder | Keterangan | Status |
| --- | --- | --- | --- |
| Willa | `[TANGKAPAN LAYAR WILLA PMS]` | Tampilan utama, sama dengan slot Showcase Beranda | Placeholder |
| Willa | `[TANGKAPAN LAYAR WILLA PEMESANAN LANGSUNG]` | Modul, potongan bagian atas layar | Placeholder |
| Willa | `[TANGKAPAN LAYAR WILLA SITUS, MAIL, DAN HOSTING]` | Modul, potongan bagian atas layar | Placeholder |
| Navapos | `[TANGKAPAN LAYAR NAVAPOS]` | Tampilan utama, sama dengan slot Showcase Beranda | Placeholder |
| Navapos | `[TANGKAPAN LAYAR NAVAPOS STOK]` | Modul, potongan bagian atas layar | Placeholder |
| Navapos | `[TANGKAPAN LAYAR NAVAPOS PEMESANAN LEWAT QR]` | Modul, potongan bagian atas layar | Placeholder |
| IPTV | `[TANGKAPAN LAYAR IPTV]` | Tampilan utama, sama dengan slot Showcase Beranda | Placeholder |
| IPTV | `[TANGKAPAN LAYAR IPTV KONTEN DAN HIBURAN]` | Modul, potongan bagian atas layar | Placeholder |
| IPTV | `[TANGKAPAN LAYAR IPTV INFORMASI TAMU ATAU PASIEN]` | Modul, potongan bagian atas layar | Placeholder |
| HRIS | `[TANGKAPAN LAYAR HRIS]` | Tampilan utama, sama dengan slot Showcase Beranda | Placeholder |
| HRIS | `[TANGKAPAN LAYAR HRIS ABSENSI]` | Modul, potongan bagian atas layar | Placeholder |
| HRIS | `[TANGKAPAN LAYAR HRIS CUTI]` | Modul, potongan bagian atas layar | Placeholder |
| HRIS | `[TANGKAPAN LAYAR HRIS JADWAL SHIFT]` | Modul, potongan bagian atas layar | Placeholder |

### IPTV, segmen baru (ditambahkan 23 Nov)

| Item | Lokasi | Status |
| --- | --- | --- |
| Penjelasan segmen Ruang publik, Ruang rapat, dan Ruang privat | `src/data/produk.ts` (`iptv.segments`) | Ditulis dari permintaan pemilik. Perlu dikonfirmasi tim produk, terutama fungsi IPTV di ruang rapat |
| Jawaban FAQ "Di mana IPTV bisa dipakai?" | `src/content/faq.json` (`iptv-lokasi`) | Diperbarui dengan tiga segmen baru |

### Beranda, susunan Desember 2026 (desain "Home - Main Page")

| Item | Lokasi | Status |
| --- | --- | --- |
| Kutipan Ni Kadek Ari Sukartini (Bliss Surfer Hotel, Bali) | `src/pages/index.astro` (`quote`) | Dari desain pemilik. Pastikan izin tampil dari klien |
| Kota "Bali" di kalimat strip logo | `src/pages/index.astro` | Dari desain pemilik. Perlu dikonfirmasi |
| Angka di desain ("5+", ">200", "+200 Juta") | `src/content/stats.json` | Belum dipakai. Masukkan ke stats.json dan set `confirmed: true` bila sudah pasti |
| `[LOGO ISO 27001]`, `[NOMOR ISO 27001]` | Section keamanan, `src/pages/index.astro` (`security`) | Placeholder. Klaim sertifikasi perlu bukti sertifikat |
| `[LOGO ISO 27701]`, `[NOMOR ISO 27701]` | Section keamanan | Placeholder. Klaim sertifikasi perlu bukti sertifikat |
| `[LOGO PSE KOMDIGI]`, `[NOMOR PSE]` | Section keamanan | Placeholder |
| "TLS 1.2+ · AES-256" | Section keamanan | Dari desain pemilik. Perlu dikonfirmasi tim teknis |
| `[LOGO PSE]` di lencana footer | `src/components/layout/Footer.astro` | Placeholder |
| Ilustrasi kartu modul ProductTour (komposisi kartu UI) | `src/components/blocks/ProductTour.astro` | Masih slot nama gambar. Isi `src` di data `tour` |
| Alamat kantor dan email contact@trihaka.id | `src/data/site.ts` | Dari desain pemilik. Pastikan kotak masuk aktif |

#### Penyesuaian ke Figma (8 Des 2026)

| Item | Status |
| --- | --- |
| Gambar di `public/home/` (mockup produk, ilustrasi modul, logo logoipsum) | Contoh dari desainer. Navapos, IPTV, dan HRIS masih memakai layar jadwal bertuliskan "Willa PMS". Ganti dengan tangkapan layar asli |
| Angka "5+", ">200", "+200 Juta" di Beranda (`index.astro` `stats`) | Dari Figma, belum dikonfirmasi |
| Teks kartu IPTV kedua | Di Figma masih teks Navapos. Perlu teks IPTV |
| Tombol penutup "Konsultasi Sekarang" | Mengikuti Figma, berbeda dari aturan "Hubungi Kami" di CLAUDE.md |

- Gambar contoh di `public/produk/` dan `public/layanan/` (dari Figma): ganti dengan tangkapan layar asli tiap produk dan contoh proyek.
- Kutipan Bliss Surfer Hotel kini juga tampil di HRIS, IPTV, dan Layanan: pastikan izin dan kesesuaiannya.
