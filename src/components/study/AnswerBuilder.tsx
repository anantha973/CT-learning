import { useState } from 'react';
import { Check, Eye, Lock } from 'lucide-react';
import type { ExamAnswerItem } from '../../types/study';
import { RichText } from './MathFormula';

interface AnswerBuilderProps {
  items: ExamAnswerItem[];
  drafts: Record<string, string>;
  onSaveDraft: (key: string, value: string) => void;
}

type AnswerLength = 'oneSentence' | 'fiveLines' | 'fullParagraph';

function StructuredAnswerBody({ text }: { text: string }) {
  const lines = text.split('\n').filter((line) => line.trim().length > 0);
  const blocks: { kind: 'ol' | 'ul' | 'p'; items: string[] }[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (/^\d+\.\s+/.test(trimmed)) {
      const content = trimmed.replace(/^\d+\.\s+/, '');
      const last = blocks[blocks.length - 1];
      if (last?.kind === 'ol') last.items.push(content);
      else blocks.push({ kind: 'ol', items: [content] });
    } else if (/^[-•]\s+/.test(trimmed)) {
      const content = trimmed.replace(/^[-•]\s+/, '');
      const last = blocks[blocks.length - 1];
      if (last?.kind === 'ul') last.items.push(content);
      else blocks.push({ kind: 'ul', items: [content] });
    } else {
      const last = blocks[blocks.length - 1];
      if (last?.kind === 'p') last.items.push(trimmed);
      else blocks.push({ kind: 'p', items: [trimmed] });
    }
  }

  return (
    <div className="space-y-2.5 text-[15px] leading-[1.7] text-slate-800 dark:text-slate-200 max-w-[70ch]">
      {blocks.map((block, bIdx) => {
        if (block.kind === 'ol') {
          return (
            <ol key={bIdx} className="space-y-1.5 leading-relaxed">
              {block.items.map((item, i) => (
                <li key={i} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400 tabular-nums shrink-0">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ol>
          );
        }
        if (block.kind === 'ul') {
          return (
            <ul
              key={bIdx}
              className="space-y-1.5 pl-5 list-disc marker:text-sky-600 dark:marker:text-sky-400 leading-relaxed"
            >
              {block.items.map((item, i) => (
                <li key={i}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <div key={bIdx} className="space-y-2">
            {block.items.map((line, i) => (
              <p key={i}>
                <RichText text={line} />
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function AnswerBuilder({ items, drafts, onSaveDraft }: AnswerBuilderProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selectedLength, setSelectedLength] = useState<Record<string, AnswerLength>>({});

  return (
    <section
      id="exam-answer-builder"
      aria-labelledby="exam-answer-builder-heading"
      className="space-y-4"
    >
      <div>
        <h2
          id="exam-answer-builder-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Exam Answer Builder
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Write your own structured answer first to unlock the one-sentence, five-line,
          and full-paragraph model answers plus a key-term coverage check.
        </p>
      </div>

      <div className="space-y-5">
        {items.map((item, idx) => {
          const draftKey = `exam:${item.id}`;
          const draft = drafts[draftKey] ?? '';
          const draftLower = draft.toLowerCase();
          const canReveal = draft.trim().length >= 12;
          const isRevealed = Boolean(revealed[item.id]);
          const lengthMode = selectedLength[item.id] ?? 'fiveLines';

          const matchedTerms = item.keyTerms.filter((term) =>
            draftLower.includes(term.toLowerCase())
          );

          return (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 print-break-inside-avoid"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {idx + 1}. <RichText text={item.question} />
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {item.sourceTag}
                </span>
              </div>

              <div className="no-print space-y-2">
                <label
                  htmlFor={`draft-${item.id}`}
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Your attempt (minimum 12 characters to unlock model answer)
                </label>
                <textarea
                  id={`draft-${item.id}`}
                  rows={3}
                  value={draft}
                  onChange={(e) => onSaveDraft(draftKey, e.target.value)}
                  placeholder="Draft key terms, cause-and-effect steps, or definitions..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {draft.trim().length} characters written
                    {isRevealed &&
                      item.keyTerms.length > 0 &&
                      ` · ${matchedTerms.length}/${item.keyTerms.length} key terms matched`}
                  </span>
                  <button
                    type="button"
                    disabled={!canReveal}
                    onClick={() =>
                      setRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      canReveal
                        ? 'bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {canReveal ? <Eye className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    <span>
                      {isRevealed ? 'Hide model answer' : 'Reveal model answer'}
                    </span>
                  </button>
                </div>
              </div>

              <div
                className={`${
                  isRevealed ? 'block' : 'hidden print:block'
                } pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3`}
              >
                <div className="no-print flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 w-fit">
                  {(
                    [
                      ['oneSentence', 'One sentence'],
                      ['fiveLines', 'Five lines'],
                      ['fullParagraph', 'Full paragraph'],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() =>
                        setSelectedLength((prev) => ({ ...prev, [item.id]: mode }))
                      }
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                        lengthMode === mode
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <StructuredAnswerBody text={item[lengthMode]} />

                {item.keyTerms.length > 0 && (
                  <div className="pt-2 text-xs space-y-1">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">
                      Key exam terminology check ({matchedTerms.length}/{item.keyTerms.length}):
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {item.keyTerms.map((term) => {
                        const hit = draftLower.includes(term.toLowerCase());
                        return (
                          <span
                            key={term}
                            className={`inline-flex items-center gap-1 ${
                              hit
                                ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {hit && <Check className="h-3 w-3" aria-hidden="true" />}
                            <RichText text={term} />
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
