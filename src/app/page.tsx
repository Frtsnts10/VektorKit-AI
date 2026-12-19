'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { Header } from '@/components/Header';
import { PromptGeneratorBar, type PromptForm } from '@/components/PromptGeneratorBar';
import { ConceptCard, ConceptSkeleton } from '@/components/ConceptCard';
import { CodeViewerModal } from '@/components/CodeViewerModal';
import { StudioEditorModal } from '@/components/StudioEditorModal';
import { Toast, type ToastState } from '@/components/Toast';
import { DEFAULT_BRAND, DEFAULT_CONCEPTS } from '@/data/defaultConcepts';
import { DEFAULT_CUSTOM, getPalette, resolveColors } from '@/data/palettes';
import { defaultWordmark } from '@/lib/svgBuilder';
import { sanitizeSvg } from '@/lib/sanitizeSvg';
import type { ConceptItem, LogoConcept, PaletteId, ThemeMode } from '@/types/logo';

const STORAGE_KEY = 'vektorkit-ai:v1';

function toItems(concepts: LogoConcept[], brandName: string): ConceptItem[] {
  return concepts.map((concept) => ({
    concept,
    wordmark: defaultWordmark(brandName),
    overrides: {},
    originalSvg: concept.innerSvg,
  }));
}

interface Saved {
  items: ConceptItem[];
  form: PromptForm;
  paletteId: PaletteId;
  custom: { primary: string; accent: string };
}

export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [paletteId, setPaletteId] = useState<PaletteId>('indigo');
  const [custom, setCustom] = useState(DEFAULT_CUSTOM);
  const [form, setForm] = useState<PromptForm>(DEFAULT_BRAND);
  const [items, setItems] = useState<ConceptItem[]>(() => toItems(DEFAULT_CONCEPTS, DEFAULT_BRAND.brandName));
  const [loading, setLoading] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [codeId, setCodeId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Muat tema & proyek terakhir dari localStorage (hanya di klien).
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as Partial<Saved>;
        if (Array.isArray(s.items) && s.items.length) {
          // Sanitasi ulang: jangan percaya data localStorage mentah.
          setItems(
            s.items.map((it) => ({
              ...it,
              originalSvg: sanitizeSvg(it.originalSvg),
              concept: {
                ...it.concept,
                innerSvg: sanitizeSvg(it.concept.innerSvg),
                history: (it.concept.history ?? []).map(sanitizeSvg),
              },
            })),
          );
        }
        if (s.form) setForm(s.form);
        if (s.paletteId) setPaletteId(s.paletteId);
        if (s.custom) setCustom(s.custom);
      }
    } catch {
      /* abaikan data rusak */
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, form, paletteId, custom } satisfies Saved));
    } catch {
      /* storage penuh / diblokir */
    }
  }, [hydrated, items, form, paletteId, custom]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('vk-theme', next);
    } catch {
      /* abaikan */
    }
  };

  const notify = useCallback((message: string, kind: 'success' | 'error' = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, kind });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const palette = useMemo(() => getPalette(paletteId, custom), [paletteId, custom]);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Generate gagal.');
      setItems(toItems(data.concepts as LogoConcept[], form.brandName.trim()));
      setDemoMode(Boolean(data.mock));
      notify(data.mock ? 'Mode Demo: API key belum diatur' : '3 konsep baru siap!');
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Generate gagal.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateItem = (next: ConceptItem) =>
    setItems((list) => list.map((it) => (it.concept.id === next.concept.id ? next : it)));

  const editing = items.find((i) => i.concept.id === editingId) ?? null;
  const coding = items.find((i) => i.concept.id === codeId) ?? null;

  return (
    <div className="flex min-h-screen flex-col lg:h-dvh lg:overflow-hidden">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-5 lg:min-h-0 lg:justify-center lg:overflow-hidden">
        <section className="shrink-0">
          <h1 className="font-[family-name:var(--font-jakarta)] text-xl font-extrabold tracking-tight sm:text-2xl">
            Rancang identitas vektor dalam hitungan menit
          </h1>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
            Generate dengan AI, edit real-time, uji di ukuran kecil, lalu ekspor SVG/JSX siap pakai.
          </p>
        </section>

        <PromptGeneratorBar
          form={form}
          onChange={setForm}
          onGenerate={generate}
          loading={loading}
          paletteId={paletteId}
          onPalette={setPaletteId}
          custom={custom}
          onCustom={setCustom}
        />

        {demoMode && (
          <div className="flex shrink-0 items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <strong>Mode Demo:</strong> hasil ini contoh bawaan karena <code>GEMINI_API_KEY</code> / <code>ANTHROPIC_API_KEY</code> belum diatur di <code>.env.local</code>.
            </span>
          </div>
        )}

        <section aria-busy={loading} className="grid gap-4 md:grid-cols-2 lg:min-h-0 lg:grid-cols-3">
          {loading
            ? [0, 1, 2].map((i) => <ConceptSkeleton key={i} />)
            : items.map((item) => (
                <ConceptCard
                  key={item.concept.id}
                  item={item}
                  colors={resolveColors(palette, theme, item.overrides)}
                  theme={theme}
                  onEdit={() => setEditingId(item.concept.id)}
                  onCode={() => setCodeId(item.concept.id)}
                  notify={notify}
                />
              ))}
        </section>
      </main>

      {editing && (
        <StudioEditorModal
          item={editing}
          palette={palette}
          theme={theme}
          onChange={updateItem}
          onClose={() => setEditingId(null)}
          notify={notify}
        />
      )}
      {coding && (
        <CodeViewerModal
          item={coding}
          colors={resolveColors(palette, theme, coding.overrides)}
          theme={theme}
          onClose={() => setCodeId(null)}
          notify={notify}
        />
      )}
      <Toast toast={toast} />
    </div>
  );
}
