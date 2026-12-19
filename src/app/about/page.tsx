import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Eye,
  History,
  Lock,
  Palette,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'About — VektorKit AI',
  description:
    'Kenali VektorKit AI: pembuat logo vektor SVG berbasis AI dengan alur Generate, Edit, Uji ukuran kecil, dan Ekspor siap pakai.',
};

const WORKFLOW = [
  {
    icon: Sparkles,
    step: '01 · Generate',
    title: '3 Konsep SVG Sekaligus',
    desc: 'Masukkan nama brand, deskripsi singkat, dan gaya visual. AI menghasilkan 3 konsep logo vektor bersih lengkap dengan filosofi dan kecocokannya.',
  },
  {
    icon: Sliders,
    step: '02 · Edit',
    title: 'Studio Editor Real-Time',
    desc: 'Ubah warna, gaya wordmark, letter-spacing, ukuran ikon, latar App Icon, lakukan revisi lewat AI Refine dengan Undo, atau edit kode SVG langsung.',
  },
  {
    icon: Eye,
    step: '03 · Uji',
    title: 'Uji Keterbacaan Kecil',
    desc: 'Pastikan siluet logo tetap tajam dan mudah dikenali di ukuran 16px (favicon), 32px (app icon), dan 64px (badge) pada tema terang maupun gelap.',
  },
  {
    icon: Code2,
    step: '04 · Ekspor',
    title: 'Siap Pakai di Kode',
    desc: 'Salin atau unduh file .svg (ikon saja maupun full lockup) serta komponen React JSX sekali klik tanpa perlu membersihkan kode secara manual.',
  },
] as const;

const PILLARS = [
  {
    icon: Palette,
    title: 'Token Warna Dinamis',
    desc: 'Setiap SVG menggunakan token {{PRIMARY}}, {{ACCENT}}, dan {{MUTED}} sehingga pergantian palet, tema gelap/terang, atau warna custom terjadi seketika.',
  },
  {
    icon: Lock,
    title: 'Sanitasi SVG Berbasis Allowlist',
    desc: 'Output AI, kode mentah di Studio, dan data tersimpan selalu disanitasi di server & klien—menolak script, event handler, dan tautan eksternal berbahaya.',
  },
  {
    icon: Sparkles,
    title: 'Privasi & Persistensi Lokal',
    desc: 'API key hanya dipakai di sisi server (Route Handler) dan tidak pernah dikirim ke browser. Proyek terakhir dan preferensi tema tersimpan aman di localStorage.',
  },
] as const;

const TECH_STACK = [
  'Next.js (App Router)',
  'TypeScript',
  'Tailwind CSS',
  'Google Gemini',
  'Anthropic Claude',
  'Lucide Icons',
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-8 sm:py-10">
        <section className="space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Tentang Aplikasi
          </div>
          <h1 className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight sm:text-3xl">
            Tentang Vektor<span className="text-indigo-500">Kit</span> AI
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            VektorKit AI membantu developer, indie maker, dan tim produk merancang identitas logo vektor SVG yang bersih dalam hitungan menit—tanpa harus memulai dari kanvas kosong.
          </p>
        </section>

        <section aria-labelledby="alur-heading" className="space-y-4">
          <h2 id="alur-heading" className="font-[family-name:var(--font-jakarta)] text-lg font-bold">
            Alur Kerja
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {WORKFLOW.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-base font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="arsitektur-heading" className="space-y-4">
          <h2 id="arsitektur-heading" className="font-[family-name:var(--font-jakarta)] text-lg font-bold">
            Keamanan &amp; Arsitektur
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="stack-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
        >
          <h2 id="stack-heading" className="font-[family-name:var(--font-jakarta)] text-base font-bold">
            Teknologi yang Digunakan
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <Link
            href="/changelog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            <History className="h-4 w-4" /> Lihat Changelog
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-indigo-500"
          >
            Mulai Merancang <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </main>
    </div>
  );
}
