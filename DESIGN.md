# Desain VektorKit AI

File Figma: https://www.figma.com/design/N3zRO5ee51Mt3Ai0748xo3

## Prinsip

1. **Logo adalah tokoh utamanya.** Satu kanvas besar untuk konsep terpilih, bukan tiga kartu kecil.
2. **Antarmuka netral.** Abu-abu grafit tanpa tint, supaya warna logo terbaca jujur. Warna `signal` hanya untuk pilihan aktif dan aksi utama.
3. **Satu set aksi.** Varian yang tampil di kanvas (logo lengkap atau ikon) adalah yang disalin dan diunduh.
4. **Uji di dua latar sekaligus.** 16, 32, dan 64px selalu tampil di terang dan gelap.

## Warna

Didefinisikan di `src/app/globals.css`, dipakai lewat kelas Tailwind (`bg-canvas`, `border-line`, `text-ink-2`, dst.).

| Token | Terang | Gelap | Untuk |
| --- | --- | --- | --- |
| `canvas` | `#e9ebee` | `#141518` | latar halaman dan kanvas |
| `panel` | `#ffffff` | `#1c1e22` | panel, kartu, modal |
| `line` | `#d3d7dd` | `#34373e` | garis tepi |
| `ink` | `#16181d` | `#eceef1` | teks utama |
| `ink-2` | `#565d69` | `#a3a9b4` | teks pendukung |
| `signal` | `#4f46e5` | `#a5b4fc` | pilihan aktif, aksi utama, fokus |

Palet logo (Indigo, Emerald, Mono, Amber, Kustom) terpisah dari warna antarmuka, lihat `src/data/palettes.ts`.

## Tipografi

- **Plus Jakarta Sans 800**: nama produk dan judul halaman (26px).
- **Inter**: semua teks antarmuka. 14px isi, 14px semibold judul bagian, 12px pendukung.
- **JetBrains Mono**: kode dan angka ukuran.

## Ruang dan bentuk

- Kelipatan 4px. Jarak antarbagian 24px, di dalam panel 12px.
- Radius 8px untuk panel dan kontrol. Kedalaman lewat garis tepi, bukan bayangan.

## Komponen

Kontrol memakai `velune-ui` dengan tema `makeTheme` (sharp, compact, tanpa blur). Buatan sendiri hanya yang khusus produk: pemilih konsep, kanvas dengan kotak seleksi, pemilih palet, dan uji ukuran.

## Tata letak

- **≥1024px**: brief 320px di kiri (menempel), area kerja di kanan.
- **<1024px**: satu kolom. Saat membuat konsep, halaman menggulir ke hasilnya. Di Studio, pratinjau menempel di atas.
