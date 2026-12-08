import { useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  ChevronDown,
  ChevronRight,
  Compass,
} from 'lucide-react';
import type { ContentBlock, LayeredExplainerData } from '../../types/study';
import { MathFormula, RichText } from './MathFormula';

interface LayeredExplainerProps {
  data: LayeredExplainerData;
}

type LayerKey = 'intuition' | 'technical' | 'formulasAndEdgeCases';

const LAYER_META: { key: LayerKey; title: string; subtitle: string }[] = [
  {
    key: 'intuition',
    title: 'Layer 1 — Plain Intuition',
    subtitle: 'Physical mental model and cause-and-effect in plain language',
  },
  {
    key: 'technical',
    title: 'Layer 2 — Technical Detail',
    subtitle: 'Exact lecture terminology, step-by-step mechanisms, and exam-grade structure',
  },
  {
    key: 'formulasAndEdgeCases',
    title: 'Layer 3 — Formulas and Edge Cases',
    subtitle: 'Exact slide equations, boundary conditions, sampling limits, and exceptions',
  },
];

function BlockList({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block, idx) => {
        const paragraphs = block.paragraphs ?? (block.body ? [block.body] : []);
        const formulas =
          block.formulas ??
          (block.formula ? [{ latex: block.formula }] : []);

        return (
          <article
            key={idx}
            className="space-y-3.5 print-break-inside-avoid"
          >
            {/* Block header + inline source tag */}
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-slate-100 dark:border-slate-800/80">
              <h4 className="text-[16px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                <RichText text={block.heading} />
              </h4>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                {block.beyondSlides && (
                  <>
                    <span className="font-medium text-amber-700 dark:text-amber-400">
                      Beyond the slides
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span className="font-mono">{block.sourceTag}</span>
              </div>
            </div>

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

            {/* Highlighted key terms (EN + DE) */}
            {block.keyTerms && block.keyTerms.length > 0 && (
              <div className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 px-4 py-3 space-y-2">
                <p className="text-[11px] font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
                  Key Terminology
                </p>
                <dl className="grid gap-2 sm:grid-cols-2">
                  {block.keyTerms.map((kt, ktIdx) => (
                    <div key={ktIdx} className="text-sm leading-snug">
                      <dt className="inline font-semibold text-slate-900 dark:text-slate-100">
                        <RichText text={kt.term} />
                        {kt.germanTerm && (
                          <span className="font-normal text-sky-700 dark:text-sky-400">
                            {' '}
                            (DE: {kt.germanTerm})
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

            {/* Bullet list */}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="space-y-1.5 pl-5 list-disc marker:text-sky-600 dark:marker:text-sky-400 max-w-[70ch]">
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
              <ol className="space-y-2 max-w-[70ch]">
                {block.steps.map((step, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-baseline gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-sky-700 dark:text-sky-400 shrink-0 w-5">
                      {String(sIdx + 1).padStart(2, '0')}.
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
                    className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3.5 space-y-1.5"
                  >
                    {eq.label && (
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        <RichText text={eq.label} />
                      </div>
                    )}
                    <MathFormula latex={eq.latex} displayMode />
                    {eq.caption && (
                      <figcaption className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800/80">
                        <RichText text={eq.caption} />
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {/* Exam Focus callout */}
            {block.examFocus && (
              <div className="rounded-lg bg-sky-50/70 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70 px-4 py-3 text-sm leading-relaxed text-sky-950 dark:text-sky-100 flex items-start gap-2.5">
                <BookmarkCheck
                  className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">Exam Focus: </span>
                  <RichText text={block.examFocus} />
                </div>
              </div>
            )}

            {/* Beyond the slides callout */}
            {block.beyondSlidesNote && (
              <div className="rounded-lg bg-slate-100/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200 flex items-start gap-2.5">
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
              <div className="rounded-lg bg-amber-50/80 dark:bg-amber-950/35 border border-amber-300/80 dark:border-amber-800/70 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                <AlertTriangle
                  className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold">Check with lecturer or textbook: </span>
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

export function LayeredExplainer({ data }: LayeredExplainerProps) {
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
        <div className="no-print flex items-center gap-3 text-xs font-medium text-sky-700 dark:text-sky-400">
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
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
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
          return (
            <div key={layer.key}>
              <button
                type="button"
                onClick={() => toggle(layer.key)}
                aria-expanded={isOpen}
                className="w-full min-h-[56px] flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {layer.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {layer.subtitle}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronDown
                    className="no-print h-5 w-5 text-slate-500 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronRight
                    className="no-print h-5 w-5 text-slate-500 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
              <div
                className={`${
                  isOpen ? 'block' : 'hidden print:block'
                } px-6 pb-7 pt-3 border-t border-slate-100 dark:border-slate-800/80`}
              >
                <BlockList blocks={blocks} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
