import type { ConfidenceRating } from '../../types/study';

interface ConfidencePickerProps {
  value: ConfidenceRating | null;
  onChange: (rating: ConfidenceRating) => void;
  label?: string;
  compact?: boolean;
}

const LEVELS: { value: ConfidenceRating; short: string; label: string }[] = [
  { value: 1, short: '1', label: '1 · Guessing' },
  { value: 2, short: '2', label: '2 · Shaky' },
  { value: 3, short: '3', label: '3 · Partial' },
  { value: 4, short: '4', label: '4 · Solid' },
  { value: 5, short: '5', label: '5 · Exam-ready' },
];

export function ConfidencePicker({
  value,
  onChange,
  label = 'Confidence rating (drives review spacing)',
  compact = false,
}: ConfidencePickerProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</p>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex flex-wrap items-center gap-1.5"
      >
        {LEVELS.map((lvl) => {
          const active = value === lvl.value;
          return (
            <button
              key={lvl.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(lvl.value)}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap tabular-nums ${
                active
                  ? 'bg-sky-700 border-sky-700 text-white dark:bg-sky-500 dark:border-sky-500 dark:text-slate-950'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {compact ? lvl.short : lvl.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
