import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type {
  BloomLevel,
  ConfidenceRating,
  LeitnerItemState,
  QuizQuestion,
} from '../../types/study';
import { ConfidencePicker } from './ConfidencePicker';
import { RichText } from './MathFormula';

interface QuizEngineProps {
  questions: QuizQuestion[];
  reviewStates: Record<string, LeitnerItemState>;
  onRecordReview: (params: {
    itemId: string;
    topicId: string;
    kind: 'quiz';
    isCorrect: boolean;
    confidence: ConfidenceRating;
  }) => void;
  title?: string;
}

interface SessionAttempt {
  isCorrect: boolean;
  confidence: ConfidenceRating;
  bloomLevel: BloomLevel;
}

function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) | 0;
    const j = Math.abs(hash) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function QuestionCard({
  q,
  index,
  attemptKey,
  reviewState,
  onAttemptRecorded,
  onRecordReview,
}: {
  q: QuizQuestion;
  index: number;
  attemptKey: number;
  reviewState?: LeitnerItemState;
  onAttemptRecorded: (qId: string, attempt: SessionAttempt) => void;
  onRecordReview: QuizEngineProps['onRecordReview'];
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [prevBox, setPrevBox] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceRating | null>(
    reviewState?.confidence ?? null
  );

  // Per-type answer state
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedTf, setSelectedTf] = useState<boolean | null>(null);
  const [tfJustification, setTfJustification] = useState('');
  const [fillText, setFillText] = useState('');

  const initialOrder = useMemo(
    () =>
      q.type === 'order-steps'
        ? deterministicShuffle(q.correctOrder, `${q.id}-${attemptKey}`)
        : [],
    [q, attemptKey]
  );
  const [orderedSteps, setOrderedSteps] = useState<string[]>(initialOrder);

  const shuffledRight = useMemo(
    () =>
      q.type === 'match-pairs'
        ? deterministicShuffle(
            q.pairs.map((p) => p.right),
            `${q.id}-right-${attemptKey}`
          )
        : [],
    [q, attemptKey]
  );
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});

  const canCheck = (() => {
    switch (q.type) {
      case 'mcq':
        return selectedMcq !== null;
      case 'true-false':
        return selectedTf !== null;
      case 'fill-term':
        return fillText.trim().length > 0;
      case 'order-steps':
        return orderedSteps.length > 0;
      case 'match-pairs':
        return q.pairs.every((p) => Boolean(matchSelections[p.left]));
    }
  })();

  const handleCheck = () => {
    let correct = false;
    switch (q.type) {
      case 'mcq':
        correct = selectedMcq === q.correctIndex;
        break;
      case 'true-false':
        correct = selectedTf === q.correctAnswer;
        break;
      case 'fill-term': {
        const norm = fillText.trim().toLowerCase();
        correct = q.acceptedAnswers.some((a) => a.trim().toLowerCase() === norm);
        break;
      }
      case 'order-steps':
        correct = orderedSteps.every((step, i) => step === q.correctOrder[i]);
        break;
      case 'match-pairs':
        correct = q.pairs.every((p) => matchSelections[p.left] === p.right);
        break;
    }

    const defaultConf: ConfidenceRating = correct ? 4 : 2;
    setPrevBox(reviewState?.box ?? 1);
    setIsCorrect(correct);
    setSubmitted(true);
    setConfidence(defaultConf);

    onAttemptRecorded(q.id, {
      isCorrect: correct,
      confidence: defaultConf,
      bloomLevel: q.bloomLevel,
    });
    onRecordReview({
      itemId: `quiz:${q.id}`,
      topicId: q.topicId,
      kind: 'quiz',
      isCorrect: correct,
      confidence: defaultConf,
    });
  };

  const handleConfidenceChange = (rating: ConfidenceRating) => {
    setConfidence(rating);
    if (submitted) {
      onAttemptRecorded(q.id, {
        isCorrect,
        confidence: rating,
        bloomLevel: q.bloomLevel,
      });
      onRecordReview({
        itemId: `quiz:${q.id}`,
        topicId: q.topicId,
        kind: 'quiz',
        isCorrect,
        confidence: rating,
      });
    }
  };

  const handleRetryThis = () => {
    setSubmitted(false);
    setIsCorrect(false);
    setSelectedMcq(null);
    setSelectedTf(null);
    setTfJustification('');
    setFillText('');
    setOrderedSteps(initialOrder);
    setMatchSelections({});
  };

  const moveStep = (from: number, delta: -1 | 1) => {
    const to = from + delta;
    if (to < 0 || to >= orderedSteps.length) return;
    setOrderedSteps((prev) => {
      const copy = [...prev];
      [copy[from], copy[to]] = [copy[to], copy[from]];
      return copy;
    });
  };

  const typeLabel: Record<QuizQuestion['type'], string> = {
    mcq: 'Multiple Choice',
    'true-false': 'True / False + Justification',
    'fill-term': 'Fill the Term',
    'order-steps': 'Order the Steps',
    'match-pairs': 'Match Pairs',
  };

  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 print-break-inside-avoid">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            Q{index + 1}
          </span>
          <span aria-hidden="true">·</span>
          <span>{typeLabel[q.type]}</span>
          <span aria-hidden="true">·</span>
          <span>Bloom: {q.bloomLevel}</span>
          {reviewState && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Box {reviewState.box}/5</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          {q.beyondSlides && (
            <>
              <span className="font-medium text-amber-700 dark:text-amber-400">
                Beyond the slides
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="font-mono">{q.sourceTag}</span>
        </div>
      </div>

      <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
        <RichText text={q.prompt} />
      </h3>

      {q.type === 'mcq' && (
        <div className="space-y-2">
          {q.options.map((opt, oIdx) => {
            const chosen = selectedMcq === oIdx;
            const showCorrect = submitted && oIdx === q.correctIndex;
            const showWrong = submitted && chosen && oIdx !== q.correctIndex;
            return (
              <button
                key={oIdx}
                type="button"
                disabled={submitted}
                onClick={() => setSelectedMcq(oIdx)}
                className={`w-full min-h-[44px] text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                  showCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                    : showWrong
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                      : chosen
                        ? 'border-sky-600 dark:border-sky-400 bg-sky-50/70 dark:bg-sky-950/40 text-slate-900 dark:text-slate-100'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                }`}
              >
                <span className="font-mono text-xs mr-2.5 text-slate-500 dark:text-slate-400">
                  {String.fromCharCode(65 + oIdx)}.
                </span>
                <RichText text={opt} />
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'true-false' && (
        <div className="space-y-3">
          <div className="flex gap-3">
            {([true, false] as const).map((val) => {
              const active = selectedTf === val;
              return (
                <button
                  key={String(val)}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedTf(val)}
                  className={`min-h-[44px] flex-1 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                    active
                      ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {val ? 'True' : 'False'}
                </button>
              );
            })}
          </div>
          <div>
            <label
              htmlFor={`tf-just-${q.id}`}
              className="block text-xs text-slate-500 dark:text-slate-400 mb-1"
            >
              Brief justification (why true or false?)
            </label>
            <input
              id={`tf-just-${q.id}`}
              type="text"
              disabled={submitted}
              value={tfJustification}
              onChange={(e) => setTfJustification(e.target.value)}
              placeholder="Write a one-line physical reason..."
              className="w-full min-h-[44px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      )}

      {q.type === 'fill-term' && (
        <div className="space-y-1.5">
          {q.hint && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hint: <RichText text={q.hint} />
            </p>
          )}
          <input
            type="text"
            disabled={submitted}
            value={fillText}
            onChange={(e) => setFillText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && canCheck && !submitted) handleCheck();
            }}
            placeholder="Type the exact term..."
            className="w-full min-h-[44px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>
      )}

      {q.type === 'order-steps' && (
        <ol className="space-y-2">
          {orderedSteps.map((step, sIdx) => {
            const matchesPos = submitted && step === q.correctOrder[sIdx];
            return (
              <li
                key={step}
                className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${
                  submitted
                    ? matchesPos
                      ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 text-slate-900 dark:text-slate-100'
                      : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 text-slate-900 dark:text-slate-100'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-slate-800 dark:text-slate-200'
                }`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {sIdx + 1}.
                  </span>
                  <span>
                    <RichText text={step} />
                  </span>
                </div>
                {!submitted && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label="Move step up"
                      disabled={sIdx === 0}
                      onClick={() => moveStep(sIdx, -1)}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-white dark:hover:bg-slate-800"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move step down"
                      disabled={sIdx === orderedSteps.length - 1}
                      onClick={() => moveStep(sIdx, 1)}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-white dark:hover:bg-slate-800"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {q.type === 'match-pairs' && (
        <div className="space-y-2.5">
          {q.pairs.map((pair) => {
            const pairOk = submitted && matchSelections[pair.left] === pair.right;
            return (
              <div
                key={pair.left}
                className={`grid gap-2 sm:grid-cols-2 items-center rounded-lg border p-3 ${
                  submitted
                    ? pairOk
                      ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
                      : 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  <RichText text={pair.left} />
                </span>
                <select
                  disabled={submitted}
                  value={matchSelections[pair.left] ?? ''}
                  onChange={(e) =>
                    setMatchSelections((prev) => ({
                      ...prev,
                      [pair.left]: e.target.value,
                    }))
                  }
                  className="min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100"
                >
                  <option value="">Select match...</option>
                  {shuffledRight.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      )}

      {!submitted ? (
        <div className="no-print pt-1">
          <button
            type="button"
            disabled={!canCheck}
            onClick={handleCheck}
            className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              canCheck
                ? 'bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            Check answer
          </button>
        </div>
      ) : (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1.5 text-sm">
                <p
                  className={`font-semibold ${
                    isCorrect
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : 'text-rose-800 dark:text-rose-300'
                  }`}
                >
                  {isCorrect ? 'Correct' : 'Incorrect — review the explanation below'}
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <RichText text={q.explanation} />
                </p>
                {q.type === 'true-false' && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold">Model justification: </span>
                    <RichText text={q.justificationKey} />
                  </p>
                )}
                {q.type === 'fill-term' && !isCorrect && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold">Accepted terms: </span>
                    {q.acceptedAnswers.map((ans, idx) => (
                      <span key={idx}>
                        {idx > 0 && ' / '}
                        <RichText text={ans} />
                      </span>
                    ))}
                  </p>
                )}
                {q.type === 'order-steps' && !isCorrect && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold">Correct order: </span>
                    {q.correctOrder.map((step, idx) => (
                      <span key={idx}>
                        {idx > 0 && ' → '}
                        <RichText text={step} />
                      </span>
                    ))}
                  </p>
                )}
                {reviewState && (
                  <p className="font-mono text-xs text-sky-700 dark:text-sky-400 tabular-nums pt-0.5">
                    Leitner Box {prevBox ?? reviewState.box} → Box {reviewState.box} · Next due{' '}
                    {reviewState.dueDate}
                  </p>
                )}
              </div>
            </div>

            {!isCorrect && (
              <button
                type="button"
                onClick={handleRetryThis}
                className="no-print min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry
              </button>
            )}
          </div>

          <div className="no-print">
            <ConfidencePicker
              value={confidence}
              onChange={handleConfidenceChange}
              label="Rate your confidence on this question (adjusts next review date)"
            />
          </div>
        </div>
      )}
    </article>
  );
}

export function QuizEngine({
  questions,
  reviewStates,
  onRecordReview,
  title = 'Retrieval Practice',
}: QuizEngineProps) {
  const [attempts, setAttempts] = useState<Record<string, SessionAttempt>>({});
  const [filterMissedOnly, setFilterMissedOnly] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(0);

  const attemptList = Object.values(attempts);
  const answeredCount = attemptList.length;
  const correctCount = attemptList.filter((a) => a.isCorrect).length;
  const missedCount = answeredCount - correctCount;

  const visibleQuestions = filterMissedOnly
    ? questions.filter((q) => attempts[q.id] && !attempts[q.id].isCorrect)
    : questions;

  const handleRecordAttempt = (qId: string, attempt: SessionAttempt) => {
    setAttempts((prev) => ({ ...prev, [qId]: attempt }));
  };

  const handleResetMissed = () => {
    setFilterMissedOnly(true);
    setSessionSeed((s) => s + 1);
    setAttempts((prev) => {
      const next: Record<string, SessionAttempt> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (v.isCorrect) next[k] = v;
      }
      return next;
    });
  };

  return (
    <section
      id="retrieval-practice"
      aria-labelledby="retrieval-practice-heading"
      className="space-y-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h2
            id="retrieval-practice-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {questions.length} {questions.length === 1 ? 'question' : 'questions'}
            {answeredCount > 0 &&
              ` · Session score: ${correctCount}/${answeredCount} (${Math.round(
                (correctCount / answeredCount) * 100
              )}%)`}
          </p>
        </div>

        {answeredCount > 0 && (
          <div className="no-print flex items-center gap-2 text-xs">
            {missedCount > 0 && (
              <button
                type="button"
                onClick={handleResetMissed}
                className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Retry {missedCount} missed
              </button>
            )}
            {filterMissedOnly && (
              <button
                type="button"
                onClick={() => setFilterMissedOnly(false)}
                className="min-h-[36px] px-3 py-1.5 rounded-lg text-sky-700 dark:text-sky-400 font-medium hover:underline whitespace-nowrap"
              >
                Show all questions
              </button>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {visibleQuestions.map((q, idx) => (
          <QuestionCard
            key={`${q.id}-${sessionSeed}`}
            q={q}
            index={idx}
            attemptKey={sessionSeed}
            reviewState={reviewStates[`quiz:${q.id}`]}
            onAttemptRecorded={handleRecordAttempt}
            onRecordReview={onRecordReview}
          />
        ))}
      </div>
    </section>
  );
}
