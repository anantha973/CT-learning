import { useState, type ComponentType } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronRight,
  Compass,
  Grid3X3,
  Layers,
  Lightbulb,
  Sigma,
  Stethoscope,
} from 'lucide-react';
import { TOPIC_ACCENT_STYLES, type TopicAccentStyle } from '../../content/curriculum';
import type {
  ContentBlock,
  HighlightTone,
  LayeredExplainerData,
  TopicAccent,
} from '../../types/study';
import { MathFormula, RichText } from './MathFormula';

interface LayeredExplainerProps {
  data: LayeredExplainerData;
  accent?: TopicAccent;
}

type LayerKey = 'intuition' | 'technical' | 'formulasAndEdgeCases';

const LAYER_META: {
  key: LayerKey;
  shortLabel: string;
  title: string;
  subtitle: string;
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  {
    key: 'intuition',
    shortLabel: 'Layer 1',
    title: 'Plain Intuition',
    subtitle: 'Physical mental model and cause-and-effect in plain language',
    Icon: Lightbulb,
  },
  {
    key: 'technical',
    shortLabel: 'Layer 2',
    title: 'Technical Detail',
    subtitle: 'Exact lecture terminology, mechanisms, tables, and exam structure',
    Icon: Layers,
  },
  {
    key: 'formulasAndEdgeCases',
    shortLabel: 'Layer 3',
    title: 'Formulas and Edge Cases',
    subtitle: 'Exact slide equations, worked walkthroughs, sampling limits, and exceptions',
    Icon: Sigma,
  },
];

function getHighlightToneClasses(
  tone: HighlightTone | undefined,
  theme: TopicAccentStyle
): { container: string; value: string } {
  switch (tone) {
    case 'emerald':
      return {
        container:
          'bg-emerald-50/75 dark:bg-emerald-950/35 border-emerald-200/90 dark:border-emerald-800/70',
        value: 'text-emerald-800 dark:text-emerald-200',
      };
    case 'amber':
      return {
        container:
          'bg-amber-50/75 dark:bg-amber-950/35 border-amber-200/90 dark:border-amber-800/70',
        value: 'text-amber-900 dark:text-amber-200',
      };
    case 'rose':
      return {
        container:
          'bg-rose-50/75 dark:bg-rose-950/35 border-rose-200/90 dark:border-rose-800/70',
        value: 'text-rose-800 dark:text-rose-200',
      };
    case 'sky':
      return {
        container:
          'bg-sky-50/75 dark:bg-sky-950/35 border-sky-200/90 dark:border-sky-800/70',
        value: 'text-sky-800 dark:text-sky-200',
      };
    case 'accent':
    default:
      return {
        container: `${theme.bgSubtle} ${theme.chipBorder}`,
        value: theme.text,
      };
  }
}

