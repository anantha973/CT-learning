import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FileText,
  Printer,
} from 'lucide-react';
import { TOPIC_ACCENT_STYLES, type TopicAccentStyle } from '../content/curriculum';
import { ALL_TOPICS_DATA } from '../content/topics';
import { FORMULA_ENTRIES } from '../content/formulas';
import { navigateTo } from '../lib/router';
import type {
  ContentBlock,
  HighlightTone,
  TopicAccent,
  TopicData,
} from '../types/study';
import { MathFormula, RichText } from '../components/study/MathFormula';

interface NotesAndCheatSheetsPageProps {
  initialTopicId?: string;
  initialMode?: 'cheatsheets' | 'combined';
}

function getPrintHighlightClasses(
  tone: HighlightTone | undefined,
  theme: TopicAccentStyle
): { box: string; value: string } {
  switch (tone) {
    case 'emerald':
      return {
        box: 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70',
        value: 'text-emerald-800 dark:text-emerald-200',
      };
    case 'amber':
      return {
        box: 'bg-amber-50/70 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/70',
        value: 'text-amber-900 dark:text-amber-200',
      };
    case 'rose':
      return {
        box: 'bg-rose-50/70 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/70',
        value: 'text-rose-800 dark:text-rose-200',
      };
    case 'sky':
      return {
        box: 'bg-sky-50/70 dark:bg-sky-950/35 border-sky-200 dark:border-sky-800/70',
        value: 'text-sky-800 dark:text-sky-200',
      };
    case 'accent':
    default:
      return {
        box: `${theme.bgSubtle} ${theme.chipBorder}`,
        value: theme.text,
      };
  }
}

