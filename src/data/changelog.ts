export type ChangeKind = 'fitur' | 'peningkatan' | 'perbaikan' | 'keamanan';

export interface ChangeItem {
  kind: ChangeKind;
  text: string;
}

export interface ChangelogRelease {
  version: string;
  date: string;
  title: string;
  summary: string;
  changes: ChangeItem[];
}

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    version: 'v0.4.0',
    date: '19 Desember 2026',
    title: 'Halaman About & Changelog + Penyempurnaan Layout Studio',
    summary:
      'Menambahkan halaman informasi proyek dan riwayat rilis, serta merapikan tata letak halaman utama agar lebih fokus dalam satu layar.',
    changes: [
      { kind: 'fitur', text: 'Halaman About (/about) dan Changelog (/changelog) beserta navigasi di Header.' },
      { kind: 'peningkatan', text: 'Pemilih Palet Warna (termasuk Custom) dipindahkan ke dalam bar generator sejajar dengan Gaya Visual.' },
      { kind: 'peningkatan', text: 'Layout desktop dikunci pas satu layar dan dipusatkan secara vertikal tanpa scroll halaman.' },
      { kind: 'peningkatan', text: 'Area Filosofi & Kecocokan pada tiap card konsep dapat di-scroll secara mandiri dengan scrollbar tersembunyi.' },
    ],
  },
  {
    version: 'v0.3.0',
    date: '13 Desember 2026',
    title: 'Pembaruan Dependensi & Perbaikan Keamanan',
    summary:
      'Memperbarui paket inti ke rilis terbaru yang stabil dan menutup kerentanan dependensi.',
    changes: [
      { kind: 'keamanan', text: 'Perbaikan kerentanan minimatch melalui npm audit fix (0 vulnerabilities).' },
      { kind: 'peningkatan', text: 'Update Next.js (16.5.3), React (19.3.1), Tailwind CSS (4.3.5), @google/genai, @anthropic-ai/sdk, dan lucide-react.' },
    ],
  },
  {
    version: 'v0.2.0',
    date: '1 Desember 2026',
    title: 'Auto-Fallback Model Gemini & Penanganan Timeout',
    summary:
      'Meningkatkan keandalan endpoint AI saat model utama mengalami lonjakan trafik (503) atau respons lambat (504).',
    changes: [
      { kind: 'fitur', text: 'Auto-fallback berurutan untuk Gemini: gemini-3.8-flash → gemini-3.6-flash → gemini-3.5-flash saat terjadi 503/429/timeout.' },
      { kind: 'peningkatan', text: 'Konfigurasi thinkingLevel: LOW dan batas timeout per percobaan (22 dtk) agar respons jauh lebih cepat di dalam batas 60 dtk Vercel.' },
      { kind: 'perbaikan', text: 'Pesan error di UI kini membedakan server sibuk (503), kuota habis (429), API key tidak valid, dan timeout (504).' },
    ],
  },
  {
    version: 'v0.1.1',
    date: '29 November 2026',
    title: 'Aset Brand Resmi & Default Model Gemini 3.8 Flash',
    summary:
      'Melengkapi identitas visual aplikasi dengan ikon resmi Modular Stack serta memperbarui model default Gemini.',
    changes: [
      { kind: 'fitur', text: 'Favicon (icon.svg), Apple Touch Icon, OG Image, dan paket aset brand SVG/PNG siap pakai.' },
      { kind: 'perbaikan', text: 'Mengganti model default Gemini ke gemini-3.8-flash untuk mengatasi error 404/502 pada akun baru.' },
    ],
  },
  {
    version: 'v0.1.0',
    date: '29 November 2026',
    title: 'Rilis Awal VektorKit AI',
    summary:
      'Peluncuran pertama generator logo vektor SVG berbasis AI dengan alur lengkap Generate → Edit → Uji → Ekspor.',
    changes: [
      { kind: 'fitur', text: 'Generate 3 konsep logo vektor SVG sekaligus lengkap dengan filosofi & kecocokan dalam Bahasa Indonesia.' },
      { kind: 'fitur', text: 'Studio Editor real-time: atur warna, wordmark, ukuran ikon, latar App Icon, AI Refine dengan Undo, dan editor kode SVG mentah.' },
      { kind: 'fitur', text: 'Uji keterbacaan ukuran kecil (16px favicon, 32px app icon, 64px badge) pada tema gelap & terang.' },
      { kind: 'fitur', text: 'Ekspor sekali klik ke Icon SVG, Full SVG, dan komponen React JSX, ditambah Mode Demo tanpa API key.' },
      { kind: 'keamanan', text: 'Sanitizer SVG berbasis allowlist di server dan klien untuk mencegah XSS/tag berbahaya.' },
    ],
  },
];
