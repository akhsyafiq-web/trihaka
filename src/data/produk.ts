/**
 * Isi halaman produk. IPTV dan HRIS memakai template lengkap, Willa dan Navapos memakai template ringkasan.
 * Teks dalam kurung siku adalah placeholder dan tercatat di docs/TODO-konten.md.
 * FAQ per produk ada di src/content/faq.json (kolom `page`).
 */

export type ProductId = 'willa' | 'navapos' | 'iptv' | 'hris';

interface Item {
  icon: string;
  title: string;
  desc: string;
  /**
   * Khusus item masalah: judul fitur yang menjawab masalah ini. Dipakai tabel "Sekarang / Dengan produk".
   * PLACEHOLDER: pasangan masalah dan fitur disusun dari isi halaman, perlu dikonfirmasi tim produk.
   */
  fix?: string;
}

interface Base {
  id: ProductId;
  name: string;
  icon: string;
  /** H1 pendek, dua sampai lima kata. */
  h1: string;
  /** Pesan utama di bawah H1. */
  lead: string;
  metaTitle: string;
  metaDescription: string;
  shot: string;
  whatsappMessage: string;
}

export interface FullProduct extends Base {
  kind: 'full';
  problems: { title: string; sub: string; items: Item[] };
  features: { title: string; sub: string; items: Item[] };
  steps: { title: string; items: { title: string; desc: string }[] };
  integration: { title: string; sub: string; notes: Partial<Record<ProductId, string>> };
  segments: { title: string; items: Item[] };
  trust?: { title: string; sub: string; items: Item[] };
  testimonial: { quote: string; name: string; role: string };
}

export interface SummaryProduct extends Base {
  kind: 'summary';
  benefits: { title: string; items: Item[] };
  site: { url: string; label: string };
}

export type ProductPage = FullProduct | SummaryProduct;

/** Langkah penerapan bersama. PLACEHOLDER: urutan dan isinya perlu dikonfirmasi tim. */
const implementationSteps = (product: string) => ({
  title: `Cara kami menerapkan ${product} di tempat Anda.`,
  items: [
    { title: 'Pelajari kebutuhan', desc: 'Kami memahami alur kerja, jumlah pengguna, dan sistem yang sudah Anda pakai.' },
    { title: 'Siapkan sistem', desc: 'Kami mengatur konfigurasi dan memindahkan data yang diperlukan bersama tim Anda.' },
    { title: 'Latih dan dampingi', desc: 'Kami melatih tim Anda dan tetap mendampingi setelah sistem berjalan.' },
  ],
});

