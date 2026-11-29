import type { VisualStyle } from '@/types/logo';

export const STYLES: { id: VisualStyle; label: string; hint: string }[] = [
  {
    id: 'minimalist-geometric',
    label: 'Minimalist Geometric',
    hint: 'bentuk dasar bersih, sedikit elemen',
  },
  {
    id: 'tech-monogram',
    label: 'Tech Monogram',
    hint: 'inisial brand sebagai simbol',
  },
  {
    id: 'modular-isometric',
    label: 'Modular Isometric',
    hint: 'blok bertumpuk bersudut isometrik',
  },
  {
    id: 'code-developer',
    label: 'Code & Dev',
    hint: 'metafora kode: kurung, terminal, node',
  },
  {
    id: 'abstract-emblem',
    label: 'Abstract Emblem',
    hint: 'lambang abstrak yang ikonik',
  },
];

export const STYLE_IDS = STYLES.map((s) => s.id);

export const EXAMPLES: {
  label: string;
  brandName: string;
  description: string;
  style: VisualStyle;
}[] = [
  {
    label: 'RakitStack',
    brandName: 'RakitStack',
    description: 'Platform rekomendasi tech stack untuk developer pemula',
    style: 'modular-isometric',
  },
  {
    label: 'KodeKilat',
    brandName: 'KodeKilat',
    description: 'Editor kode online ringan dengan kolaborasi real-time',
    style: 'code-developer',
  },
  {
    label: 'TaniPintar',
    brandName: 'TaniPintar',
    description: 'Aplikasi monitoring sensor lahan untuk petani modern',
    style: 'abstract-emblem',
  },
];

export const REFINE_CHIPS = [
  'Lebih minimalis',
  'Sudut lebih bulat',
  'Garis lebih tebal',
  'Tambah aksen dinamis',
];

export const LIMITS = {
  brandName: 40,
  description: 300,
  instruction: 200,
  svg: 8000,
};
