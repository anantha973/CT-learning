import { useEffect, useState, type ReactNode } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import type { FlowStep } from '../../types/study';
import { RichText } from './MathFormula';

interface FlowAnimationProps {
  title: string;
  steps: FlowStep[];
  whatToNotice?: string;
  examTakeaway?: string;
  renderDiagram?: (activeStepIndex: number) => ReactNode;
}

export function FlowAnimation({
  title,
  steps,
  whatToNotice,
  examTakeaway,
  renderDiagram,
}: FlowAnimationProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slowMode, setSlowMode] = useState(false);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const intervalMs = slowMode ? 3200 : 1800;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, slowMode, steps.length]);

  const handleStep = () => {
    setPlaying(false);
    setActiveIndex((prev) => (prev + 1) % Math.max(1, steps.length));
  };

  const handleReset = () => {
    setPlaying(false);
    setActiveIndex(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPlaying(false);
      setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPlaying(false);
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const currentStep = steps[activeIndex];

  return (
    <section
      id="diagram-flow"
      aria-labelledby="diagram-flow-heading"
      onKeyDown={handleKeyDown}
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden print-break-inside-avoid"
    >
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            id="diagram-flow-heading"
            className="text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            <RichText text={title} />
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Step {Math.min(activeIndex + 1, steps.length)} of {steps.length} · Use ← / → or
            controls
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!playing && activeIndex === steps.length - 1) setActiveIndex(0);
              setPlaying((p) => !p);
            }}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={handleStep}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <StepForward className="h-4 w-4" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => setSlowMode((s) => !s)}
            className="min-h-[40px] px-3 py-2 text-xs font-mono font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            {slowMode ? '0.6x' : '1.0x'}
          </button>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {renderDiagram && (
          <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 overflow-x-auto">
            {renderDiagram(activeIndex)}
          </div>
        )}

        <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveIndex(idx);
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`w-full h-full text-left rounded-lg border p-3 transition-colors ${
                    isCurrent
                      ? 'border-sky-600 dark:border-sky-400 bg-sky-50/70 dark:bg-sky-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tabular-nums text-sky-700 dark:text-sky-400">
                      0{idx + 1}
                    </span>
                    {step.sourceTag && (
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {step.sourceTag}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    <RichText text={step.title} />
                  </p>
                </button>
              </li>
            );
          })}
        </ol>

        {currentStep && (
          <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              <RichText text={currentStep.title} />:{' '}
            </span>
            <RichText text={currentStep.description} />
          </div>
        )}
      </div>

      {(whatToNotice || examTakeaway) && (
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 grid gap-4 md:grid-cols-2 text-sm bg-slate-50/40 dark:bg-slate-950/30">
          {whatToNotice && (
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                What to notice
              </p>
              <p className="mt-1 text-slate-800 dark:text-slate-200 leading-relaxed">
                <RichText text={whatToNotice} />
              </p>
            </div>
          )}
          {examTakeaway && (
            <div>
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                What this teaches for the exam
              </p>
              <p className="mt-1 text-slate-800 dark:text-slate-200 leading-relaxed">
                <RichText text={examTakeaway} />
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
