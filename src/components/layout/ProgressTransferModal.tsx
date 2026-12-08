import { useRef, useState } from 'react';
import { Download, Upload, X } from 'lucide-react';
import type { StudyProgressStore } from '../../types/study';
import {
  exportProgressJson,
  parseImportedProgressJson,
} from '../../lib/storage';

interface ProgressTransferModalProps {
  open: boolean;
  onClose: () => void;
  store: StudyProgressStore;
  onImport: (next: StudyProgressStore) => void;
  onResetAll: () => void;
}

export function ProgressTransferModal({
  open,
  onClose,
  store,
  onImport,
  onResetAll,
}: ProgressTransferModalProps) {
  const [pasteText, setPasteText] = useState('');
  const [feedback, setFeedback] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const handleDownload = () => {
    const json = exportProgressJson(store);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ct-study-progress-${dateStamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ kind: 'ok', text: 'Exported JSON progress file.' });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportProgressJson(store));
      setFeedback({ kind: 'ok', text: 'Copied progress JSON to clipboard.' });
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Clipboard access blocked. Use Download JSON instead.',
      });
    }
  };

  const applyImportText = (raw: string) => {
    const res = parseImportedProgressJson(raw);
    if (!res.ok) {
      setFeedback({ kind: 'err', text: res.error });
      return;
    }
    onImport(res.store);
    setPasteText('');
    setFeedback({
      kind: 'ok',
      text: 'Progress imported and saved to localStorage on this device.',
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        applyImportText(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const trackedTopics = Object.keys(store.topicProgress).length;
  const trackedItems = Object.keys(store.itemReviews).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="transfer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="transfer-modal-title"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Sync Progress Across Devices
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Stored locally · {trackedTopics} topics tracked · {trackedItems} review items
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sync dialog"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Export for MacBook, iPad, or iPhone
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              Download JSON
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Copy JSON
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Import Backup
          </h3>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Upload className="h-4 w-4" />
            Choose JSON file
          </button>

          <div className="space-y-2">
            <label
              htmlFor="paste-json"
              className="block text-xs text-slate-500 dark:text-slate-400"
            >
              Or paste exported JSON directly
            </label>
            <textarea
              id="paste-json"
              rows={3}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"app":"ovgu-ct-study-companion","data":{...}}'
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 font-mono text-xs text-slate-900 dark:text-slate-100"
            />
            <button
              type="button"
              disabled={!pasteText.trim()}
              onClick={() => applyImportText(pasteText)}
              className="min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Restore from pasted JSON
            </button>
          </div>
        </div>

        {feedback && (
          <p
            className={`text-xs font-medium ${
              feedback.kind === 'ok'
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {feedback.text}
          </p>
        )}

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline"
            >
              Reset all local progress
            </button>
          ) : (
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-600 dark:text-slate-300">
                Clear all ratings and drafts?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setFeedback({ kind: 'ok', text: 'Local progress reset.' });
                }}
                className="font-semibold text-rose-700 dark:text-rose-400 hover:underline"
              >
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-500 hover:underline"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
