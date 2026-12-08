import type { ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import { RichText } from './MathFormula';

interface SimFrameProps {
  title: string;
  sourceTag: string;
  whatToNotice: string;
  examTakeaway: string;
  beyondSlides?: boolean;
  onReset?: () => void;
  children: ReactNode;
}

export function SimFrame({
  title,
  sourceTag,
  whatToNotice,
  examTakeaway,
  beyondSlides,
  onReset,
  children,
}: SimFrameProps) {
  return (
    <section
      id="interactive-sim"
      aria-labelledby="interactive-sim-heading"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden print-break-inside-avoid"
    >
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="interactive-sim-heading"
            className="text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            <RichText text={title} />
          </h2>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            {beyondSlides && (
              <>
                <span className="font-medium text-amber-700 dark:text-amber-400">
                  Beyond the slides
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-mono">{sourceTag}</span>
          </div>
        </div>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="no-print min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset defaults
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 bg-slate-50/60 dark:bg-slate-950/60">{children}</div>

      <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 grid gap-4 md:grid-cols-2 text-sm">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            What to notice
          </p>
          <p className="mt-1 text-slate-800 dark:text-slate-200 leading-relaxed">
            <RichText text={whatToNotice} />
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
            What this teaches for the exam
          </p>
          <p className="mt-1 text-slate-800 dark:text-slate-200 leading-relaxed">
            <RichText text={examTakeaway} />
          </p>
        </div>
      </div>
    </section>
  );
}
