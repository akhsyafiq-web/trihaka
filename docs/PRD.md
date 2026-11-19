# PRD Company Website Trihaka

Nov 19, 2026 · @Bapak Muda

## Ringkasan

Website trihaka.id akan dibangun ulang menjadi company website yang memperkenalkan Trihaka sebagai perusahaan teknologi berakar pada hospitality, menampilkan ekosistem produk (Willa, Navapos, IPTV, HRIS) serta layanan pengembangan khusus, dan mengarahkan pengunjung untuk menghubungi tim.

**Kondisi saat ini (per 18 November 2026):**

- Beranda hanya berisi judul umum, tiga produk lama (iFood, iSayur, iResto), dan formulir kontak.
- Tautan Profil Kami mengarah ke halaman 404, dan hak cipta masih tertulis 2023.
- Willa, Navapos, IPTV, dan HRIS belum tampil sama sekali.
- Belum ada bukti kredibilitas, seperti klien, studi kasus, atau angka.

**Yang dibangun:** situs multi-halaman yang mengikuti Brand Foundation Trihaka (empat kata: Kolaboratif, Terintegrasi, Adaptif, Andal). Struktur konten mengacu pada Mekari dan Daya Gagas, sedangkan gaya visual dan design system mengacu pada Attio.

## Analisis Benchmark Konten

Dari Mekari, Trihaka mengambil cara menyajikan ekosistem produk. Dari Daya Gagas, Trihaka mengambil cara menyajikan layanan kustom dan portofolio.

