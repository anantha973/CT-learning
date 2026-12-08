import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { TimerSettings } from '../../types/study';

interface FocusTimerProps {
  settings: TimerSettings;
  onUpdateSettings: (next: TimerSettings) => void;
}

export function FocusTimer({ settings, onUpdateSettings }: FocusTimerProps) {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(settings.focusMinutes * 60);
  const [running, setRunning] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  // Sync remaining time when settings change while paused at full duration
  useEffect(() => {
    if (!running) {
      setSecondsLeft(
        (mode === 'focus' ? settings.focusMinutes : settings.breakMinutes) * 60
      );
    }
  }, [settings.focusMinutes, settings.breakMinutes, mode, running]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const nextMode = mode === 'focus' ? 'break' : 'focus';
          setMode(nextMode);
          setRunning(false);
          return (
            (nextMode === 'focus' ? settings.focusMinutes : settings.breakMinutes) * 60
          );
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, settings.focusMinutes, settings.breakMinutes]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(
      (mode === 'focus' ? settings.focusMinutes : settings.breakMinutes) * 60
    );
  };

  const switchMode = (nextMode: 'focus' | 'break') => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(
      (nextMode === 'focus' ? settings.focusMinutes : settings.breakMinutes) * 60
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-xs">
          <button
            type="button"
            onClick={() => switchMode('focus')}
            className={`px-2 py-1 rounded font-medium transition-colors whitespace-nowrap ${
              mode === 'focus'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-2xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Focus
          </button>
          <button
            type="button"
            onClick={() => switchMode('break')}
            className={`px-2 py-1 rounded font-medium transition-colors whitespace-nowrap ${
              mode === 'break'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-2xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Break
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowConfig((s) => !s)}
          aria-label="Adjust timer intervals"
          aria-expanded={showConfig}
          className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-100"
          aria-live="off"
        >
          {mins}:{secs}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'Pause focus timer' : 'Start focus timer'}
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 text-xs font-medium transition-colors"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset focus timer"
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {showConfig && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs">
          <label className="space-y-1">
            <span className="text-slate-500 dark:text-slate-400 block">Focus (min)</span>
            <input
              type="number"
              min={5}
              max={90}
              value={settings.focusMinutes}
              onChange={(e) => {
                const v = Math.min(90, Math.max(5, Number(e.target.value) || 25));
                onUpdateSettings({ ...settings, focusMinutes: v });
              }}
              className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 font-mono tabular-nums text-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slate-500 dark:text-slate-400 block">Break (min)</span>
            <input
              type="number"
              min={1}
              max={30}
              value={settings.breakMinutes}
              onChange={(e) => {
                const v = Math.min(30, Math.max(1, Number(e.target.value) || 5));
                onUpdateSettings({ ...settings, breakMinutes: v });
              }}
              className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 font-mono tabular-nums text-slate-900 dark:text-slate-100"
            />
          </label>
        </div>
      )}
    </div>
  );
}
