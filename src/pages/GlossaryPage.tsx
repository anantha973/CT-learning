import { useMemo, useState } from 'react';
import { GLOSSARY_ENTRIES } from '../content/glossary';
import { getTopicMeta } from '../content/curriculum';
import { navigateTo } from '../lib/router';
import { RichText } from '../components/study/MathFormula';

export function GlossaryPage() {
  const [filter, setFilter] = useState('');

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const sorted = [...GLOSSARY_ENTRIES].sort((a, b) => a.term.localeCompare(b.term));
    if (!q) return sorted;
    return sorted.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        (g.germanTerm && g.germanTerm.toLowerCase().includes(q)) ||
        g.definition.toLowerCase().includes(q)
    );
  }, [filter]);

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Reference · Exact Exam Terminology
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Glossary
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Source-tagged English and German Computed Tomography definitions drawn directly
          from the OvGU lecture slides.
        </p>
      </header>

      {GLOSSARY_ENTRIES.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Glossary ready to be populated
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            This page is intentionally empty in the foundation shell and will fill
            automatically with exact, source-tagged definitions (and German terms where
            known) as lecture PDFs and topic pages are built.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter terms, German equivalents, or definitions..."
            className="w-full max-w-md min-h-[44px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
          />

          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {filtered.map((entry) => {
              const topic = getTopicMeta(entry.topicId);
              return (
                <article key={entry.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {entry.term}
                      {entry.germanTerm && (
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          {' '}
                          · DE: {entry.germanTerm}
                        </span>
                      )}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {topic && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo({ name: 'topic', topicId: topic.id })
                            }
                            className="text-sky-700 dark:text-sky-400 hover:underline"
                          >
                            {topic.shortTitle}
                          </button>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span className="font-mono">{entry.sourceTag}</span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <RichText text={entry.definition} />
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
