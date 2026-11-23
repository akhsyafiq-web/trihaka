# Trihaka company website

Situs company profile PT Tritama Hasil Karya Bersama (Trihaka) untuk trihaka.id.

## Sumber kebenaran

- `docs/PRD.md`: sitemap, isi per halaman, kebutuhan fungsional, dan fase rilis. Ikuti Fase 1 (MVP) lebih dulu.
- `design-system/`: token, panduan merek, dan komponen. Baca `design-system/README.md` sebelum menulis UI.
- Bila PRD dan design system berbeda, **design system v2 yang berlaku**. Arahnya putih dan tenang (acuan attio.com dan cap.so). Tombol utama (`th-btn-primary`) berwarna ungu #A71281 (`--brand`) berkilap, mengikuti teknik tombol wonder.design (keputusan pemilik 23 November 2026). Di luar tombol utama, ungu hanya tanda kecil di tempat yang tercantum di `design-system/README.md`. Bagian "Arah Visual" di PRD sudah usang.
- Susun halaman memakai tabel "Susunan halaman" di `design-system/README.md`: Headline dua nada, Showcase untuk tangkapan layar, ProductGrid, FeatureList, Stat, Quote, FAQ, CTABand, Footer. Satu jenis susunan per halaman, CTA utama selalu "Hubungi Kami".

## Stack

- Astro + Tailwind CSS. Ganti hanya bila pemilik proyek meminta.
- Impor `design-system/tokens.css` secara global. Petakan warna, radius, spasi, dan bayangan Tailwind ke variabel CSS di sana. Jangan menulis hex langsung di komponen.
- Font: Geist untuk semua teks dan Geist Mono untuk angka teknis. Di Astro, pasang `@fontsource-variable/geist` dan `@fontsource-variable/geist-mono` (paket `geist` resmi khusus Next.js). Stack di `tokens.css` sudah mencakup nama "Geist Variable" dari Fontsource. Jangan memakai Inter, meski PRD versi lama menyebutnya.
- Ikon: Lucide dengan `stroke-width` 1.5, bukan bawaan 2. Di Astro, pakai paket Lucide resmi untuk Astro (cek nama paket terbaru di lucide.dev) atau salin SVG dari `design-system/icons/`. Pemetaan ikon ke produk, modul, layanan, dan empat kata ada di `design-system/icons/README.md`. Jangan mencampur set ikon lain. Ikon FeatureList berwarna `--brand` tanpa latar; IconTile (tile 32px, latar `--brand-soft`) hanya untuk mega-menu dan blok empat kata. Tombol WhatsApp memakai logo resmi WhatsApp, bukan ikon Lucide.
- Komponen di `design-system/components/` adalah acuan tampilan dan perilaku (React). Di Astro, buat ulang sebagai komponen `.astro` dengan kelas dan token yang sama.

## Aturan konten

- Bahasa Indonesia baku, formal namun hangat, "kami" dan "Anda", tanpa superlatif, tanpa tanda seru, tanpa emoji.
- Jangan mengarang angka, nama klien, testimoni, atau logo. Pakai placeholder yang jelas, misalnya `[LOGO KLIEN]` atau `[ANGKA MENUNGGU KONFIRMASI]`. Gunakan nama placeholder yang sudah ada di `docs/TODO-konten.md`; bila membuat placeholder baru, tambahkan barisnya di bagian "Ditambahkan selama build" pada file itu.
- Judul section berupa kalimat utuh diakhiri titik. Satu CTA utama per halaman.

## Kualitas

- Lighthouse seluler 90+, WCAG 2.1 AA, responsif di 375, 768, 1024, dan 1440px.
- Hormati `prefers-reduced-motion`.
- Setiap halaman memiliki title, meta description, dan Open Graph sendiri.
