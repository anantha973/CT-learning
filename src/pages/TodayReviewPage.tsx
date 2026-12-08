import { useMemo, useState } from 'react';
import { CheckCircle2, GraduationCap, RotateCw, Shuffle } from 'lucide-react';
import { ALL_TOPICS_DATA } from '../content/topics';
import {
  buildDailyReviewQueue,
  getLeitnerDistribution,
} from '../lib/spacedRepetition';
import { navigateTo } from '../lib/router';
import type {
  ConfidenceRating,
  QuizQuestion,
  StudyProgressStore,
} from '../types/study';
import { ConfidencePicker } from '../components/study/ConfidencePicker';
import { RichText } from '../components/study/MathFormula';
import { QuizEngine } from '../components/study/QuizEngine';

interface TodayReviewPageProps {
  store: StudyProgressStore;
  onUpdateDailyCap: (cap: number) => void;
  onRecordReview: (params: {
    itemId: string;
    topicId: string;
    kind: 'quiz' | 'flashcard';
    isCorrect: boolean;
    confidence: ConfidenceRating;
  }) => void;
}

function buildInterleavedDeck(
  store: StudyProgressStore,
  count: number,
  focus: 'all' | 'weak',
  seed: number
): QuizQuestion[] {
  // Deterministic seeded pseudo-random helper so clicking Reshuffle creates a fresh mix
  let state = (seed * 1664525 + 1013904223) >>> 0;
  const nextRand = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };

  const orderedTopics = [...ALL_TOPICS_DATA].sort((a, b) => a.meta.order - b.meta.order);
  const weakTopics = orderedTopics.filter((t) => {
    const conf = store.topicProgress[t.meta.id]?.confidence ?? 0;
    const hasBox1 = t.quiz.some((q) => (store.itemReviews[q.id]?.box ?? 1) === 1);
    return conf === 0 || conf <= 3 || hasBox1;
  });

  const activeTopics =
    focus === 'weak' && weakTopics.length > 0 ? weakTopics : orderedTopics;

  // Sort each topic's questions prioritizing Box 1 / unseen / low confidence, with seeded tie-break
  const buckets = new Map<string, QuizQuestion[]>();
  for (const t of activeTopics) {
    const scored = t.quiz
      .map((q) => {
        const rev = store.itemReviews[q.id];
        const priority = rev
          ? rev.box === 1
            ? 0
            : rev.confidence <= 2
              ? 1
              : rev.box
          : 0.5;
        return { q, score: priority + nextRand() * 0.45 };
      })
      .sort((a, b) => a.score - b.score)
      .map((x) => x.q);
    buckets.set(t.meta.id, scored);
  }

  // Round-robin across shuffled topic order so consecutive items never share a topic
  const keys = Array.from(buckets.keys()).sort(() => nextRand() - 0.5);
  const deck: QuizQuestion[] = [];
  let lastTopicId: string | null = null;
  let guard = 0;

  while (deck.length < count && guard < 300) {
    guard++;
    let pickedThisRound = false;
    for (const k of keys) {
      if (deck.length >= count) break;
      const bucket = buckets.get(k);
      if (!bucket || bucket.length === 0) continue;
      if (k === lastTopicId && keys.some((other) => other !== k && (buckets.get(other)?.length ?? 0) > 0)) {
        continue;
      }
      const nextQ = bucket.shift()!;
      deck.push(nextQ);
      lastTopicId = k;
      pickedThisRound = true;
    }
    if (!pickedThisRound) break;
  }

  return deck;
}

