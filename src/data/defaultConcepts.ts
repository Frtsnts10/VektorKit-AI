import type { LogoConcept } from '@/types/logo';

export const DEFAULT_BRAND = {
  brandName: 'RakitStack',
  description: 'Platform rekomendasi tech stack untuk developer pemula',
  style: 'modular-isometric' as const,
};

export const DEFAULT_CONCEPTS: LogoConcept[] = [
  {
    id: 'default-1',
    number: 'Konsep 01',
    title: 'Modular Stack',
    recommended: true,
    philosophy:
      'Tiga lapisan isometrik yang bertumpuk melambangkan "stack" teknologi: fondasi, logika, dan antarmuka. Lapisan atas yang solid menjadi fokus, sementara dua lapisan di bawahnya mengisyaratkan struktur yang bisa dirakit ulang.',
    suitability:
      'Sangat cocok untuk favicon dan app icon karena siluetnya jelas di ukuran kecil. Cocok untuk platform edukasi, tools developer, dan dokumentasi teknis.',
    innerSvg:
      '<path d="M32 6 L56 18 L32 30 L8 18 Z" fill="{{PRIMARY}}"/>' +
      '<path d="M8 30 L32 42 L56 30" stroke="{{ACCENT}}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M8 42 L32 54 L56 42" stroke="{{MUTED}}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    history: [],
  },
  {
    id: 'default-2',
    number: 'Konsep 02',
    title: 'Monogram R',
    recommended: false,
    philosophy:
      'Huruf "R" dibangun dari satu garis kontinu bersudut membulat, melambangkan alur belajar yang berkesinambungan. Titik aksen di sudut kanan atas adalah "node" yang menandai langkah berikutnya.',
    suitability:
      'Pas untuk avatar repositori GitHub, ikon aplikasi, dan stempel brand di materi presentasi. Mudah dikenali walau tanpa wordmark.',
    innerSvg:
      '<rect x="4" y="4" width="56" height="56" rx="16" fill="{{MUTED}}" fill-opacity="0.22"/>' +
      '<path d="M20 50 V14 H34 a11 11 0 0 1 0 22 H20 M33 36 L44 50" stroke="{{PRIMARY}}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="48" cy="16" r="5" fill="{{ACCENT}}"/>',
    history: [],
  },
  {
    id: 'default-3',
    number: 'Konsep 03',
    title: 'Bracket Slash',
    recommended: false,
    philosophy:
      'Kurung sudut dan garis miring adalah bahasa universal para developer. Bingkai putus-putus di sekelilingnya menggambarkan "kit" yang modular dan siap dirakit.',
    suitability:
      'Cocok untuk brand komunitas developer, CLI tools, dan blog teknis. Karakter garisnya tegas sehingga tetap terbaca di 16px.',
    innerSvg:
      '<rect x="4" y="4" width="56" height="56" rx="16" stroke="{{MUTED}}" stroke-width="3" stroke-dasharray="4 5"/>' +
      '<path d="M24 22 L14 32 L24 42" stroke="{{PRIMARY}}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M40 22 L50 32 L40 42" stroke="{{PRIMARY}}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M36 18 L28 46" stroke="{{ACCENT}}" stroke-width="6" stroke-linecap="round"/>',
    history: [],
  },
];
