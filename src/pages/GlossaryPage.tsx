import { useMemo, useState } from 'react';
import { GLOSSARY_ENTRIES } from '../content/glossary';
import { getTopicMeta, TOPICS_META } from '../content/curriculum';
import { navigateTo } from '../lib/router';
import { RichText } from '../components/study/MathFormula';

export function GlossaryPage() {
  const [filter, setFilter] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');

  const orderedTopics = useMemo(
    () => [...TOPICS_META].sort((a, b) => a.order - b.order),
    []
  );

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const sorted = [...GLOSSARY_ENTRIES].sort((a, b) => a.term.localeCompare(b.term));
    return sorted.filter((g) => {
      if (selectedTopicId !== 'all' && g.topicId !== selectedTopicId) return false;
      if (!q) return true;
      return (
        g.term.toLowerCase().includes(q) ||
        (g.germanTerm && g.germanTerm.toLowerCase().includes(q)) ||
        g.definition.toLowerCase().includes(q) ||
        g.sourceTag.toLowerCase().includes(q)
      );
    });
  }, [filter, selectedTopicId]);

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
          from the OvGU lecture slides and tutorials, each linked back to its topic page.
        </p>
      </header>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter terms, German equivalents, definitions, or slide tags..."
              className="w-full sm:max-w-md min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
            <select
              aria-label="Filter glossary by topic"
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Topics ({GLOSSARY_ENTRIES.length})</option>
              {orderedTopics.map((t) => {
                const count = GLOSSARY_ENTRIES.filter((g) => g.topicId === t.id).length;
                return (
                  <option key={t.id} value={t.id}>
                    {String(t.order).padStart(2, '0')}. {t.shortTitle} ({count})
                  </option>
                );
              })}
            </select>
          </div>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {filtered.length} of {GLOSSARY_ENTRIES.length} terms
          </p>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          {filtered.length === 0 ? (
            <div className="p-6 text-sm text-slate-500 dark:text-slate-400">
              No glossary terms match your current search filter.
            </div>
          ) : (
            filtered.map((entry) => {
              const topic = getTopicMeta(entry.topicId);
              return (
                <article key={entry.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      <RichText text={entry.term} />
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
            })
          )}
        </div>
      </div>
    </div>
  );
}