export function TodayReviewPage({
  store,
  onUpdateDailyCap,
  onRecordReview,
}: TodayReviewPageProps) {
  const { dueNow, totalDueCount } = buildDailyReviewQueue(ALL_TOPICS_DATA, store);
  const distribution = getLeitnerDistribution(store);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [sessionReviewedCount, setSessionReviewedCount] = useState(0);
  const [lastPromotionNote, setLastPromotionNote] = useState<string | null>(null);

  // Cross-Topic Interleaved Quiz state
  const [interleavedOpen, setInterleavedOpen] = useState(false);
  const [interleavedCount, setInterleavedCount] = useState<number>(10);
  const [interleavedFocus, setInterleavedFocus] = useState<'all' | 'weak'>('all');
  const [interleavedSeed, setInterleavedSeed] = useState<number>(1);

  const interleavedQuestions = useMemo(
    () =>
      interleavedOpen
        ? buildInterleavedDeck(
            store,
            interleavedCount,
            interleavedFocus,
            interleavedSeed
          )
        : [],
    // Keep deck stable while learner answers questions unless they reshuffle or change settings
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [interleavedOpen, interleavedCount, interleavedFocus, interleavedSeed]
  );

  const quizItems = dueNow.filter((i) => i.kind === 'quiz');
  const cardItems = dueNow.filter((i) => i.kind === 'flashcard');

  const handleSessionRecord: TodayReviewPageProps['onRecordReview'] = (params) => {
    const prevBox = store.itemReviews[params.itemId]?.box ?? 1;
    onRecordReview(params);
    setSessionReviewedCount((c) => c + 1);
    const nextBox =
      !params.isCorrect || params.confidence <= 2
        ? 1
        : params.confidence === 3
          ? prevBox === 1
            ? 2
            : prevBox
          : Math.min(5, prevBox + 1);
    setLastPromotionNote(
      `Scheduled update: Box ${prevBox} → Box ${nextBox} (confidence ${params.confidence}/5).`
    );
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            Module C · Spaced Retrieval &amp; Interleaved Practice
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Today&apos;s Review Queue
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Mixed retrieval items across topics. Wrong or low-confidence items return to
            Leitner Box 1 for sooner review.
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span>Daily cap</span>
          <select
            value={store.dailyReviewCap}
            onChange={(e) => onUpdateDailyCap(Number(e.target.value))}
            className="min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-900 dark:text-slate-100 tabular-nums"
          >
            {[10, 15, 20, 30, 40, 50].map((n) => (
              <option key={n} value={n}>
                {n} items/day
              </option>
            ))}
          </select>
        </label>
      </header>

      {/* Leitner Boxes summary */}
      <section aria-label="Leitner box distribution" className="grid grid-cols-5 gap-3">
        {([1, 2, 3, 4, 5] as const).map((box) => {
          const intervals = { 1: '1d', 2: '2d', 3: '4d', 4: '8d', 5: '16d' };
          return (
            <div
              key={box}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 text-center"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Box {box}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {distribution[box]}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                {intervals[box]}
              </p>
            </div>
          );
        })}
      </section>

      {/* Cross-Topic Interleaved Quiz Launcher */}
      <section
        aria-labelledby="interleaved-quiz-heading"
        className="rounded-xl border border-sky-200 dark:border-sky-900/70 bg-sky-50/50 dark:bg-sky-950/25 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 dark:text-sky-300">
              <Shuffle className="h-3.5 w-3.5" />
              <span>Cross-Topic Interleaved Practice</span>
            </div>
            <h2
              id="interleaved-quiz-heading"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Mixed Cross-Topic Retrieval Drill
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Forces discrimination across all 8 CT topics (no back-to-back questions from
              the same topic) and feeds every answer directly into your Leitner spaced
              boxes.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo({ name: 'exam' })}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Full Timed Exam Mode
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Interleaved quiz focus"
            value={interleavedFocus}
            onChange={(e) => setInterleavedFocus(e.target.value as 'all' | 'weak')}
            className="min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-medium text-slate-900 dark:text-slate-100"
          >
            <option value="all">All 8 Topics (Balanced Mix)</option>
            <option value="weak">Weak / Box-1 / Low-Confidence Topics</option>
          </select>

          <select
            aria-label="Interleaved question count"
            value={interleavedCount}
            onChange={(e) => setInterleavedCount(Number(e.target.value))}
            className="min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-medium text-slate-900 dark:text-slate-100"
          >
            {[6, 10, 15].map((n) => (
              <option key={n} value={n}>
                {n} interleaved questions
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setInterleavedOpen(true);
              setInterleavedSeed((s) => s + 1);
            }}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold"
          >
            <Shuffle className="h-3.5 w-3.5" />
            {interleavedOpen ? 'Reshuffle Interleaved Deck' : 'Start Interleaved Quiz'}
          </button>

          {interleavedOpen && (
            <button
              type="button"
              onClick={() => setInterleavedOpen(false)}
              className="min-h-[38px] px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              Close Drill
            </button>
          )}
        </div>

        {interleavedOpen && interleavedQuestions.length > 0 && (
          <div className="pt-2">
            <QuizEngine
              key={`interleaved-${interleavedSeed}-${interleavedFocus}-${interleavedCount}`}
              title={`Cross-Topic Interleaved Quiz (${interleavedQuestions.length} Mixed Questions)`}
              questions={interleavedQuestions}
              reviewStates={store.itemReviews}
              onRecordReview={handleSessionRecord}
            />
          </div>
        )}
      </section>

      {sessionReviewedCount > 0 && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200">
          <div className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="tabular-nums">
              {sessionReviewedCount}{' '}
              {sessionReviewedCount === 1 ? 'review' : 'reviews'} logged this session
            </span>
          </div>
          {lastPromotionNote && <span className="font-mono">{lastPromotionNote}</span>}
        </div>
      )}

      {dueNow.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            All caught up on scheduled reviews for today
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            No Leitner items are overdue today. Launch the Cross-Topic Interleaved Quiz
            above, start a Timed Exam, or study a topic from the Dashboard to bring more
            concepts into your spaced queue.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateTo({ name: 'home' })}
              className="min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
            >
              Go to Dashboard
            </button>
            <button
              type="button"
              onClick={() =>
                navigateTo({ name: 'topic', topicId: 'filtered-backprojection-fbp' })
              }
              className="min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Open Gold FBP Topic &amp; Sim
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Showing {dueNow.length} of {totalDueCount} due items today (mixed across topics)
          </p>

          {quizItems.length > 0 && (
            <QuizEngine
              title="Due Retrieval Questions"
              questions={quizItems.map((i) => i.question)}
              reviewStates={store.itemReviews}
              onRecordReview={handleSessionRecord}
            />
          )}

          {cardItems.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Due Concept Flashcards
              </h2>
              <div className="space-y-4">
                {cardItems.map((item) => {
                  const flipped = Boolean(flippedCards[item.itemId]);
                  return (
                    <div
                      key={item.itemId}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {item.topicTitle}
                          {item.state ? ` · Box ${item.state.box}/5` : ' · New'}
                        </span>
                        <span className="font-mono">
                          {item.concept.sourceTags.join(' · ')}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setFlippedCards((prev) => ({
                            ...prev,
                            [item.itemId]: !prev[item.itemId],
                          }))
                        }
                        className="w-full text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                            <RichText text={item.concept.name} />
                            {item.concept.germanTerm && (
                              <span className="font-normal text-slate-500">
                                {' '}
                                ({item.concept.germanTerm})
                              </span>
                            )}
                          </h3>
                          <RotateCw className="h-4 w-4 text-slate-400 shrink-0" />
                        </div>
                        {flipped ? (
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
                            <RichText text={item.concept.definition} />
                          </p>
                        ) : (
                          <p className="text-xs text-slate-500">
                            Click to reveal definition
                          </p>
                        )}
                      </button>

                      {flipped && (
                        <ConfidencePicker
                          value={item.state?.confidence ?? null}
                          onChange={(rating) =>
                            handleSessionRecord({
                              itemId: item.itemId,
                              topicId: item.topicId,
                              kind: 'flashcard',
                              isCorrect: rating >= 3,
                              confidence: rating,
                            })
                          }
                          label="Rate recall confidence to schedule next review"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
