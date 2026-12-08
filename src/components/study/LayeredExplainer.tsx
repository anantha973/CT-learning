import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { ContentBlock, LayeredExplainerData } from '../../types/study';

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
    subtitle: 'Exact lecture terminology, mechanisms, and exam-grade structure',
  },
  {
    key: 'formulasAndEdgeCases',
    title: 'Layer 3 — Formulas and Edge Cases',
    subtitle: 'Exact slide equations, boundary conditions, and exceptions',
  },
];

function BlockList({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => (
        <div key={idx} className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.heading}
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

          <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 max-w-[72ch]">
            {block.body}
          </p>

          {block.formula && (
            <div className="mt-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 font-mono text-sm text-slate-900 dark:text-slate-100 overflow-x-auto">
              {block.formula}
            </div>
          )}

          {block.checkWithLecturer && (
            <div className="mt-2 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">
              <span className="font-semibold">Check with lecturer or textbook: </span>
              {block.checkWithLecturer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function LayeredExplainer({ data }: LayeredExplainerProps) {
  const [openLayers, setOpenLayers] = useState<Record<LayerKey, boolean>>({
    intuition: true,
    technical: false,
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
              setOpenLayers({ intuition: true, technical: true, formulasAndEdgeCases: true })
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
              setOpenLayers({ intuition: true, technical: false, formulasAndEdgeCases: false })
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
                  <ChevronDown className="h-5 w-5 text-slate-500 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-slate-500 shrink-0" aria-hidden="true" />
                )}
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <BlockList blocks={blocks} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
