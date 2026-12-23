/**
 * Data situs yang dipakai lintas halaman.
 * Nilai yang belum dikonfirmasi ditandai PLACEHOLDER dan dicatat di docs/TODO-konten.md.
 */

export const SITE = {
  name: 'Trihaka',
  legalName: 'PT Tritama Hasil Karya Bersama',
  url: 'https://trihaka.id',
  city: 'Yogyakarta',
  foundingYear: 2020,
  defaultDescription:
    'Trihaka membangun teknologi untuk hospitality: Willa untuk hotel, Navapos untuk kasir, IPTV, dan HRIS yang saling terhubung, serta layanan pengembangan khusus.',
  // PLACEHOLDER: nomor WhatsApp bisnis belum dikonfirmasi. Format 62xxxxxxxxxx tanpa tanda plus.
  whatsappNumber: '',
  // Dari desain Beranda pemilik (Des 2026). Pastikan kotak masuk ini aktif.
  email: 'contact@trihaka.id',
  // Dari desain Beranda pemilik (Des 2026).
  address: 'Jln. Letjend Soeprapto No.1 Ngampilan, Yogyakarta 55261',
  // PLACEHOLDER: URL sematan Google Maps (Bagikan > Sematkan peta). Kosong = peta belum ditampilkan.
  mapEmbedUrl: '',
} as const;

/** Tautan WhatsApp dengan pesan pembuka. Tanpa nomor, WhatsApp akan meminta pengguna memilih kontak. */
export function whatsappUrl(message: string): string {
  const text = encodeURIComponent(message);
  return SITE.whatsappNumber
    ? `https://wa.me/${SITE.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

/** Tautan keluar ke situs produk dengan parameter UTM (F5). */
export function withUtm(url: string, content: string): string {
  const u = new URL(url);
  u.searchParams.set('utm_source', 'trihaka.id');
  u.searchParams.set('utm_medium', 'referral');
  u.searchParams.set('utm_campaign', 'company_site');
  u.searchParams.set('utm_content', content);
  return u.toString();
}

export const NAV = {
  products: [
    { name: 'Willa', href: '/produk/willa', icon: 'hotel', dot: 'willa', desc: 'Sistem hotel: PMS, booking engine, dan situs properti.' },
    { name: 'Navapos', href: '/produk/navapos', icon: 'store', dot: 'navapos', desc: 'Kasir untuk usaha F&B dan ritel.' },
    { name: 'IPTV', href: '/produk/iptv', icon: 'tv', dot: 'iptv', desc: 'Televisi berbasis internet untuk hotel dan rumah sakit.' },
    { name: 'HRIS', href: '/produk/hris', icon: 'users', dot: 'hris', desc: 'Absensi, cuti, shift, dan payroll karyawan.' },
  ],
  services: [
    { name: 'Website', href: '/layanan#website', icon: 'code' },
    { name: 'CMS', href: '/layanan#cms', icon: 'layout-template' },
    { name: 'Admin tool', href: '/layanan#admin', icon: 'layout-dashboard' },
    { name: 'IoT', href: '/layanan#iot', icon: 'cpu' },
    { name: 'UI/UX', href: '/layanan#uiux', icon: 'pen-tool' },
  ],
  links: [
    { name: 'Layanan', href: '/layanan' },
    { name: 'Tentang Kami', href: '/tentang' },
    { name: 'Kontak', href: '/kontak' },
  ],
} as const;

export const FOOTER = [
  {
    title: 'Produk',
    links: NAV.products.map((p) => ({ name: p.name, href: p.href })),
  },
  {
    title: 'Layanan',
    links: [
      { name: 'Website', href: '/layanan' },
      { name: 'CMS dan admin tool', href: '/layanan' },
      { name: 'IoT', href: '/layanan' },
      { name: 'UI/UX', href: '/layanan' },
    ],
  },
  {
    title: 'Perusahaan',
    links: [
      { name: 'Tentang Kami', href: '/tentang' },
      { name: 'Kontak', href: '/kontak' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Kebijakan Privasi', href: '/kebijakan-privasi' },
      { name: 'Syarat dan Ketentuan', href: '/syarat-ketentuan' },
    ],
  },
] as const;
