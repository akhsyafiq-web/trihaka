# Prompt pertama untuk Claude Code

Salin dan tempel ke Claude Code setelah `docs/PRD.md` terisi:

```
Baca CLAUDE.md, docs/PRD.md, dan design-system/README.md.
Lalu buat rencana build Fase 1 (MVP) dalam langkah-langkah kecil, dan tunggu persetujuan saya sebelum menulis kode.

Setelah saya setujui, mulai dari:
1. Inisialisasi proyek Astro + Tailwind, impor design-system/tokens.css, dan petakan token ke konfigurasi Tailwind.
2. Layout dasar: Navbar dan footer.
3. Halaman Beranda dengan 10 section sesuai PRD, memakai placeholder untuk logo klien, angka, dan testimoni.

Jalankan dev server dan beri tahu saya URL-nya setelah Beranda selesai.
```

## Prompt lanjutan

- `Buat halaman /produk/hris sesuai PRD dan pola halaman Workflows Attio di tabel "Acuan pola halaman".`
- `Buat halaman /kontak dengan formulir dua kolom sesuai PRD. Validasi di sisi klien, dan kirim ke endpoint dummy dulu.`
- `Audit aksesibilitas dan Lighthouse untuk semua halaman, lalu perbaiki temuannya.`
