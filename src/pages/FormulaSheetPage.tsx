import { useState } from 'react';
import { Printer } from 'lucide-react';
import { FORMULA_ENTRIES } from '../content/formulas';
import { getTopicMeta, TOPICS_META } from '../content/curriculum';
import { navigateTo } from '../lib/router';
import { MathFormula, RichText } from '../components/study/MathFormula';

export function FormulaSheetPage() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');

  const orderedTopics = [...TOPICS_META].sort((a, b) => a.order - b.order);
  const filteredFormulas =
    selectedTopicId === 'all'
      ? FORMULA_ENTRIES
      : FORMULA_ENTRIES.filter((f) => f.topicId === selectedTopicId);

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            Reference · Verbatim Slide Equations
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Formula Sheet
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Every formula copied verbatim from the OvGU lecture slides and tutorials with
            symbol definitions, when it is used, qualitative exam takeaways, and exact source
            tags.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          <Printer className="h-4 w-4" />
          Print Sheet
        </button>
      </header>

      {/* Topic filter bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <span>Filter by topic</span>
          <select
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(e.target.value)}
            className="min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-900 dark:text-slate-100"
          >
            <option value="all">All Topics ({FORMULA_ENTRIES.length} formulas)</option>
            {orderedTopics.map((t) => {
              const count = FORMULA_ENTRIES.filter((f) => f.topicId === t.id).length;
              return (
                <option key={t.id} value={t.id}>
                  {String(t.order).padStart(2, '0')}. {t.shortTitle} ({count})
                </option>
              );
            })}
          </select>
        </label>
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          Showing {filteredFormulas.length} of {FORMULA_ENTRIES.length} equations
        </p>
      </div>

      {filteredFormulas.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            No formulas for this topic
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            This topic is conceptual and historical without standalone symbolic equations on the
            slides. Switch back to All Topics to view the complete formula sheet.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredFormulas.map((f) => {
            const topic = getTopicMeta(f.topicId);
            return (
              <article
                key={f.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 print-break-inside-avoid"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    <RichText text={f.name} />
                  </h2>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    {topic && (
                      <>
                        <button
                          type="button"
                          onClick={() => navigateTo({ name: 'topic', topicId: topic.id })}
                          className="text-sky-700 dark:text-sky-400 hover:underline"
                        >
                          {topic.shortTitle}
                        </button>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="font-mono">{f.sourceTag}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3.5">
                  <MathFormula latex={f.expression} displayMode />
                </div>

                <dl className="grid gap-2 sm:grid-cols-2 text-sm">
                  {f.variables.map((v, i) => (
                    <div key={i} className="flex items-baseline gap-2.5">
                      <dt className="shrink-0 text-slate-900 dark:text-slate-100">
                        <MathFormula latex={v.symbol} />
                      </dt>
                      <dd className="text-slate-600 dark:text-slate-400">
                        <RichText text={v.meaning} />
                        {v.unit ? ` (${v.unit})` : ''}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-sm leading-relaxed">
                  <p className="text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-sky-800 dark:text-sky-300">
                      When it is used:{' '}
                    </span>
                    <RichText text={f.whenUsed} />
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      Exam takeaway:{' '}
                    </span>
                    <RichText text={f.examTakeaway} />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
