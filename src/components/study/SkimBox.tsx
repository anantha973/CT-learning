import type { SkimBoxData, TopicAccent } from '../../types/study';
import { TOPIC_ACCENT_STYLES } from '../../content/curriculum';
import { RichText } from './MathFormula';

interface SkimBoxProps {
  data: SkimBoxData;
  accent: TopicAccent;
  skimMinutes: number;
  skimmed: boolean;
  onToggleSkimmed: () => void;
}

export function SkimBox({
  data,
  accent,
  skimMinutes,
  skimmed,
  onToggleSkimmed,
}: SkimBoxProps) {
  const styles = TOPIC_ACCENT_STYLES[accent];

  return (
    <section
      id="skim-box"
      aria-labelledby="skim-box-heading"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 print-break-inside-avoid"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <p className={`text-xs font-medium ${styles.text}`}>
            60-Second Skim · Estimated {skimMinutes} min
          </p>
          <h2
            id="skim-box-heading"
            className="mt-1 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Core Takeaways
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleSkimmed}
          className={`no-print min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
            skimmed
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
              : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          {skimmed ? 'Marked as skimmed' : 'Mark Pass 1 skimmed'}
        </button>
      </div>

      <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
        {data.bullets.map((b, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
            <span>
              <RichText text={b.text} />{' '}
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {b.sourceTag}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Three Must-Remember Exam Facts
        </h3>
        <ol className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
          {data.mustRemember.map((fact, idx) => (
            <li key={idx} className="flex items-baseline gap-3">
              <span className={`font-mono text-xs font-semibold tabular-nums ${styles.text}`}>
                0{idx + 1}.
              </span>
              <span>
                <RichText text={fact.text} />{' '}
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {fact.sourceTag}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
