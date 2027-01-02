# VektorKit AI

Pembuat logo vektor SVG berbasis AI dengan alur **Generate → Edit → Uji → Ekspor**.

- **Generate**: 3 konsep logo SVG (`viewBox="0 0 64 64"`) lengkap dengan filosofi & kecocokan penggunaan (Bahasa Indonesia).
- **Studio Editor**: ubah warna (color picker), wordmark (font, split warna, letter-spacing, ukuran ikon, latar App Icon), **AI Refine** dengan Undo, dan edit kode SVG mentah.
- **Uji keterbacaan**: preview 16, 32, dan 64px di latar terang dan gelap sekaligus.
- **Ekspor**: copy/download `.svg` (ikon & full lockup) dan komponen **React JSX**.

Panduan desain (token, tipografi, tata letak): [DESIGN.md](DESIGN.md).

Stack: Next.js (App Router) · TypeScript · Tailwind CSS · lucide-react · `@google/genai` / `@anthropic-ai/sdk`.

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi GEMINI_API_KEY atau ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

Tanpa API key, aplikasi berjalan dalam **Mode Demo** (konsep contoh bawaan + revisi sederhana berbasis kata kunci) sehingga seluruh UI tetap bisa dicoba.

### Variabel lingkungan

| Variabel | Keterangan |
| --- | --- |
| `GEMINI_API_KEY` | Key Google Gemini (default model `gemini-3.8-flash`, ubah via `GEMINI_MODEL`) |
| `ANTHROPIC_API_KEY` | Key Anthropic (default model `claude-sonnet-5-5`, ubah via `ANTHROPIC_MODEL`) |
| `AI_PROVIDER` | Opsional: `gemini` atau `anthropic` bila kedua key terisi |

API key hanya dipakai di server (Route Handler `/api/generate` & `/api/refine`) dan tidak pernah dikirim ke klien.

## Arsitektur singkat

- **Token warna**: AI wajib memakai `{{PRIMARY}}`, `{{ACCENT}}`, `{{MUTED}}`; `renderThemedSvg()` (`src/lib/svgBuilder.ts`) menggantinya sesuai palet, override warna, dan tema aktif. Hex permanen dari AI otomatis dipetakan ke token.
- **Keamanan**: `src/lib/sanitizeSvg.ts` adalah sanitizer *allowlist* (tag & atribut) yang menolak `<script>`, `<foreignObject>`, `on*`, `href`, `style`, `javascript:`, dan `url()` eksternal. Dipakai di server (output AI), di Studio (kode mentah), dan saat memuat data dari `localStorage`.
- **Persistensi**: proyek terakhir, palet, dan tema disimpan di `localStorage`.

## Aset brand

Logo VektorKit AI (Modular Stack) tersedia di folder `brand/`:

| File | Kegunaan |
| --- | --- |
| `vektorkit-icon.svg` | Ikon saja (transparan) |
| `vektorkit-icon-badge.svg` | Ikon dengan latar gelap membulat (app icon) |
| `vektorkit-logo-dark.svg` / `vektorkit-logo-light.svg` | Logo lengkap + wordmark untuk latar gelap/terang |
| `vektorkit-icon-512.png`, `vektorkit-icon-badge-512.png`, `vektorkit-icon-badge-192.png` | Versi PNG |
| `apple-touch-icon-180.png`, `favicon-32.png` | Icon iOS & browser |
| `og-image-1200x630.png` | Gambar preview saat link dibagikan |

Favicon aplikasi dilayani otomatis dari `src/app/icon.svg` dan `src/app/apple-icon.png`. SVG logo lengkap memakai font Plus Jakarta Sans; gunakan PNG atau konversi teks ke path bila font tidak terpasang.

## Struktur

```
src/app/api/{generate,refine}/route.ts   Endpoint AI (validasi, sanitasi, fallback mock)
src/lib/                                  aiClient, sanitizeSvg, svgBuilder, exports, downloadSvg, mock
src/components/                           Header, PromptGeneratorBar, ConceptStage, PaletteSwitcher, StudioEditorModal, CodeViewerModal, Toast
src/data/, src/types/                     Palet, gaya, konsep awal, tipe
src/app/icon.svg, apple-icon.png          Favicon & icon aplikasi
brand/                                    Aset logo siap unduh
```

## Skrip

```bash
npm run lint
npm run build
npm run start
```

## Deploy ke Vercel

1. Push repo ke GitHub, lalu **Import Project** di [vercel.com/new](https://vercel.com/new).
2. Tambahkan environment variable (`GEMINI_API_KEY` dan/atau `ANTHROPIC_API_KEY`) di *Project Settings → Environment Variables*.
3. Framework terdeteksi otomatis sebagai Next.js (tidak perlu mengubah Build Command). Jika ingin situs bisa dibuka publik, nonaktifkan *Deployment Protection* (SSO) di *Project Settings*.
4. Deploy. Route AI berjalan sebagai Serverless Function dengan `maxDuration = 60`.

> Catatan: SVG *full lockup* memakai elemen `<text>`; pasang font wordmark yang dipilih (atau konversi teks ke path) bila SVG dipakai di luar browser.
