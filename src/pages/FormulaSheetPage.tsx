import { Printer } from 'lucide-react';
import { FORMULA_ENTRIES } from '../content/formulas';
import { getTopicMeta } from '../content/curriculum';
import { navigateTo } from '../lib/router';

export function FormulaSheetPage() {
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
            Every formula copied verbatim from the OvGU lecture slides with source tags,
            variable definitions, and qualitative exam takeaways (cause-and-effect).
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

      {FORMULA_ENTRIES.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Formula sheet ready to be populated
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            This sheet is intentionally empty in the foundation shell. Per Rule 2 of{' '}
            <code className="font-mono text-xs">STUDY_SPEC.md</code>, formulas are only
            added verbatim from the uploaded lecture slides with exact{' '}
            <code className="font-mono text-xs">[Lx sy]</code> tags.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {FORMULA_ENTRIES.map((f) => {
            const topic = getTopicMeta(f.topicId);
            return (
              <article
                key={f.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 print-break-inside-avoid"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {f.name}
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

                <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 font-mono text-base text-slate-900 dark:text-slate-100 overflow-x-auto">
                  {f.expression}
                </div>

                <dl className="grid gap-2 sm:grid-cols-2 text-sm">
                  {f.variables.map((v, i) => (
                    <div key={i} className="flex items-baseline gap-2">
                      <dt className="font-mono font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                        {v.symbol}
                      </dt>
                      <dd className="text-slate-600 dark:text-slate-400">
                        {v.meaning}
                        {v.unit ? ` (${v.unit})` : ''}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Exam takeaway:{' '}
                  </span>
                  {f.examTakeaway}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
