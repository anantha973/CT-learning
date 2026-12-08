import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Shuffle } from 'lucide-react';
import type {
  Concept,
  ConfidenceRating,
  LeitnerItemState,
} from '../../types/study';
import { todayIsoDate } from '../../lib/spacedRepetition';
import { ConfidencePicker } from './ConfidencePicker';
import { RichText } from './MathFormula';

interface FlashcardsProps {
  concepts: Concept[];
  reviewStates: Record<string, LeitnerItemState>;
  onRecordReview: (params: {
    itemId: string;
    topicId: string;
    kind: 'flashcard';
    isCorrect: boolean;
    confidence: ConfidenceRating;
  }) => void;
}

export function Flashcards({
  concepts,
  reviewStates,
  onRecordReview,
}: FlashcardsProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [dueOnly, setDueOnly] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);

  const deck = useMemo(() => {
    const today = todayIsoDate();
    let list = [...concepts];
    if (dueOnly) {
      list = list.filter((c) => {
        const rev = reviewStates[`card:${c.id}`];
        return !rev || rev.dueDate <= today;
      });
    }
    if (shuffled) {
      list.sort((a, b) => {
        const ha = a.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
        const hb = b.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
        return (ha % 997) - (hb % 997);
      });
    }
    return list;
  }, [concepts, dueOnly, reviewStates, shuffled]);

  const safeIndex = Math.min(index, Math.max(0, deck.length - 1));
  const card = deck[safeIndex];
  const rev = card ? reviewStates[`card:${card.id}`] : undefined;

  const handleRate = useCallback(
    (rating: ConfidenceRating) => {
      if (!card) return;
      onRecordReview({
        itemId: `card:${card.id}`,
        topicId: card.topicId,
        kind: 'flashcard',
        isCorrect: rating >= 3,
        confidence: rating,
      });
      setLastFeedback(
        `Rated "${card.name}" ${rating}/5 — scheduled via Leitner engine.`
      );
      if (safeIndex < deck.length - 1) {
        setFlipped(false);
        setIndex((i) => Math.min(deck.length - 1, i + 1));
      } else {
        setFlipped(false);
      }
    },
    [card, deck.length, onRecordReview, safeIndex]
  );

  // Keyboard shortcuts when user isn't typing inside an input/textarea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (!card) return;
      if (e.code === 'Space' && document.activeElement?.closest('#flashcards')) {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3', '4', '5'].includes(e.key)) {
        if (document.activeElement?.closest('#flashcards')) {
          e.preventDefault();
          handleRate(Number(e.key) as ConfidenceRating);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, flipped, handleRate]);

  if (concepts.length === 0) return null;

  return (
    <section
      id="flashcards"
      aria-labelledby="flashcards-heading"
      className="space-y-4 no-print"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="flashcards-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Concept Flashcards
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {deck.length > 0
              ? `Card ${safeIndex + 1} of ${deck.length}${
                  rev ? ` · Box ${rev.box}/5 · Due ${rev.dueDate}` : ' · Unseen'
                }`
              : 'All concept flashcards reviewed for today'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              setDueOnly((d) => !d);
              setIndex(0);
              setFlipped(false);
            }}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap ${
              dueOnly
                ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            Due only
          </button>
          <button
            type="button"
            onClick={() => {
              setShuffled((s) => !s);
              setIndex(0);
              setFlipped(false);
            }}
            className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap ${
              shuffled
                ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle
          </button>
        </div>
      </div>

      {!card ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400 flex items-center justify-between gap-4">
          <span>No due flashcards left in this topic.</span>
          <button
            type="button"
            onClick={() => setDueOnly(false)}
            className="text-sky-700 dark:text-sky-400 font-medium hover:underline whitespace-nowrap"
          >
            Show full deck
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[168px] text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-6 flex flex-col justify-between gap-4 hover:border-sky-400 dark:hover:border-sky-600 transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                {flipped
                  ? 'Definition & Source'
                  : 'Concept — click or press Space to reveal'}
              </span>
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3.5 w-3.5" />
                Flip
              </span>
            </div>

            {!flipped ? (
              <div>
                <p className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  <RichText text={card.name} />
                </p>
                {card.germanTerm && (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    DE: {card.germanTerm}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-base leading-relaxed text-slate-800 dark:text-slate-200">
                  <RichText text={card.definition} />
                </p>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {card.sourceTags.join(' · ')}
                </p>
              </div>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => {
                  setFlipped(false);
                  setIndex((i) => Math.max(0, i - 1));
                }}
                className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                disabled={safeIndex >= deck.length - 1}
                onClick={() => {
                  setFlipped(false);
                  setIndex((i) => Math.min(deck.length - 1, i + 1));
                }}
                className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {flipped && (
              <ConfidencePicker
                value={rev?.confidence ?? null}
                onChange={handleRate}
                label="Rate recall (keys 1–5 advance card)"
                compact
              />
            )}
          </div>

          {lastFeedback && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{lastFeedback}</p>
          )}
        </div>
      )}
    </section>
  );
}
