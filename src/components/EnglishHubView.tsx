import { useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { EnglishCategory, EnglishResource } from '../types.ts';

interface EnglishHubViewProps {
  resources: EnglishResource[];
}

const CATEGORIES: { id: EnglishCategory; label: string }[] = [
  { id: 'grammar', label: 'Grammar' },
  { id: 'tenses', label: 'Tenses' },
  { id: 'voice', label: 'Active & Passive' },
  { id: 'narration', label: 'Direct & Indirect' },
  { id: 'essays', label: 'Essays' },
  { id: 'letters', label: 'Applications & Letters' },
  { id: 'translation', label: 'Translation' },
  { id: 'vocabulary', label: 'Vocabulary & Synonyms' },
];

export function EnglishHubView({ resources }: EnglishHubViewProps) {
  const [activeCategory, setActiveCategory] = useState<EnglishCategory>('grammar');
  const [revealedExamples, setRevealedExamples] = useState<Record<string, boolean>>({});

  const activeItems = useMemo(
    () => resources.filter((r) => r.category === activeCategory),
    [resources, activeCategory]
  );

  function toggleExample(key: string) {
    setRevealedExamples((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          English Learning Hub
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Master English grammar, 12 tenses, voice transformation, narration, essays, formal applications, translation patterns, and board vocabulary.
        </p>
      </div>

      {/* Category Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === cat.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeItems.map((res) => (
          <article
            key={res.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6"
          >
            <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{res.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {res.summary}
              </p>
            </div>

            <div className="space-y-6">
              {res.sections.map((sec, idx) => (
                <section key={idx} className="space-y-2.5">
                  <h3 className="text-base font-bold text-blue-700 dark:text-blue-400">
                    {sec.heading}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-7 whitespace-pre-line max-w-prose">
                    {sec.body}
                  </p>
                  {sec.rules && sec.rules.length > 0 && (
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 pt-1">
                      {sec.rules.map((r, rIdx) => (
                        <li key={rIdx}>{r}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {res.examples.length > 0 && (
              <section className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Practice Examples &amp; Self-Check
                </h3>
                <div className="grid gap-3">
                  {res.examples.map((ex, eIdx) => {
                    const key = `${res.id}-${eIdx}`;
                    const open = Boolean(revealedExamples[key]);
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {ex.prompt}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleExample(key)}
                            className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                          >
                            {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            {open ? 'Hide Answer' : 'Reveal Answer'}
                          </button>
                        </div>
                        {open && (
                          <div className="pt-1 space-y-1">
                            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                              {ex.result}
                            </p>
                            {ex.note && (
                              <p className="text-xs text-slate-500 dark:text-slate-400">{ex.note}</p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