function PrintableContentBlock({
  block,
  accent = 'sky',
}: {
  block: ContentBlock;
  accent?: TopicAccent;
}) {
  const theme = TOPIC_ACCENT_STYLES[accent];
  const highlightCols =
    block.highlights && block.highlights.length === 2
      ? 'sm:grid-cols-2'
      : block.highlights && block.highlights.length === 3
        ? 'sm:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="space-y-2.5 py-3 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 print-break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`h-1.5 w-1.5 rounded-full shrink-0 ${theme.bar}`}
            aria-hidden="true"
          />
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            <RichText text={block.heading} />
          </h4>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
          {block.sourceTag}
        </span>
      </div>

      {/* Highlights strip */}
      {block.highlights && block.highlights.length > 0 && (
        <div className={`grid gap-2 ${highlightCols} print-break-inside-avoid`}>
          {block.highlights.map((chip, i) => {
            const toneStyle = getPrintHighlightClasses(chip.tone, theme);
            return (
              <div
                key={i}
                className={`rounded-md border px-2.5 py-1.5 space-y-0.5 ${toneStyle.box}`}
              >
                <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  <RichText text={chip.label} />
                </div>
                <div
                  className={`font-mono text-xs sm:text-sm font-semibold tabular-nums ${toneStyle.value}`}
                >
                  <RichText text={chip.value} />
                </div>
                {chip.note && (
                  <div className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                    <RichText text={chip.note} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {block.body && (
        <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <RichText text={block.body} />
        </p>
      )}

      {block.paragraphs?.map((p, i) => (
        <p
          key={i}
          className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300"
        >
          <RichText text={p} />
        </p>
      ))}

      {/* Analogy / Mental model */}
      {block.analogy && (
        <div className="rounded-md bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/60 border-l-2 border-l-indigo-500 dark:border-l-indigo-400 px-3 py-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200 print-break-inside-avoid">
          <span className="font-semibold text-indigo-950 dark:text-indigo-100">
            Mental model — <RichText text={block.analogy.title} />:{' '}
          </span>
          <RichText text={block.analogy.body} />
        </div>
      )}

      {/* Key terms */}
      {block.keyTerms && block.keyTerms.length > 0 && (
        <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 px-3 py-2 space-y-1 print-break-inside-avoid">
          <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            Key terminology
          </p>
          <dl className="grid gap-1.5 sm:grid-cols-2">
            {block.keyTerms.map((kt, i) => (
              <div key={i} className="text-xs leading-snug">
                <dt className="inline font-semibold text-slate-900 dark:text-slate-100">
                  <RichText text={kt.term} />
                  {kt.germanTerm && (
                    <span className={`font-medium ${theme.text}`}>
                      {' '}
                      (DE: <RichText text={kt.germanTerm} />)
                    </span>
                  )}
                </dt>
                {kt.note && (
                  <dd className="inline text-slate-600 dark:text-slate-400">
                    {' — '}
                    <RichText text={kt.note} />
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Mini table */}
      {block.miniTable && (
        <figure className="rounded-md border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-950/60 print-break-inside-avoid">
          {block.miniTable.caption && (
            <figcaption className="px-3 py-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 bg-slate-50/80 dark:bg-slate-900/70 border-b border-slate-200/80 dark:border-slate-800">
              <RichText text={block.miniTable.caption} />
            </figcaption>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                  {block.miniTable.headers.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-2.5 py-1.5 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                    >
                      <RichText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {block.miniTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-2.5 py-1.5 tabular-nums ${
                          cIdx === 0
                            ? 'font-medium text-slate-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      )}

      {/* 2D Matrix walkthrough */}
      {block.matrixWalkthrough && (
        <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2 print-break-inside-avoid">
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            <RichText text={block.matrixWalkthrough.title} />
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {block.matrixWalkthrough.grids.map((grid, gIdx) => {
              const colCount = grid.values[0]?.length ?? 1;
              return (
                <div key={gIdx} className="flex items-center gap-2">
                  <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-2 space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                      <RichText text={grid.label} />
                    </div>
                    <div className="inline-block border-x-2 border-slate-400 dark:border-slate-500 rounded-sm px-1.5 py-1">
                      <div
                        className="grid gap-1"
                        style={{
                          gridTemplateColumns: `repeat(${colCount}, minmax(2.1rem, auto))`,
                        }}
                      >
                        {grid.values.flatMap((row, rIdx) =>
                          row.map((val, cIdx) => (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              className="rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 px-1.5 py-0.5 text-center font-mono text-[11px] font-medium tabular-nums text-slate-900 dark:text-slate-100"
                            >
                              <RichText text={val} />
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                    {grid.caption && (
                      <p className="text-[10px] leading-snug text-slate-600 dark:text-slate-400 max-w-[24ch]">
                        <RichText text={grid.caption} />
                      </p>
                    )}
                  </div>
                  {gIdx < block.matrixWalkthrough!.grids.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {block.bullets && block.bullets.length > 0 && (
        <ul
          className={`list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 ${theme.marker}`}
        >
          {block.bullets.map((b, i) => (
            <li key={i}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      )}

      {block.steps && block.steps.length > 0 && (
        <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {block.steps.map((s, i) => (
            <li key={i}>
              <RichText text={s} />
            </li>
          ))}
        </ol>
      )}

      {block.formula && (
        <div
          className={`rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-l-2 ${theme.rail} px-3 py-2`}
        >
          <MathFormula latex={block.formula} displayMode />
        </div>
      )}

      {block.formulas?.map((eq, i) => (
        <div
          key={i}
          className={`rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-l-2 ${theme.rail} px-3 py-2 space-y-1`}
        >
          {eq.label && (
            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              <RichText text={eq.label} />
            </p>
          )}
          <MathFormula latex={eq.latex} displayMode />
          {eq.caption && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              <RichText text={eq.caption} />
            </p>
          )}
        </div>
      ))}

      {block.clinicalPearl && (
        <p className="rounded-md text-xs bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 border-l-2 border-l-emerald-500 px-3 py-1.5 text-emerald-950 dark:text-emerald-100">
          <span className="font-semibold">Clinical pearl: </span>
          <RichText text={block.clinicalPearl} />
        </p>
      )}

      {block.memoryHook && (
        <p className="rounded-md text-xs bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/60 border-l-2 border-l-amber-500 px-3 py-1.5 text-amber-950 dark:text-amber-100">
          <span className="font-semibold">Memory hook: </span>
          <RichText text={block.memoryHook} />
        </p>
      )}

      {block.examFocus && (
        <p
          className={`rounded-md text-xs ${theme.bgSubtle} border ${theme.border} border-l-2 ${theme.rail} px-3 py-1.5 text-slate-900 dark:text-slate-100`}
        >
          <span className="font-semibold">Exam focus: </span>
          <RichText text={block.examFocus} />
        </p>
      )}

      {block.beyondSlidesNote && (
        <p className="rounded-md text-xs bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 border-l-2 border-l-slate-400 px-3 py-1.5 text-slate-800 dark:text-slate-200">
          <span className="font-semibold">Beyond the slides: </span>
          <RichText text={block.beyondSlidesNote} />
        </p>
      )}

      {block.checkWithLecturer && (
        <p className="rounded-md text-xs bg-rose-50/70 dark:bg-rose-950/35 border border-rose-200/80 dark:border-rose-800/60 border-l-2 border-l-rose-500 px-3 py-1.5 text-rose-950 dark:text-rose-100">
          <span className="font-semibold">Check with lecturer or textbook: </span>
          <RichText text={block.checkWithLecturer} />
        </p>
      )}
    </div>
  );
}

function OnePageCheatSheet({
  topic,
  addPageBreak,
}: {
  topic: TopicData;
  addPageBreak: boolean;
}) {
  const formulas = FORMULA_ENTRIES.filter((f) => f.topicId === topic.meta.id);
  const primaryTable = topic.compareTables?.[0];

  return (
    <article
      className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 ${
        addPageBreak ? 'print-break-after-page' : ''
      }`}
    >
      {/* Compact Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-400">
            One-Page Cheat Sheet · Topic {String(topic.meta.order).padStart(2, '0')} ·{' '}
            {topic.meta.sourceLectures.join(', ')}
          </p>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {topic.meta.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigateTo({ name: 'topic', topicId: topic.meta.id })}
          className="no-print text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline"
        >
          Open Full Topic →
        </button>
      </div>

      {/* 2-Column Top Grid: Must-Remember + High-Yield Summary */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-sky-200 dark:border-sky-900/70 bg-sky-50/50 dark:bg-sky-950/30 p-3.5 space-y-2 print-break-inside-avoid">
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900 dark:text-sky-300">
            3 Must-Remember Facts
          </h3>
          <ol className="list-decimal pl-4 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
            {topic.skimBox.mustRemember.map((item, idx) => (
              <li key={idx}>
                <RichText text={item.text} />{' '}
                <span className="font-mono text-[10px] text-slate-500">
                  {item.sourceTag}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-3.5 space-y-2 print-break-inside-avoid">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Core Points
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs leading-snug text-slate-700 dark:text-slate-300">
            {topic.skimBox.bullets.map((b, idx) => (
              <li key={idx}>
                <RichText text={b.text} />{' '}
                <span className="font-mono text-[10px] text-slate-500">
                  {b.sourceTag}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Key Formulas */}
      {formulas.length > 0 && (
        <div className="space-y-2 print-break-inside-avoid">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Key Slide Equations
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {formulas.map((f) => (
              <div
                key={f.id}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    <RichText text={f.name} />
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 shrink-0">
                    {f.sourceTag}
                  </span>
                </div>
                <div className="overflow-x-auto py-0.5 text-xs">
                  <MathFormula latex={f.expression} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Terms (EN / DE) */}
      <div className="space-y-2 print-break-inside-avoid">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Key Concepts &amp; Definitions
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {topic.concepts.map((c) => (
            <div
              key={c.id}
              className="rounded-lg border border-slate-200/80 dark:border-slate-800 px-3 py-2 text-xs leading-snug"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  <RichText text={c.name} />
                  {c.germanTerm && (
                    <span className="font-normal text-slate-500">
                      {' '}
                      ({c.germanTerm})
                    </span>
                  )}
                </span>
                <span className="font-mono text-[10px] text-slate-500 shrink-0">
                  {c.sourceTags[0]}
                </span>
              </div>
              <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                <RichText text={c.definition} />
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Comparison & Exam Traps */}
      <div className="grid gap-4 md:grid-cols-2">
        {primaryTable && (
          <div className="space-y-1.5 print-break-inside-avoid">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <RichText text={primaryTable.title} />
            </h3>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-[11px] text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    <th className="px-2 py-1.5 font-semibold text-slate-700 dark:text-slate-300">
                      Criterion
                    </th>
                    {primaryTable.columns.map((col, idx) => (
                      <th
                        key={idx}
                        className="px-2 py-1.5 font-semibold text-slate-700 dark:text-slate-300"
                      >
                        <RichText text={col} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {primaryTable.rows.slice(0, 4).map((row, rIdx) => (
                    <tr key={rIdx}>
                      <td className="px-2 py-1.5 font-medium text-slate-900 dark:text-slate-100">
                        <RichText text={row.criterion} />
                      </td>
                      {row.values.map((val, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-2 py-1.5 text-slate-600 dark:text-slate-400"
                        >
                          <RichText text={val} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {topic.commonMistakes && topic.commonMistakes.length > 0 && (
          <div className="space-y-1.5 print-break-inside-avoid">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
              Exam Traps to Avoid
            </h3>
            <ul className="space-y-1.5 text-xs">
              {topic.commonMistakes.slice(0, 3).map((m) => (
                <li
                  key={m.id}
                  className="rounded-lg border border-rose-200/70 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 px-3 py-1.5"
                >
                  <p className="font-medium text-rose-800 dark:text-rose-300">
                    Trap: <RichText text={m.misconception} />
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    Fix: <RichText text={m.correction} />{' '}
                    <span className="font-mono text-[10px] text-slate-500">
                      {m.sourceTag}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

export function NotesAndCheatSheetsPage({
  initialTopicId,
  initialMode,
}: NotesAndCheatSheetsPageProps) {
  const orderedTopics = useMemo(
    () => [...ALL_TOPICS_DATA].sort((a, b) => a.meta.order - b.meta.order),
    []
  );

  const [mode, setMode] = useState<'cheatsheets' | 'combined'>(
    initialMode ?? 'cheatsheets'
  );
  const [selectedCheatTopic, setSelectedCheatTopic] = useState<string>(
    initialTopicId ?? 'all'
  );
  const [selectedCombinedIds, setSelectedCombinedIds] = useState<string[]>(() =>
    orderedTopics.map((t) => t.meta.id)
  );

  useEffect(() => {
    if (initialMode) setMode(initialMode);
    if (initialTopicId) setSelectedCheatTopic(initialTopicId);
  }, [initialMode, initialTopicId]);

  const cheatSheetTopics = useMemo(() => {
    if (selectedCheatTopic === 'all') return orderedTopics;
    const match = orderedTopics.find((t) => t.meta.id === selectedCheatTopic);
    return match ? [match] : orderedTopics;
  }, [orderedTopics, selectedCheatTopic]);

  const combinedTopics = useMemo(
    () => orderedTopics.filter((t) => selectedCombinedIds.includes(t.meta.id)),
    [orderedTopics, selectedCombinedIds]
  );

  const toggleCombinedTopic = (id: string) => {
    setSelectedCombinedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            Print-Ready Study Pack · All 8 Topics
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Cheat Sheets &amp; Combined Notes
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Switch between dense one-page revision sheets per topic and a full printable
            combined notes packet covering every layer, formula, comparison table, and model
            exam answer.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 whitespace-nowrap"
        >
          <Printer className="h-4 w-4" />
          Print / Save PDF
        </button>
      </header>

      {/* Mode Switcher */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setMode('cheatsheets')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
              mode === 'cheatsheets'
                ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            One-Page Cheat Sheets
          </button>
          <button
            type="button"
            onClick={() => setMode('combined')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
              mode === 'combined'
                ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Combined Full Notes
          </button>
        </div>

        {mode === 'cheatsheets' && (
          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span>Sheet</span>
            <select
              value={selectedCheatTopic}
              onChange={(e) => setSelectedCheatTopic(e.target.value)}
              className="min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-900 dark:text-slate-100"
            >
              <option value="all">All 8 Topics (8 separate printed pages)</option>
              {orderedTopics.map((t) => (
                <option key={t.meta.id} value={t.meta.id}>
                  {String(t.meta.order).padStart(2, '0')}. {t.meta.shortTitle}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Mode 1: One-Page Cheat Sheets */}
      {mode === 'cheatsheets' && (
        <div className="space-y-6">
          {cheatSheetTopics.map((topic, idx) => (
            <OnePageCheatSheet
              key={topic.meta.id}
              topic={topic}
              addPageBreak={idx < cheatSheetTopics.length - 1}
            />
          ))}
        </div>
      )}

      {/* Mode 2: Combined Printable Notes */}
      {mode === 'combined' && (
        <div className="space-y-8">
          {/* Topic Selector */}
          <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Select topics to include in the combined printable notes ({combinedTopics.length}/8)
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCombinedIds(orderedTopics.map((t) => t.meta.id))
                  }
                  className="text-sky-700 dark:text-sky-400 hover:underline"
                >
                  All 8
                </button>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCombinedIds(
                      orderedTopics.slice(0, 4).map((t) => t.meta.id)
                    )
                  }
                  className="text-sky-700 dark:text-sky-400 hover:underline"
                >
                  Lecture 1 (1–4)
                </button>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCombinedIds(
                      orderedTopics.slice(4).map((t) => t.meta.id)
                    )
                  }
                  className="text-sky-700 dark:text-sky-400 hover:underline"
                >
                  Lecture 2 (5–8)
                </button>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {orderedTopics.map((t) => {
                const checked = selectedCombinedIds.includes(t.meta.id);
                return (
                  <label
                    key={t.meta.id}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-sky-400 dark:border-sky-600 bg-sky-50/60 dark:bg-sky-950/40 text-slate-900 dark:text-slate-100 font-medium'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCombinedTopic(t.meta.id)}
                      className="rounded border-slate-300 text-sky-700"
                    />
                    <span className="truncate">
                      {String(t.meta.order).padStart(2, '0')}. {t.meta.shortTitle}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {combinedTopics.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-sm text-slate-600 dark:text-slate-400">
              Select at least one topic above to generate printable notes.
            </div>
          ) : (
            combinedTopics.map((topic, idx) => (
              <section
                key={topic.meta.id}
                className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 ${
                  idx < combinedTopics.length - 1 ? 'print-break-after-page' : ''
                }`}
              >
                <div className="pb-4 border-b border-slate-200 dark:border-slate-800 space-y-1">
                  <p className="font-mono text-xs text-sky-700 dark:text-sky-400">
                    Topic {String(topic.meta.order).padStart(2, '0')} ·{' '}
                    {topic.meta.sourceLectures.join(', ')}
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    <RichText text={topic.meta.title} />
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <RichText text={topic.meta.goal} />
                  </p>
                </div>

                {/* Skim Summary */}
                <div className="space-y-2 print-break-inside-avoid">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    1. High-Yield Summary &amp; Must-Remember Facts
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                    {topic.skimBox.bullets.map((b, i) => (
                      <li key={i}>
                        <RichText text={b.text} />{' '}
                        <span className="font-mono text-xs text-slate-500">
                          {b.sourceTag}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-lg bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/70 p-3.5 mt-2">
                    <p className="text-xs font-semibold text-sky-900 dark:text-sky-300 mb-1">
                      Must Remember for the Exam
                    </p>
                    <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      {topic.skimBox.mustRemember.map((m, i) => (
                        <li key={i}>
                          <RichText text={m.text} />{' '}
                          <span className="font-mono text-[11px] text-slate-500">
                            {m.sourceTag}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Full Layered Notes (All 3 Tiers Flat for Printing) */}
                {topic.layered && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      2. Core Explanations (Intuition · Technical · Formulas &amp; Edge Cases)
                    </h3>

                    <div className="space-y-1">
                      <p
                        className={`text-xs font-semibold ${TOPIC_ACCENT_STYLES[topic.meta.accent].text}`}
                      >
                        Layer 1 — Plain Intuition
                      </p>
                      {topic.layered.intuition.map((b, i) => (
                        <PrintableContentBlock
                          key={`int-${i}`}
                          block={b}
                          accent={topic.meta.accent}
                        />
                      ))}
                    </div>

                    <div className="space-y-1">
                      <p
                        className={`text-xs font-semibold ${TOPIC_ACCENT_STYLES[topic.meta.accent].text}`}
                      >
                        Layer 2 — Technical Detail
                      </p>
                      {topic.layered.technical.map((b, i) => (
                        <PrintableContentBlock
                          key={`tech-${i}`}
                          block={b}
                          accent={topic.meta.accent}
                        />
                      ))}
                    </div>

                    <div className="space-y-1">
                      <p
                        className={`text-xs font-semibold ${TOPIC_ACCENT_STYLES[topic.meta.accent].text}`}
                      >
                        Layer 3 — Formulas &amp; Edge Cases
                      </p>
                      {topic.layered.formulasAndEdgeCases.map((b, i) => (
                        <PrintableContentBlock
                          key={`form-${i}`}
                          block={b}
                          accent={topic.meta.accent}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Comparison Tables */}
                {topic.compareTables && topic.compareTables.length > 0 && (
                  <div className="space-y-3 print-break-inside-avoid">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      3. Key Comparisons
                    </h3>
                    {topic.compareTables.map((tbl, tIdx) => (
                      <div key={tIdx} className="space-y-1.5">
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          <RichText text={tbl.title} />
                        </p>
                        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                          <table className="w-full text-xs text-left border-collapse">
                            <thead>
                              <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                                <th className="px-3 py-2 font-semibold">Criterion</th>
                                {tbl.columns.map((c, ci) => (
                                  <th key={ci} className="px-3 py-2 font-semibold">
                                    <RichText text={c} />
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                              {tbl.rows.map((r, ri) => (
                                <tr key={ri}>
                                  <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">
                                    <RichText text={r.criterion} />
                                  </td>
                                  {r.values.map((v, vi) => (
                                    <td
                                      key={vi}
                                      className="px-3 py-2 text-slate-700 dark:text-slate-300"
                                    >
                                      <RichText text={v} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Model Exam Answers (5-Line Summary) */}
                {topic.examQuestions && topic.examQuestions.length > 0 && (
                  <div className="space-y-2.5 print-break-inside-avoid">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      4. Likely Theory Exam Questions (5-Line Model Answers)
                    </h3>
                    <div className="space-y-3">
                      {topic.examQuestions.map((q, qIdx) => (
                        <div
                          key={q.id}
                          className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1 text-xs sm:text-sm"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-semibold text-slate-900 dark:text-slate-100">
                              Q{qIdx + 1}. <RichText text={q.question} />
                            </p>
                            <span className="font-mono text-[11px] text-slate-500 shrink-0">
                              {q.sourceTag}
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            <RichText text={q.fiveLines} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Common Mistakes & Flagged Slides */}
                {topic.commonMistakes && topic.commonMistakes.length > 0 && (
                  <div className="space-y-2 print-break-inside-avoid">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                      5. Common Mistakes &amp; Exam Traps
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm">
                      {topic.commonMistakes.map((m) => (
                        <li key={m.id} className="text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-rose-700 dark:text-rose-400">
                            Trap:
                          </span>{' '}
                          <RichText text={m.misconception} /> —{' '}
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            Correction:
                          </span>{' '}
                          <RichText text={m.correction} />{' '}
                          <span className="font-mono text-[11px] text-slate-500">
                            {m.sourceTag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {topic.flaggedSlides && topic.flaggedSlides.length > 0 && (
                  <div className="rounded-lg border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1.5 print-break-inside-avoid">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-950 dark:text-amber-200">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Check with lecturer or textbook</span>
                    </div>
                    <ul className="space-y-1 text-xs text-amber-950/90 dark:text-amber-200/90">
                      {topic.flaggedSlides.map((flag, fi) => (
                        <li key={fi}>
                          <span className="font-mono font-semibold mr-1.5">
                            {flag.sourceTag}
                          </span>
                          <RichText text={flag.issue} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))
          )}
        </div>
      )}
    </div>
  );
}
