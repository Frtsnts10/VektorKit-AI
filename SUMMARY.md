# VektorKit AI — Ringkasan

Aplikasi web pembuat logo vektor SVG berbasis AI dengan alur **Generate → Edit → Uji → Ekspor**. Seluruh antarmuka dan teks filosofi logo berbahasa Indonesia.

## Apa yang dibuat

| Area | Isi |
| --- | --- |
| **Generate** | Input nama brand, deskripsi, dan gaya visual (5 pilihan). AI menghasilkan **3 konsep logo SVG** (`viewBox 0 0 64 64`) lengkap dengan judul, filosofi, dan kecocokan penggunaan. Satu konsep ditandai *Rekomendasi*. |
| **Kartu konsep** | Preview *full lockup* (ikon + wordmark) di kanvas dot-grid, strip uji keterbacaan **16 / 32 / 64 px**, aksi salin/unduh SVG dan lihat kode. |
| **Studio Editor** | 3 tab: **Visual & Tipografi** (color picker, font, split warna wordmark, letter-spacing, skala ikon, latar app icon), **AI Refine** (revisi lewat instruksi + chip cepat + Undo), **Kode SVG** (edit mentah, reset ke versi awal). |
| **Tema & palet** | Dark/Light, 4 palet preset (Indigo, Emerald, Mono, Amber) + palet Custom. Semua berubah real-time tanpa generate ulang. |
| **Ekspor** | Salin / unduh `.svg` (ikon dan full lockup) dan komponen **React JSX**. |
| **Mode Demo** | Tanpa API key, aplikasi tetap jalan dengan konsep contoh dan revisi sederhana. |

## Cara kerjanya

- **Sistem token warna:** AI dilarang memakai warna hex permanen. Ia memakai `{{PRIMARY}}`, `{{ACCENT}}`, `{{MUTED}}`, yang diganti oleh `renderThemedSvg()` sesuai palet dan tema aktif. Hex yang tetap lolos dipetakan otomatis ke token.
- **Keamanan SVG:** `sanitizeSvg.ts` berbasis allowlist tag dan atribut. Ia memblokir `<script>`, `<foreignObject>`, `on*`, `href`, `style`, `javascript:`, dan `url()` eksternal. Dipakai di server, di editor kode, dan saat memuat data dari `localStorage`.
- **Backend AI:** Route Handler `/api/generate` dan `/api/refine` memanggil Gemini atau Claude dengan output JSON terstruktur. API key hanya ada di server.
- **Persistensi:** proyek terakhir, palet, dan tema disimpan di `localStorage`.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · lucide-react · `@google/genai` · `@anthropic-ai/sdk` · font Plus Jakarta Sans, Inter, Space Grotesk, JetBrains Mono.

## Struktur singkat

```
src/app/api/{generate,refine}/   Endpoint AI (validasi, sanitasi, fallback mock)
src/lib/                         aiClient, sanitizeSvg, svgBuilder, exports, mock
src/components/                  Header, PromptGeneratorBar, ConceptCard, StudioEditorModal, CodeViewerModal
brand/                           Aset logo VektorKit AI (SVG, PNG, OG image)
```

## Status

- Kode, favicon, aset brand, dan README sudah ada di branch `main` (PR #1–#3 ter-merge).
- Default model Gemini diganti ke `gemini-3.8-flash` setelah `gemini-2.5-flash` ditolak Google untuk akun baru.
- Responsif sudah diuji di 390 / 768 / 1280 px.
- Hasil AI sungguhan belum diuji end-to-end oleh saya, karena butuh API key dan deploy.
- Deploy Vercel: production masih menunggu pengaturan *Branch Tracking* ke `main`, atau promote deployment terbaru.

## Ide fase berikutnya

Export favicon pack (`.zip`), simpan koleksi brand, dan mockup konteks nyata (tab browser, avatar GitHub, navbar).
