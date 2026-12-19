import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, History, Sparkles } from 'lucide-react';
import { Header } from '@/components/Header';
import { CHANGELOG_RELEASES, type ChangeKind } from '@/data/changelog';

export const metadata: Metadata = {
  title: 'Changelog — VektorKit AI',
  description: 'Riwayat rilis, fitur baru, peningkatan, dan perbaikan bug pada VektorKit AI.',
};

const KIND_STYLE: Record<ChangeKind, { label: string; cls: string }> = {
  fitur: {
    label: 'Fitur',
    cls: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
  peningkatan: {
    label: 'Peningkatan',
    cls: 'bg-cyan-500/10 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300',
  },
  perbaikan: {
    label: 'Perbaikan',
    cls: 'bg-amber-500/10 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  },
  keamanan: {
    label: 'Keamanan',
    cls: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
};

export default function ChangelogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-8 sm:py-10">
        <section className="space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
            <History className="h-3.5 w-3.5" />
            Riwayat Perubahan
          </div>
          <h1 className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight sm:text-3xl">
            Changelog
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Catatan pembaruan fitur, penyempurnaan antarmuka, optimasi AI, dan perbaikan keamanan pada VektorKit AI.
          </p>
        </section>

        <section aria-label="Daftar rilis" className="relative space-y-6 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
          {CHANGELOG_RELEASES.map((release, idx) => (
            <article key={release.version} className="relative pl-8">
              <span
                aria-hidden="true"
                className={`absolute left-1.5 top-2 h-3 w-3 rounded-full ring-4 ring-slate-50 dark:ring-slate-950 ${
                  idx === 0 ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              />

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    {release.version}
                  </span>
                  {idx === 0 && (
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      Terbaru
                    </span>
                  )}
                  <time className="text-xs text-slate-500 dark:text-slate-400">{release.date}</time>
                </div>

                <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-base font-bold sm:text-lg">
                  {release.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{release.summary}</p>

                <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {release.changes.map((item, i) => {
                    const meta = KIND_STYLE[item.kind];
                    return (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.cls}`}
                        >
                          {meta.label}
                        </span>
                        <span className="leading-relaxed text-slate-700 dark:text-slate-300">{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            <ArrowLeft className="h-4 w-4" /> Tentang VektorKit AI
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-indigo-500"
          >
            <Sparkles className="h-4 w-4" /> Buka Studio
          </Link>
        </section>
      </main>
    </div>
  );
}