| Aspek | [Daya Gagas](https://www.dayagagas.id/) | [Mekari](https://mekari.com/) | Implikasi untuk Trihaka |
| --- | --- | --- | --- |
| Positioning hero | Software kustom untuk bisnis, dengan CTA "Let's talk about your project" | Platform software terintegrasi, dengan dua CTA: WhatsApp dan pelajari ekosistem | Hero menyatakan posisi (teknologi hospitality terintegrasi) dan memberi dua CTA: Hubungi Kami dan Lihat Produk |
| Bahasa | Inggris | Indonesia, dengan istilah Inggris yang lazim | Bahasa Indonesia sebagai utama, sesuai Tone of Voice. Versi Inggris masuk fase berikutnya |
| Bukti sosial | 87+ klien, logo, dan testimoni CEO serta pejabat kementerian | 55.000+ bisnis, angka pengguna dan transaksi, serta rating 4,5/5 | Siapkan strip logo klien, angka kunci, dan 2 sampai 3 testimoni. Datanya perlu dikumpulkan |
| Penyajian produk | Tidak ada produk sendiri. Fokus pada portofolio proyek | Kartu per produk (nama + fungsi), dikelompokkan modular vs enterprise | Kartu Willa, Navapos, IPTV, HRIS dengan fungsi dan segmen pengguna, plus blok terpisah untuk layanan kustom |
| Layanan | Enam layanan: mobile, DevOps, website, UI/UX, konsultan bisnis, IoT | Layanan custom lewat Mekari Officeless | Halaman Layanan untuk website, CMS, admin tool, IoT, dan UI/UX |
| Portofolio | Sepuluh proyek beserta deskripsi singkat dan tautan | Studi kasus dengan metrik hasil, misalnya 67% lebih cepat | Halaman Karya atau Studi Kasus, dengan minimal satu metrik per kasus |
| Alasan memilih | Inovasi berbasis nilai, solusi scalable, eksekusi cepat | Tujuh pilar: terintegrasi, aman, efisien, insight, scalable, lokal, transformasi | Empat kata Brand Foundation menjadi blok "Mengapa Trihaka" |
| Keamanan dan kepercayaan | Tidak ditonjolkan | Blok khusus: ISO 27001, ISO 27701, PSE Kominfo, enkripsi | Tampilkan status PSE dan praktik keamanan data, penting untuk HRIS |
| FAQ | Tidak ada | Tujuh pertanyaan umum di beranda | FAQ singkat di beranda dan halaman produk |
| Kontak | Email, telepon, alamat, dan tombol WhatsApp melayang | WhatsApp sebagai CTA utama | Formulir kontak, WhatsApp, email, dan alamat Yogyakarta |

**Celah yang bisa diisi Trihaka:** Daya Gagas kuat di proyek kustom tetapi tidak memiliki produk. Mekari kuat di produk tetapi tidak berfokus pada hospitality. Trihaka bisa memadukan keduanya: produk siap pakai khusus hospitality yang tetap bisa dikustomisasi.

## Analisis Benchmark Desain: Attio

[Attio](https://attio.com/) tampil premium karena tiga hal: tipografi yang rapat dan besar, latar yang hampir putih dengan sedikit warna, dan cuplikan produk asli sebagai visual utama, bukan ilustrasi.

| Elemen | Yang dilakukan Attio | Terapkan ke Trihaka |
| --- | --- | --- |
| Tipografi | Inter untuk teks dan Inter Display untuk judul. H1 64px dengan berat 600 dan tracking -1,28px, H2 40px dengan berat 500, body 16 sampai 18px dengan berat 500 | Satu keluarga sans: Geist, judul besar dengan tracking negatif, body 16 sampai 18px |
| Warna | Latar hampir putih, teks hampir hitam, teks sekunder abu kebiruan. Gradien ungu-biru muda hanya di area hero | Latar putih, teks gelap, dan indigo-ungu Trihaka sebagai aksen serta gradien hero, sejalan dengan PDF Brand Foundation |
| Tombol | Primer gelap pekat dengan teks terang, sekunder outline. Radius 10px, tinggi kompak, teks 14px | Dua gaya tombol (primer indigo dan sekunder outline), radius 10px |
| Layout | Kontainer maksimal 1440px, kolom teks sekitar 520 sampai 720px, sekitar 12 section di beranda, ruang kosong lega | Kontainer 1280 sampai 1440px, grid 12 kolom, satu pesan per section |
| Visual produk | Mockup UI asli yang hidup: tabel, pipeline, chat, workflow | Cuplikan layar asli Willa PMS, Navapos, dan HRIS dalam bingkai kartu. Jangan memakai foto stok |
| Navigasi | Bar pengumuman di atas, mega-menu Platform dengan ikon dan deskripsi satu baris, CTA Masuk dan Mulai di kanan | Mega-menu Produk dengan deskripsi satu baris per produk, CTA Hubungi Kami di kanan |
| Pola section | Eyebrow kecil, judul, subjudul, lalu tab fitur dengan visual berganti. Ada blok angka skala, logo integrasi, studi kasus, dan changelog | Pola eyebrow, judul, subjudul, visual. Blok angka, logo klien, dan studi kasus diterapkan |
| Footer | Footer besar berkolom: produk, sumber daya, perusahaan, integrasi, legal | Footer empat kolom: Produk, Layanan, Perusahaan, Kontak dan legal |
| Gerak | Animasi halus pada mockup dan transisi tab | Animasi ringan saat scroll dan pergantian tab. Hormati preferensi reduced motion |

Yang tidak perlu ditiru: CTA "Start for free" dan alur self-serve. Produk Trihaka dijual lewat konsultasi, sehingga CTA utama adalah Hubungi Kami atau Jadwalkan Demo.

## Tujuan, Audiens, dan Metrik

Website berhasil jika pengunjung yang tepat paham apa yang Trihaka tawarkan dalam satu kunjungan, lalu menghubungi tim.

### Tujuan

1. Menjelaskan posisi Trihaka sebagai perusahaan teknologi hospitality dengan ekosistem produk terintegrasi.
2. Menjadi pintu masuk ke setiap produk, termasuk IPTV dan HRIS yang belum memiliki website.
3. Menghasilkan prospek, baik untuk produk maupun proyek kustom.
4. Membangun kepercayaan lewat bukti nyata: klien, studi kasus, dan praktik keamanan data.

### Audiens

| Segmen | Kebutuhan utama | Halaman tujuan |
| --- | --- | --- |
| Pemilik dan manajer hotel | Sistem PMS, pemesanan, IPTV, dan HR yang saling terhubung | Produk, Solusi Hotel |
| Pemilik usaha F&B dan ritel | Sistem kasir yang praktis | Produk Navapos |
| Rumah sakit dan institusi | IPTV untuk ruang rawat dan area tunggu | Produk IPTV |
| Perusahaan yang butuh solusi kustom | Website, CMS, admin tool, IoT, UI/UX | Layanan, Karya |
| Calon mitra dan kandidat karyawan | Profil, nilai, dan budaya perusahaan | Tentang Kami, Karier |

### Metrik keberhasilan

| Metrik | Target awal |
| --- | --- |
| Pengiriman formulir kontak dan klik WhatsApp | Target ditentukan setelah 3 bulan data dasar |
| Klik dari halaman produk ke situs Willa dan Navapos | Dilacak per produk |
| Rasio pentalan beranda | Di bawah 50% |
| Skor Lighthouse (performa, aksesibilitas, SEO) | 90 atau lebih di seluler |
| Halaman terindeks Google | Seluruh halaman inti dalam 30 hari setelah rilis |

## Sitemap dan Struktur Halaman

Situs terdiri dari enam halaman utama di bawah Beranda, dengan Produk sebagai menu terpenting.

&#91;embedded content: sitemap trihaka.id · 6 halaman utama\]

Halaman Willa dan Navapos di trihaka.id berupa ringkasan yang menautkan ke situs masing-masing. Untuk IPTV dan HRIS, halaman di trihaka.id menjadi halaman produk lengkap sampai keduanya memiliki situs sendiri. Halaman pendukung terdiri dari Kebijakan Privasi, Syarat dan Ketentuan, serta halaman 404. Blog atau Wawasan masuk fase 2.

| URL | Halaman | Fungsi utama |
| --- | --- | --- |
| / | Beranda | Menyampaikan posisi, ekosistem produk, bukti, dan CTA |
| /produk/willa, /produk/navapos | Ringkasan produk | Menjelaskan fungsi dan segmen, lalu menautkan ke situs produk |
| /produk/iptv, /produk/hris | Halaman produk lengkap | Menjelaskan fitur, manfaat, tangkapan layar, FAQ, dan CTA demo |
| /solusi/hotel, /solusi/fnb-ritel, /solusi/rumah-sakit | Solusi per industri | Merangkai produk yang relevan untuk satu jenis usaha |
| /layanan | Layanan pengembangan | Menyajikan lima layanan, proses kerja, dan CTA diskusi proyek |
| /karya | Studi kasus | Menampilkan proyek beserta konteks, solusi, dan hasil |
| /tentang | Tentang Kami | Memuat cerita, Brand Foundation, nilai, dan tim |
| /karier | Karier | Menampilkan budaya kerja dan lowongan |
| /kontak | Kontak | Menyediakan formulir, WhatsApp, email, alamat, dan peta |

## Spesifikasi Konten per Halaman

Beranda memuat sepuluh section secara berurutan. Halaman lain memakai pola section yang sama agar konsisten.

### Beranda

| # | Section | Isi | Acuan |
| --- | --- | --- | --- |
| 1 | Hero | Judul dari versi ringkas brand statement ("Teknologi yang tumbuh bersama bisnis Anda"), satu kalimat penjelas, CTA Hubungi Kami dan Lihat Produk, serta visual cuplikan UI Willa PMS | Attio, Mekari |
| 2 | Strip logo klien | 6 sampai 12 logo properti dan usaha pengguna di Yogyakarta dan Jambi | Daya Gagas, Mekari |
| 3 | Ekosistem produk | Empat kartu (Willa, Navapos, IPTV, HRIS), masing-masing dengan fungsi, segmen, dan tautan | Mekari |
| 4 | Fitur dalam tab | Tab per produk, dengan visual UI yang berganti saat tab dipilih | Attio |
| 5 | Solusi per industri | Tiga kartu: Hotel, F&B dan Ritel, Rumah Sakit | Mekari |
| 6 | Layanan pengembangan | Website, CMS, admin tool, IoT, UI/UX, dengan CTA Diskusikan Proyek | Daya Gagas |
| 7 | Mengapa Trihaka | Empat kata: Kolaboratif, Terintegrasi, Adaptif, Andal | Mekari |
| 8 | Angka dan studi kasus | 3 sampai 4 angka kunci dan satu sorotan studi kasus dengan metrik | Mekari, Attio |
| 9 | FAQ | 5 sampai 7 pertanyaan umum | Mekari |
| 10 | CTA penutup | Ajakan menceritakan kebutuhan, dengan tombol Hubungi Kami dan WhatsApp | Attio |

### Halaman lain

| Halaman | Section wajib |
| --- | --- |
| Produk IPTV dan HRIS | Hero produk, masalah yang diselesaikan, fitur utama dengan tangkapan layar, integrasi dengan produk Trihaka lain, segmen pengguna, FAQ, CTA demo |
| Ringkasan Willa dan Navapos | Hero singkat, tiga manfaat utama, tangkapan layar, CTA ke situs produk |
| Solusi per industri | Tantangan industri, kombinasi produk yang disarankan, alur kerja terintegrasi, studi kasus terkait, CTA |
| Layanan | Lima layanan, proses kerja (Brief, Rancang, Bangun, Uji, Dampingi), teknologi yang digunakan, CTA |
| Karya | Kartu proyek yang bisa difilter per industri. Tiap kasus memuat konteks, solusi, hasil, dan testimoni |
| Tentang Kami | Cerita sejak 2020, brand statement, empat kata, kepribadian, tim inti, lokasi |
| Kontak | Dua kolom: judul dan testimoni di kiri, formulir di kanan (nama, perusahaan, email, WhatsApp, jenis usaha, skala, produk yang diminati, pesan), tombol WhatsApp, email, alamat, peta |

### Acuan pola halaman dari Attio

Setiap halaman Trihaka meminjam urutan section dari halaman Attio yang fungsinya sepadan. Isinya disesuaikan karena Trihaka menjual lewat konsultasi, bukan pendaftaran mandiri.

| Halaman Trihaka | Halaman Attio | Pola yang diadopsi | Penyesuaian untuk Trihaka |
| --- | --- | --- | --- |
| Produk (IPTV, HRIS) | [Workflows](https://attio.com/platform/workflows) | H1 pendek berupa nama fitur, lalu H2 berupa manfaat. Kartu kapabilitas bernama (lima agen), blok "cara kerja" tiga langkah, blok kepercayaan (izin, riwayat, kontrol), dan CTA penutup dengan formulir email singkat | Kartu kapabilitas menjadi modul produk, misalnya Absensi, Cuti, Payroll untuk HRIS. Blok kepercayaan diisi keamanan data karyawan. CTA "Jadwalkan Demo" menggantikan "Start for free" |
| Solusi per industri | [CRM for startups](https://attio.com/solutions/startup-crm) | Hero per segmen, narasi tahap pertumbuhan, tab visual (Contacts, Pipelines, Activity, Reporting), tiga kartu fitur, blok "And that's not all" | Tab berisi alur kerja hotel (reservasi, check-in, kasir, laporan) yang menunjukkan produk Trihaka saling terhubung |
| Layanan | [Hire an expert](https://attio.com/experts) | Direktori dengan filter dan tombol "Let us match you" yang meminta tim mencocokkan kebutuhan | Bukan direktori. Pakai pola "ceritakan kebutuhan, kami cocokkan solusinya", diikuti lima layanan dan proses kerja |
| Karya (daftar) | [Customers](https://attio.com/customers) | Judul dan subjudul, lalu grid kartu kasus. Tiap kartu memuat label industri, satu metrik di depan judul ("83% faster lead triage"), dan tautan Read case study. Ditutup satu kutipan besar dan CTA | Label industri: Hotel, F&B, Ritel, Rumah Sakit, Proyek Kustom. Metrik di depan judul dipakai bila datanya tersedia |
| Karya (detail) | [Granola](https://attio.com/customers/granola) | Breadcrumb dan nomor kasus, judul, video atau foto narasumber, kotak fakta (industri, ukuran, lokasi, tahun berdiri, fitur yang dipakai), tiga angka hasil, lalu tiga sampai empat subjudul bercerita | Kotak fakta berisi jenis usaha, jumlah kamar atau outlet, kota, dan produk Trihaka yang dipakai. Video bersifat opsional |
| Tentang Kami | [About](https://attio.com/about) | Pernyataan misi, tiga pilar, cerita bernomor \[01\] sampai \[05\], pimpinan, angka kunci, investor, dan ajakan bergabung | Pilar diganti empat kata Brand Foundation. Cerita bernomor: Yogyakarta 2020, produk pertama, ekosistem, hari ini. Blok investor tidak dipakai |
| Karier | [Careers](https://attio.com/careers) | Misi, jumlah tim dan lokasi, empat nilai dengan kalimat penjelas, daftar lowongan dengan filter tim dan lokasi, open application, tautan media sosial | Nilai diambil dari kepribadian brand. Filter cukup per divisi. Sediakan lamaran terbuka bila belum ada lowongan |
| Kontak | [Talk to Sales](https://attio.com/contact/sales) | Dua kolom: judul, satu kalimat, dan testimoni di kiri, formulir di kanan. Formulir berisi nama depan, nama belakang, email perusahaan, wilayah, jumlah pengguna, detail, dan reCAPTCHA | Ganti wilayah dan jumlah pengguna menjadi Jenis usaha dan Skala (jumlah kamar atau outlet), plus pilihan Produk yang diminati. Tambahkan WhatsApp sebagai jalur alternatif |

Pola yang muncul di semua halaman Attio dan dipertahankan untuk Trihaka:

- Judul H1 pendek (dua sampai lima kata), dengan pesan utama di H2 atau subjudul.
- Judul section berupa kalimat utuh yang diakhiri titik, misalnya "Built for the long run."
- Setiap halaman ditutup blok CTA yang sama sebelum footer.
- Testimoni atau kutipan pelanggan muncul di halaman produk, pelanggan, dan kontak, bukan hanya di beranda.

### Aturan copy

- Seluruh teks mengikuti Tone of Voice di Brand Foundation: formal namun hangat, "kami" dan "Anda", tanpa superlatif.
- Angka dan klaim hanya dipakai bila sudah dikonfirmasi tim. Tidak memakai klaim "#1" seperti Mekari.
- Setiap halaman memiliki satu CTA utama. Bawaannya Hubungi Kami, sedangkan halaman produk memakai Jadwalkan Demo atau Kunjungi Situs Produk.

## Arah Visual dan Design System

Design system mengikuti struktur Attio (tipografi besar dan rapat, latar terang, visual produk asli) dengan warna Trihaka dari PDF Brand Foundation.

### Token dasar

| Token | Nilai usulan |
| --- | --- |
| Font | Geist untuk semua teks dan Geist Mono untuk angka teknis (ditetapkan 19 November 2026). Montserrat dipertahankan untuk materi cetak |
| Skala tipe | H1 64/60, H2 40/44, H3 24/30, body L 18/26, body 16/24, kecil 14/20. Judul diberi tracking -1% sampai -2% |
| Warna dasar | Latar #FFFFFF, permukaan #F7F6FC, teks utama #17123A, teks sekunder #5B5675, garis #E4E1F0 |
| Warna brand | Indigo #3D22C4 (primer), ungu #6A4FDF (aksen), gradien hero #240C8C ke #8F7CF1 |
| Warna sub brand | Titik penanda: Willa #5FB3E0, Navapos #F2C14E, IPTV #EF7A8C, HRIS #B7A7FF |
| Radius | Tombol 10px, kartu 16px, kontainer visual 20px |
| Spasi | Kelipatan 4px. Jarak antar section 120px di desktop dan 72px di seluler |
| Grid | 12 kolom, kontainer maksimal 1280px, gutter 24px |

### Komponen

- Navigasi dengan mega-menu Produk dan Solusi, tiap item berisi ikon, nama, dan deskripsi satu baris.
- Tombol primer, sekunder, dan tautan teks dengan panah.
- Kartu produk, kartu layanan, kartu studi kasus, kartu angka.
- Tab fitur dengan panel visual.
- Strip logo, blok testimoni, akordeon FAQ.
- Formulir kontak dengan validasi, serta tombol WhatsApp melayang.
- Footer empat kolom.

### Prinsip visual

- Gunakan tangkapan layar produk asli dalam bingkai kartu, bukan foto stok atau ilustrasi generik.
- Gradien indigo-ungu hanya untuk hero dan CTA penutup. Bagian lain berlatar terang.
- Satu pesan per section: eyebrow, judul, subjudul, lalu visual.
- Animasi halus dan tidak mengganggu, serta mati bila pengguna memilih reduced motion.

Design system ini sebaiknya dibangun dulu di Figma sebagai library, lalu diturunkan menjadi token kode.

## Kebutuhan Fungsional dan Non-fungsional

### Fungsional

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| F1 | Formulir kontak mengirim data ke email tim dan tersimpan di CMS atau spreadsheet, lalu menampilkan pesan terima kasih | Wajib |
| F2 | Tombol WhatsApp melayang dengan pesan pembuka otomatis sesuai halaman asal | Wajib |
| F3 | CMS untuk mengelola studi kasus, logo klien, testimoni, FAQ, dan lowongan tanpa bantuan developer | Wajib |
| F4 | Mega-menu responsif dengan navigasi ramah seluler | Wajib |
| F5 | Tautan keluar ke willahotels.com dan navapos.com dengan parameter UTM | Wajib |
| F6 | Filter studi kasus per industri | Sebaiknya |
| F7 | Pengalih bahasa Indonesia dan Inggris | Fase 2 |
| F8 | Blog atau Wawasan dengan kategori | Fase 2 |

### Non-fungsional

- **Performa:** skor Lighthouse 90 atau lebih di seluler, LCP di bawah 2,5 detik, gambar WebP atau AVIF dengan lazy load.
- **SEO:** judul dan meta deskripsi unik per halaman, Open Graph, sitemap.xml, schema Organization dan Product, serta URL berbahasa Indonesia.
- **Aksesibilitas:** WCAG 2.1 AA untuk kontras, navigasi keyboard, teks alt, dan label formulir.
- **Responsif:** breakpoint 375, 768, 1024, dan 1440px.
- **Keamanan dan privasi:** HTTPS, proteksi spam pada formulir, banner cookie, dan Kebijakan Privasi yang sesuai UU PDP.
- **Analitik:** Google Analytics 4 dan Search Console, dengan event untuk kirim formulir, klik WhatsApp, dan klik keluar ke situs produk.
- **Teknologi usulan:** Next.js atau Astro dengan headless CMS (misalnya Sanity atau Strapi), di-hosting di layanan Mail dan Hosting milik Willa bila kapasitasnya memadai.

## Fase Rilis, Pertanyaan Terbuka, dan Sumber

### Fase rilis

| Fase | Cakupan |
| --- | --- |
| Fase 1 (MVP) | Beranda, empat halaman produk, Layanan, Tentang Kami, Kontak, halaman legal, CMS dasar, analitik |
| Fase 2 | Solusi per industri, Karya, Karier, versi bahasa Inggris |
| Fase 3 | Blog atau Wawasan, pembaruan berkala studi kasus, eksperimen konversi |

Tenggat tiap fase belum ditetapkan.

### Pertanyaan terbuka

- [ ] Daftar klien dan logo yang boleh ditampilkan, serta izin penggunaannya.
- [ ] Angka kunci yang boleh dipublikasikan, misalnya jumlah properti, outlet, atau pengguna.
- [ ] Minimal dua studi kasus dengan metrik hasil.
- [ ] Status IPTV dan HRIS: apakah akan memiliki situs sendiri, dan kapan.
- [ ] Logo resmi Trihaka dan aset sub brand dalam format vektor.
- [ ] Status sertifikasi atau pendaftaran PSE Kominfo yang bisa ditampilkan.
- [ ] Pemilihan stack dan siapa yang mengelola CMS setelah rilis.
- [ ] Kanal kontak utama: nomor WhatsApp bisnis dan email.

### Sumber

Seluruh halaman berikut dibuka pada 18 sampai 19 November 2026.

- [trihaka.id](https://trihaka.id/): kondisi website saat ini.
- [dayagagas.id](https://www.dayagagas.id/): benchmark konten untuk layanan kustom dan portofolio.
- [mekari.com](https://mekari.com/): benchmark konten untuk ekosistem produk, bukti sosial, keamanan, dan FAQ.
- [attio.com](https://attio.com/): benchmark gaya, layout, dan design system. Halaman yang dibuka: beranda, Workflows, CRM for startups, Hire an expert, Customers, studi kasus Granola, About, Careers, dan Talk to Sales.
- Brand Foundation Trihaka, versi internal dan eksternal: acuan pesan dan Tone of Voice.