export const PRODUCT_PAGES: Record<ProductId, ProductPage> = {
  hris: {
    kind: 'full',
    id: 'hris',
    name: 'HRIS',
    icon: 'users',
    h1: 'HRIS untuk hospitality',
    lead: 'Absensi, cuti, jadwal shift, dan payroll untuk tim yang bekerja bergantian, dari ponsel masing-masing karyawan.',
    metaTitle: 'HRIS untuk hospitality',
    metaDescription:
      'HRIS Trihaka membantu hotel, usaha F&B, ritel, dan rumah sakit mengelola absensi, cuti, jadwal shift, dan payroll karyawan dalam satu sistem.',
    shot: 'HRIS',
    whatsappMessage: 'Halo Trihaka, saya ingin menjadwalkan demo HRIS.',
    problems: {
      title: 'Administrasi karyawan tidak seharusnya menyita waktu tim Anda.',
      sub: 'Usaha dengan tim shift menghadapi pekerjaan administrasi yang berulang setiap bulan.',
      items: [
        { icon: 'clock', title: 'Rekap absensi dari banyak shift', desc: 'Data kehadiran tersebar di beberapa catatan dan perlu direkap secara manual.', fix: 'Absensi' },
        { icon: 'calendar-days', title: 'Cuti diajukan lewat banyak jalur', desc: 'Pengajuan lewat pesan atau kertas sulit dilacak saat menyusun jadwal.', fix: 'Cuti' },
        { icon: 'wallet', title: 'Payroll memakan waktu di akhir bulan', desc: 'Perhitungan gaji menunggu rekap kehadiran dan cuti selesai lebih dulu.', fix: 'Payroll' },
      ],
    },
    features: {
      title: 'Enam modul, dari absen pagi sampai slip gaji.',
      sub: 'Absensi, cuti, shift, payroll, data karyawan, dan laporan berada di sistem yang sama.',
      items: [
        { icon: 'fingerprint', title: 'Absensi', desc: 'Rekam kehadiran karyawan dan pantau rekapnya.' },
        { icon: 'calendar-days', title: 'Cuti', desc: 'Ajukan dan setujui cuti, lalu lihat sisa jatahnya.' },
        { icon: 'clock', title: 'Jadwal shift', desc: 'Susun shift untuk tim yang bekerja bergantian.' },
        { icon: 'wallet', title: 'Payroll', desc: 'Hitung dan rekap gaji karyawan.' },
        { icon: 'id-card', title: 'Data karyawan', desc: 'Simpan data dan dokumen karyawan secara terpusat.' },
        { icon: 'chart-column', title: 'Laporan', desc: 'Lihat ringkasan kehadiran, cuti, dan biaya tenaga kerja.' },
      ],
    },
    steps: implementationSteps('HRIS'),
    integration: {
      title: 'Terhubung dengan produk Trihaka lainnya.',
      sub: 'HRIS bisa dipakai bersama sistem hotel, kasir, dan IPTV dari Trihaka.',
      notes: {
        willa: '[ALUR INTEGRASI HRIS DENGAN WILLA MENUNGGU KONFIRMASI]',
        navapos: '[ALUR INTEGRASI HRIS DENGAN NAVAPOS MENUNGGU KONFIRMASI]',
      },
    },
    segments: {
      title: 'Untuk usaha dengan tim operasional yang dinamis.',
      items: [
        { icon: 'hotel', title: 'Hotel dan penginapan', desc: 'Tim front office, housekeeping, dan dapur yang bekerja dalam beberapa shift.' },
        { icon: 'utensils-crossed', title: 'F&B dan ritel', desc: 'Karyawan di satu atau beberapa outlet dengan jadwal bergantian.' },
        { icon: 'hospital', title: 'Rumah sakit dan institusi', desc: 'Tenaga kerja dengan jadwal jaga dan aturan cuti yang beragam.' },
      ],
    },
    trust: {
      title: 'Cara kami menjaga data karyawan.',
      sub: 'Data karyawan bersifat pribadi. Berikut yang perlu Anda ketahui sebelum memakai HRIS.',
      items: [
        { icon: 'lock', title: 'Hak akses per peran', desc: '[DETAIL HAK AKSES MENUNGGU KONFIRMASI]' },
        { icon: 'shield-check', title: 'Keamanan data', desc: '[PRAKTIK KEAMANAN DATA MENUNGGU KONFIRMASI]' },
        { icon: 'building-2', title: 'Kepatuhan', desc: '[STATUS PSE KOMINFO DAN KESESUAIAN UU PDP MENUNGGU KONFIRMASI]' },
      ],
    },
    testimonial: { quote: 'Willa adalah booking engine baru dengan tampilan yang sederhana dan elegan. Extranet mudah digunakan, dan tim internalnya cepat merespons.', name: 'Ni Kadek Ari Sukartini', role: 'E-Commerce, Bliss Surfer Hotel, Bali' },
  },

  iptv: {
    kind: 'full',
    id: 'iptv',
    name: 'IPTV',
    icon: 'tv',
    h1: 'IPTV untuk hotel dan rumah sakit',
    lead: 'Hadirkan hiburan dan informasi layanan di layar kamar tamu, ruang rawat, dan area tunggu.',
    metaTitle: 'IPTV untuk hotel dan rumah sakit',
    metaDescription:
      'IPTV Trihaka menghadirkan konten hiburan dan informasi layanan di layar kamar hotel, ruang rawat rumah sakit, ruang publik, ruang rapat, dan ruang privat.',
    shot: 'IPTV',
    whatsappMessage: 'Halo Trihaka, saya ingin menjadwalkan demo IPTV.',
    problems: {
      title: 'Tamu bertanya, TV kamar yang menjawab.',
      sub: 'Jam sarapan, kata sandi Wi-Fi, jadwal besuk. Informasi seperti ini sering hanya ada di kertas atau diketahui petugas.',
      items: [
        { icon: 'info', title: 'Informasi sulit ditemukan', desc: 'Informasi layanan masih tercetak di kertas atau harus ditanyakan ke petugas.', fix: 'Informasi tamu atau pasien' },
        { icon: 'monitor-play', title: 'Konten tidak seragam', desc: 'Setiap televisi menampilkan pilihan dan tampilan yang berbeda-beda.', fix: 'Konten dan hiburan' },
        { icon: 'wrench', title: 'Perubahan konten memakan waktu', desc: 'Pengumuman baru perlu diatur satu per satu di setiap layar.', fix: 'Pengelolaan terpusat' },
      ],
    },
    features: {
      title: 'Hiburan dan informasi di layar yang sama.',
      sub: 'Konten untuk semua layar diatur dari panel yang sama.',
      items: [
        { icon: 'monitor-play', title: 'Konten dan hiburan', desc: 'Saluran televisi dan konten pilihan dalam satu antarmuka.' },
        { icon: 'info', title: 'Informasi tamu atau pasien', desc: 'Sampaikan pengumuman dan informasi layanan langsung di layar.' },
        { icon: 'layout-dashboard', title: 'Pengelolaan terpusat', desc: '[DETAIL PANEL PENGELOLAAN KONTEN MENUNGGU KONFIRMASI]' },
      ],
    },
    steps: implementationSteps('IPTV'),
    integration: {
      title: 'Terhubung dengan produk Trihaka lainnya.',
      sub: 'IPTV bisa dipakai bersama sistem hotel, kasir, dan HRIS dari Trihaka.',
      notes: {
        willa: '[ALUR INTEGRASI IPTV DENGAN WILLA MENUNGGU KONFIRMASI]',
      },
    },
    segments: {
      title: 'Dari kamar tamu sampai ruang rapat.',
      items: [
        { icon: 'hotel', title: 'Hotel dan penginapan', desc: 'Layar kamar menjadi kanal informasi dan hiburan untuk tamu.' },
        { icon: 'hospital', title: 'Rumah sakit', desc: 'Ruang rawat dan area tunggu menampilkan hiburan serta informasi layanan.' },
        // PLACEHOLDER: tiga segmen di bawah ditambahkan 23 Nov atas permintaan pemilik. Penjelasannya perlu dikonfirmasi tim produk.
        { icon: 'armchair', title: 'Ruang publik', desc: 'Lobi, area tunggu, dan ruang umum menampilkan informasi dan hiburan untuk pengunjung.' },
        { icon: 'presentation', title: 'Ruang rapat', desc: 'Layar di ruang rapat menampilkan informasi dan konten untuk peserta.' },
        { icon: 'door-closed', title: 'Ruang privat', desc: 'Kamar VIP dan ruang pribadi lain mendapat hiburan dan informasi di layarnya sendiri.' },
      ],
    },
    testimonial: { quote: 'Willa adalah booking engine baru dengan tampilan yang sederhana dan elegan. Extranet mudah digunakan, dan tim internalnya cepat merespons.', name: 'Ni Kadek Ari Sukartini', role: 'E-Commerce, Bliss Surfer Hotel, Bali' },
  },

  willa: {
    kind: 'summary',
    id: 'willa',
    name: 'Willa',
    icon: 'hotel',
    h1: 'Willa untuk hotel',
    lead: 'Kelola kamar, reservasi, dan pemesanan langsung dari satu sistem, lengkap dengan situs properti Anda.',
    metaTitle: 'Willa, sistem hotel',
    metaDescription:
      'Willa adalah sistem hotel dari Trihaka untuk mengelola kamar, reservasi, booking engine, serta situs properti, mail, dan hosting.',
    shot: 'Willa PMS',
    whatsappMessage: 'Halo Trihaka, saya ingin tahu lebih lanjut tentang Willa.',
    benefits: {
      title: 'Tiga hal yang Willa urus untuk properti Anda.',
      items: [
        { icon: 'bed-double', title: 'Kamar dan reservasi', desc: 'Lihat status kamar dan atur reservasi tamu dalam satu tampilan.' },
        { icon: 'globe', title: 'Pemesanan langsung', desc: 'Terima pemesanan dari situs properti Anda lewat booking engine.' },
        { icon: 'layout-template', title: 'Situs, mail, dan hosting', desc: 'Situs properti, email, dan hosting dikelola dalam satu layanan.' },
      ],
    },
    site: { url: 'https://willahotels.com', label: 'Kunjungi Situs Willa' },
  },

  navapos: {
    kind: 'summary',
    id: 'navapos',
    name: 'Navapos',
    icon: 'store',
    h1: 'Navapos untuk F&B dan ritel',
    lead: 'Catat transaksi, pantau stok, dan terima pesanan dari meja dalam satu sistem kasir.',
    metaTitle: 'Navapos, sistem kasir F&B dan ritel',
    metaDescription:
      'Navapos adalah sistem kasir dari Trihaka untuk usaha F&B dan ritel: transaksi dan struk, pengelolaan stok, dan pemesanan lewat QR.',
    shot: 'Navapos',
    whatsappMessage: 'Halo Trihaka, saya ingin tahu lebih lanjut tentang Navapos.',
    benefits: {
      title: 'Tiga hal yang Navapos urus untuk outlet Anda.',
      items: [
        { icon: 'receipt', title: 'Transaksi dan struk', desc: 'Proses penjualan dan cetak struk dari satu layar kasir.' },
        { icon: 'package', title: 'Stok', desc: 'Pantau persediaan produk dari sistem kasir yang sama.' },
        { icon: 'qr-code', title: 'Pemesanan lewat QR', desc: 'Pelanggan memesan langsung dari meja dengan memindai kode QR.' },
      ],
    },
    site: { url: 'https://navapos.com', label: 'Kunjungi Situs Navapos' },
  },
};