function BlockList({
  blocks,
  theme,
}: {
  blocks: ContentBlock[];
  theme: TopicAccentStyle;
}) {
  return (
    <div className="space-y-8">
      {blocks.map((block, idx) => {
        const paragraphs = block.paragraphs ?? (block.body ? [block.body] : []);
        const formulas =
          block.formulas ?? (block.formula ? [{ latex: block.formula }] : []);
        const highlightGridCols =
          block.highlights && block.highlights.length === 2
            ? 'sm:grid-cols-2'
            : block.highlights && block.highlights.length === 3
              ? 'sm:grid-cols-3'
              : 'sm:grid-cols-2 lg:grid-cols-4';

        return (
          <article key={idx} className="space-y-4 print-break-inside-avoid">
            {/* Block header + inline source tag */}
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${theme.bar}`}
                  aria-hidden="true"
                />
                <h4 className="text-[16px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                  <RichText text={block.heading} />
                </h4>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                {block.beyondSlides && (
                  <>
                    <span className="font-medium text-amber-700 dark:text-amber-400">
                      Beyond the slides
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span className="font-mono tabular-nums">{block.sourceTag}</span>
              </div>
            </div>

            {/* Scannable Highlights Strip */}
            {block.highlights && block.highlights.length > 0 && (
              <div className={`grid gap-2.5 ${highlightGridCols}`}>
                {block.highlights.map((chip, cIdx) => {
                  const toneStyle = getHighlightToneClasses(chip.tone, theme);
                  return (
                    <div
                      key={cIdx}
                      className={`rounded-lg border px-3.5 py-2.5 space-y-0.5 ${toneStyle.container}`}
                    >
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        <RichText text={chip.label} />
                      </div>
                      <div
                        className={`font-mono text-[15px] font-semibold tabular-nums leading-snug ${toneStyle.value}`}
                      >
                        <RichText text={chip.value} />
                      </div>
                      {chip.note && (
                        <div className="text-xs leading-snug text-slate-600 dark:text-slate-400 pt-0.5">
                          <RichText text={chip.note} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Multi-paragraph prose */}
            {paragraphs.length > 0 && (
              <div className="space-y-2.5 max-w-[70ch]">
                {paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] leading-[1.7] text-slate-700 dark:text-slate-300"
                  >
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            )}

            {/* Analogy / Intuitive Mental Model Box */}
            {block.analogy && (
              <div className="rounded-lg border border-indigo-200/80 dark:border-indigo-800/60 border-l-2 border-l-indigo-500 dark:border-l-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/30 px-4 py-3.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 flex items-start gap-3">
                <Lightbulb
                  className="h-4 w-4 text-indigo-700 dark:text-indigo-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1 min-w-0">
                  <p className="font-semibold text-indigo-950 dark:text-indigo-100">
                    <span>Mental model: </span>
                    <RichText text={block.analogy.title} />
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <RichText text={block.analogy.body} />
                  </p>
                </div>
              </div>
            )}

            {/* Highlighted key terms (EN + DE) */}
            {block.keyTerms && block.keyTerms.length > 0 && (
              <div className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 px-4 py-3 space-y-2">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Key terminology
                </p>
                <dl className="grid gap-2.5 sm:grid-cols-2">
                  {block.keyTerms.map((kt, ktIdx) => (
                    <div key={ktIdx} className="text-sm leading-snug">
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

            {/* Inline Structured Mini-Table */}
            {block.miniTable && (
              <figure className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 overflow-hidden print-break-inside-avoid">
                {block.miniTable.caption && (
                  <figcaption className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-50/80 dark:bg-slate-900/70 border-b border-slate-200/80 dark:border-slate-800">
                    <RichText text={block.miniTable.caption} />
                  </figcaption>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50/90 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                        {block.miniTable.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            scope="col"
                            className="px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                          >
                            <RichText text={header} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {block.miniTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-slate-50/60 dark:hover:bg-slate-900/40 transition-colors"
                        >
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-3.5 py-2 text-[13px] leading-snug tabular-nums ${
                                cellIdx === 0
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

            {/* 2D Pixel / Voxel Matrix Walkthrough */}
            {block.matrixWalkthrough && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/65 dark:bg-slate-950/60 p-4 space-y-3 print-break-inside-avoid">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <Grid3X3
                    className={`h-4 w-4 shrink-0 ${theme.text}`}
                    aria-hidden="true"
                  />
                  <span>
                    <RichText text={block.matrixWalkthrough.title} />
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {block.matrixWalkthrough.grids.map((grid, gIdx) => {
                    const colCount = grid.values[0]?.length ?? 1;
                    return (
                      <div key={gIdx} className="flex items-center gap-3">
                        <div className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 space-y-2">
                          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                            <RichText text={grid.label} />
                          </div>
                          <div className="inline-block border-x-2 border-slate-400 dark:border-slate-500 rounded-sm px-2 py-1.5">
                            <div
                              className="grid gap-1.5"
                              style={{
                                gridTemplateColumns: `repeat(${colCount}, minmax(2.5rem, auto))`,
                              }}
                            >
                              {grid.values.flatMap((row, rIdx) =>
                                row.map((val, cIdx) => (
                                  <div
                                    key={`${rIdx}-${cIdx}`}
                                    className="rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 px-2 py-1 text-center font-mono text-xs sm:text-[13px] font-medium tabular-nums text-slate-900 dark:text-slate-100"
                                  >
                                    <RichText text={val} />
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                          {grid.caption && (
                            <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400 max-w-[26ch]">
                              <RichText text={grid.caption} />
                            </p>
                          )}
                        </div>
                        {gIdx < block.matrixWalkthrough!.grids.length - 1 && (
                          <ArrowRight
                            className="h-4 w-4 text-slate-400 dark:text-slate-500 hidden sm:block shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bullet list */}
            {block.bullets && block.bullets.length > 0 && (
              <ul
                className={`space-y-1.5 pl-5 list-disc ${theme.marker} max-w-[70ch]`}
              >
                {block.bullets.map((item, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            )}

            {/* Numbered step-by-step list */}
            {block.steps && block.steps.length > 0 && (
              <ol className="space-y-2.5 max-w-[70ch]">
                {block.steps.map((step, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-baseline gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums rounded px-1.5 py-0.5 shrink-0 ${theme.badgeBg} ${theme.badgeText}`}
                    >
                      {String(sIdx + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <RichText text={step} />
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {/* Display KaTeX equations */}
            {formulas.length > 0 && (
              <div className="space-y-2.5 pt-0.5">
                {formulas.map((eq, fIdx) => (
                  <figure
                    key={fIdx}
                    className={`rounded-lg bg-slate-50/90 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-l-2 ${theme.rail} px-4 py-3.5 space-y-1.5`}
                  >
                    {eq.label && (
                      <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <RichText text={eq.label} />
                      </div>
                    )}
                    <MathFormula latex={eq.latex} displayMode />
                    {eq.caption && (
                      <figcaption className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 pt-1.5 border-t border-slate-200/70 dark:border-slate-800/80">
                        <RichText text={eq.caption} />
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {/* Clinical Pearl callout */}
            {block.clinicalPearl && (
              <div className="rounded-lg bg-emerald-50/65 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 border-l-2 border-l-emerald-500 dark:border-l-emerald-400 px-4 py-3 text-sm leading-relaxed text-emerald-950 dark:text-emerald-100 flex items-start gap-2.5">
                <Stethoscope
                  className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">Clinical pearl: </span>
                  <RichText text={block.clinicalPearl} />
                </div>
              </div>
            )}

            {/* Memory Hook callout */}
            {block.memoryHook && (
              <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/90 dark:border-amber-800/60 border-l-2 border-l-amber-500 dark:border-l-amber-400 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:text-amber-100 flex items-start gap-2.5">
                <Bookmark
                  className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">Memory hook: </span>
                  <RichText text={block.memoryHook} />
                </div>
              </div>
            )}

            {/* Exam Focus callout */}
            {block.examFocus && (
              <div
                className={`rounded-lg ${theme.bgSubtle} border ${theme.border} border-l-2 ${theme.rail} px-4 py-3 text-sm leading-relaxed text-slate-900 dark:text-slate-100 flex items-start gap-2.5`}
              >
                <BookmarkCheck
                  className={`h-4 w-4 shrink-0 mt-0.5 ${theme.text}`}
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">Exam focus: </span>
                  <RichText text={block.examFocus} />
                </div>
              </div>
            )}

            {/* Beyond the slides callout */}
            {block.beyondSlidesNote && (
              <div className="rounded-lg bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 border-l-2 border-l-slate-400 dark:border-l-slate-500 px-4 py-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200 flex items-start gap-2.5">
                <Compass
                  className="h-4 w-4 text-slate-600 dark:text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">Beyond the slides: </span>
                  <RichText text={block.beyondSlidesNote} />
                </div>
              </div>
            )}

            {/* Check with lecturer or textbook callout */}
            {block.checkWithLecturer && (
              <div className="rounded-lg bg-rose-50/65 dark:bg-rose-950/30 border border-rose-200/90 dark:border-rose-800/60 border-l-2 border-l-rose-500 dark:border-l-rose-400 px-4 py-3 text-sm leading-relaxed text-rose-950 dark:text-rose-100 flex items-start gap-2.5">
                <AlertTriangle
                  className="h-4 w-4 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">
                    Check with lecturer or textbook:{' '}
                  </span>
                  <RichText text={block.checkWithLecturer} />
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function LayeredExplainer({
  data,
  accent = 'sky',
}: LayeredExplainerProps) {
  const theme = TOPIC_ACCENT_STYLES[accent];
  const [openLayers, setOpenLayers] = useState<Record<LayerKey, boolean>>({
    intuition: true,
    technical: true,
    formulasAndEdgeCases: false,
  });

  const toggle = (key: LayerKey) => {
    setOpenLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="core-explanation"
      aria-labelledby="core-explanation-heading"
      className="space-y-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2
          id="core-explanation-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Core Explanation
        </h2>
        <div
          className={`no-print flex items-center gap-3 text-xs font-medium ${theme.text}`}
        >
          <button
            type="button"
            onClick={() =>
              setOpenLayers({
                intuition: true,
                technical: true,
                formulasAndEdgeCases: true,
              })
            }
            className="hover:underline"
          >
            Expand all layers
          </button>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-700"
          >
            ·
          </span>
          <button
            type="button"
            onClick={() =>
              setOpenLayers({
                intuition: true,
                technical: false,
                formulasAndEdgeCases: false,
              })
            }
            className="hover:underline"
          >
            Collapse to intuition
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {LAYER_META.map((layer) => {
          const isOpen = openLayers[layer.key];
          const blocks = data[layer.key];
          const Icon = layer.Icon;

          return (
            <div key={layer.key}>
              <button
                type="button"
                onClick={() => toggle(layer.key)}
                aria-expanded={isOpen}
                className={`w-full min-h-[60px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left border-l-2 transition-colors ${
                  isOpen
                    ? `${theme.rail} ${theme.activeHeader}`
                    : 'border-l-transparent hover:bg-slate-50/90 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg shrink-0 transition-colors ${
                      isOpen
                        ? `${theme.badgeBg} ${theme.badgeText}`
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-semibold font-mono tabular-nums ${
                          isOpen
                            ? theme.text
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {layer.shortLabel}
                      </span>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        {layer.title}
                      </h3>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                          isOpen
                            ? `${theme.badgeBg} ${theme.badgeText}`
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {blocks.length}{' '}
                        {blocks.length === 1 ? 'section' : 'sections'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {layer.subtitle}
                    </p>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronDown
                    className={`no-print h-4 w-4 shrink-0 ${theme.text}`}
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronRight
                    className="no-print h-4 w-4 text-slate-500 dark:text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
              <div
                className={`${
                  isOpen ? 'block' : 'hidden print:block'
                } px-5 sm:px-6 pb-7 pt-5 border-t border-slate-100 dark:border-slate-800/80`}
              >
                <BlockList blocks={blocks} theme={theme} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
