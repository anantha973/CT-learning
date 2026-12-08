import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Clock,
  Eye,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ALL_TOPICS_DATA } from '../content/topics';
import { getTopicMeta } from '../content/curriculum';
import { navigateTo } from '../lib/router';
import type {
  ConfidenceRating,
  ExamAnswerItem,
  QuizQuestion,
  StudyProgressStore,
} from '../types/study';
import { RichText } from '../components/study/MathFormula';

interface ExamModePageProps {
  store: StudyProgressStore;
  onRecordReview: (params: {
    itemId: string;
    topicId: string;
    kind: 'quiz' | 'flashcard';
    isCorrect: boolean;
    confidence: ConfidenceRating;
  }) => void;
  onSaveDraft: (key: string, value: string) => void;
}

type ExamPhase = 'setup' | 'active' | 'review';
type WrittenModelLength = 'oneSentence' | 'fiveLines' | 'fullParagraph';

interface WrittenExamPrompt extends ExamAnswerItem {
  topicId: string;
  topicTitle: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function interleaveByTopic<T extends { topicId: string }>(
  items: T[],
  limit: number
): T[] {
  const buckets = new Map<string, T[]>();
  for (const item of shuffleArray(items)) {
    const arr = buckets.get(item.topicId) ?? [];
    arr.push(item);
    buckets.set(item.topicId, arr);
  }
  const result: T[] = [];
  const topicKeys = shuffleArray(Array.from(buckets.keys()));
  let safety = 0;
  while (result.length < limit && safety < 500) {
    safety++;
    let added = false;
    for (const key of topicKeys) {
      if (result.length >= limit) break;
      const bucket = buckets.get(key);
      if (bucket && bucket.length > 0) {
        const nextItem = bucket.shift()!;
        result.push(nextItem);
        added = true;
      }
    }
    if (!added) break;
  }
  return result;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function ExamModePage({
  store,
  onRecordReview,
  onSaveDraft,
}: ExamModePageProps) {
  const orderedTopics = useMemo(
    () => [...ALL_TOPICS_DATA].sort((a, b) => a.meta.order - b.meta.order),
    []
  );

  // Setup state
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(() =>
    orderedTopics.map((t) => t.meta.id)
  );
  const [retrievalCount, setRetrievalCount] = useState<number>(12);
  const [writtenCount, setWrittenCount] = useState<number>(3);
  const [durationMinutes, setDurationMinutes] = useState<number>(30);

  // Active exam state
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [retrievalDeck, setRetrievalDeck] = useState<QuizQuestion[]>([]);
  const [writtenDeck, setWrittenDeck] = useState<WrittenExamPrompt[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(30 * 60);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [timeExpired, setTimeExpired] = useState<boolean>(false);

  // User responses for Part A
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [orderAnswers, setOrderAnswers] = useState<Record<string, string[]>>({});
  const [matchAnswers, setMatchAnswers] = useState<
    Record<string, Record<string, string>>
  >({});
  const [matchRightOptions, setMatchRightOptions] = useState<
    Record<string, string[]>
  >({});

  // User responses / review state for Part B
  const [peekedWritten, setPeekedWritten] = useState<Record<string, boolean>>({});
  const [writtenTab, setWrittenTab] = useState<
    Record<string, WrittenModelLength>
  >({});
  const [writtenRatings, setWrittenRatings] = useState<
    Record<string, 'confident' | 'partial' | 'missed'>
  >({});
  const [checkedKeyTerms, setCheckedKeyTerms] = useState<
    Record<string, Record<string, boolean>>
  >({});
  const [loggedMissedToLeitner, setLoggedMissedToLeitner] = useState(false);

  const toggleTopic = (id: string) => {
    setSelectedTopicIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const evaluateQuestion = useCallback(
    (q: QuizQuestion): boolean => {
      if (q.type === 'mcq') {
        return mcqAnswers[q.id] === q.correctIndex;
      }
      if (q.type === 'true-false') {
        return tfAnswers[q.id] === q.correctAnswer;
      }
      if (q.type === 'fill-term') {
        const val = normalizeAnswer(fillAnswers[q.id] ?? '');
        return q.acceptedAnswers.some((a) => normalizeAnswer(a) === val);
      }
      if (q.type === 'order-steps') {
        const current = orderAnswers[q.id] ?? [];
        return (
          current.length === q.correctOrder.length &&
          current.every((step, idx) => step === q.correctOrder[idx])
        );
      }
      if (q.type === 'match-pairs') {
        const current = matchAnswers[q.id] ?? {};
        return q.pairs.every((p) => current[p.left] === p.right);
      }
      return false;
    },
    [mcqAnswers, tfAnswers, fillAnswers, orderAnswers, matchAnswers]
  );

  const isQuestionAnswered = useCallback(
    (q: QuizQuestion): boolean => {
      if (q.type === 'mcq') return mcqAnswers[q.id] !== undefined;
      if (q.type === 'true-false') return tfAnswers[q.id] !== undefined;
      if (q.type === 'fill-term') return (fillAnswers[q.id] ?? '').trim().length > 0;
      if (q.type === 'order-steps') return (orderAnswers[q.id]?.length ?? 0) > 0;
      if (q.type === 'match-pairs') {
        const m = matchAnswers[q.id] ?? {};
        return q.pairs.every((p) => Boolean(m[p.left]));
      }
      return false;
    },
    [mcqAnswers, tfAnswers, fillAnswers, orderAnswers, matchAnswers]
  );

  const handleStartExam = () => {
    const chosenTopics = orderedTopics.filter((t) =>
      selectedTopicIds.includes(t.meta.id)
    );
    if (chosenTopics.length === 0) return;

    const allQuiz = chosenTopics.flatMap((t) => t.quiz);
    const pickedQuiz = interleaveByTopic(allQuiz, retrievalCount);

    const allWritten: WrittenExamPrompt[] = chosenTopics.flatMap((t) =>
      (t.examQuestions ?? []).map((eq) => ({
        ...eq,
        topicId: t.meta.id,
        topicTitle: t.meta.shortTitle,
      }))
    );
    const pickedWritten = interleaveByTopic(allWritten, writtenCount);

    // Initialize scrambled states for order-steps and match-pairs
    const initOrder: Record<string, string[]> = {};
    const initMatchOpts: Record<string, string[]> = {};
    for (const q of pickedQuiz) {
      if (q.type === 'order-steps') {
        let scrambled = shuffleArray(q.correctOrder);
        if (
          scrambled.length > 1 &&
          scrambled.every((s, idx) => s === q.correctOrder[idx])
        ) {
          scrambled = [...scrambled.slice(1), scrambled[0]];
        }
        initOrder[q.id] = scrambled;
      } else if (q.type === 'match-pairs') {
        initMatchOpts[q.id] = shuffleArray(q.pairs.map((p) => p.right));
      }
    }

    setRetrievalDeck(pickedQuiz);
    setWrittenDeck(pickedWritten);
    setMcqAnswers({});
    setTfAnswers({});
    setFillAnswers({});
    setOrderAnswers(initOrder);
    setMatchAnswers({});
    setMatchRightOptions(initMatchOpts);
    setPeekedWritten({});
    setWrittenTab({});
    setWrittenRatings({});
    setCheckedKeyTerms({});
    setLoggedMissedToLeitner(false);
    setSecondsLeft(durationMinutes * 60);
    setIsPaused(false);
    setTimeExpired(false);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishExam = useCallback((expired = false) => {
    setTimeExpired(expired);
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Countdown tick
  useEffect(() => {
    if (phase !== 'active' || isPaused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          handleFinishExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, isPaused, handleFinishExam]);

  const moveOrderStep = (qId: string, index: number, delta: -1 | 1) => {
    setOrderAnswers((prev) => {
      const list = [...(prev[qId] ?? [])];
      const target = index + delta;
      if (target < 0 || target >= list.length) return prev;
      [list[index], list[target]] = [list[target], list[index]];
      return { ...prev, [qId]: list };
    });
  };

  // Review metrics
  const gradedResults = useMemo(() => {
    if (phase !== 'review') return null;
    const perQuestion = retrievalDeck.map((q) => ({
      question: q,
      correct: evaluateQuestion(q),
    }));
    const correctCount = perQuestion.filter((r) => r.correct).length;
    const byTopic = new Map<
      string,
      { topicId: string; title: string; correct: number; total: number }
    >();
    for (const r of perQuestion) {
      const meta = getTopicMeta(r.question.topicId);
      const existing = byTopic.get(r.question.topicId) ?? {
        topicId: r.question.topicId,
        title: meta?.shortTitle ?? r.question.topicId,
        correct: 0,
        total: 0,
      };
      existing.total += 1;
      if (r.correct) existing.correct += 1;
      byTopic.set(r.question.topicId, existing);
    }
    return {
      perQuestion,
      correctCount,
      total: perQuestion.length,
      missed: perQuestion.filter((r) => !r.correct).map((r) => r.question),
      topicBreakdown: Array.from(byTopic.values()),
    };
  }, [phase, retrievalDeck, evaluateQuestion]);

  const handleLogAllMissedToLeitner = () => {
    if (!gradedResults) return;
    for (const r of gradedResults.perQuestion) {
      onRecordReview({
        itemId: r.question.id,
        topicId: r.question.topicId,
        kind: 'quiz',
        isCorrect: r.correct,
        confidence: r.correct ? 4 : 1,
      });
    }
    setLoggedMissedToLeitner(true);
  };

  const totalPoolRetrieval = useMemo(
    () =>
      orderedTopics
        .filter((t) => selectedTopicIds.includes(t.meta.id))
        .reduce((acc, t) => acc + t.quiz.length, 0),
    [orderedTopics, selectedTopicIds]
  );

  const totalPoolWritten = useMemo(
    () =>
      orderedTopics
        .filter((t) => selectedTopicIds.includes(t.meta.id))
        .reduce((acc, t) => acc + (t.examQuestions?.length ?? 0), 0),
    [orderedTopics, selectedTopicIds]
  );

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Timed Practice Exam · Retrieval + Written Theory
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Exam Mode
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Simulate an OvGU written Computed Tomography theory exam: a timed mix of
          cross-topic retrieval questions plus open-ended written theory prompts scored
          against 1-sentence, 5-line, and full-paragraph model answers.
        </p>
      </header>

      {/* PHASE 1: SETUP */}
      {phase === 'setup' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                1. Choose Exam Topics ({selectedTopicIds.length}/8 selected)
              </h2>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedTopicIds(orderedTopics.map((t) => t.meta.id))
                  }
                  className="text-sky-700 dark:text-sky-400 hover:underline font-medium"
                >
                  All 8 Topics
                </button>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedTopicIds(
                      orderedTopics.slice(0, 4).map((t) => t.meta.id)
                    )
                  }
                  className="text-sky-700 dark:text-sky-400 hover:underline font-medium"
                >
                  Lecture 1: Physics &amp; HU (1–4)
                </button>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedTopicIds(
                      orderedTopics.slice(4).map((t) => t.meta.id)
                    )
                  }
                  className="text-sky-700 dark:text-sky-400 hover:underline font-medium"
                >
                  Lecture 2: Math, ART, Radon &amp; FBP (5–8)
                </button>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {orderedTopics.map((t) => {
                const checked = selectedTopicIds.includes(t.meta.id);
                return (
                  <label
                    key={t.meta.id}
                    className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition-colors ${
                      checked
                        ? 'border-sky-400 dark:border-sky-600 bg-sky-50/60 dark:bg-sky-950/35'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTopic(t.meta.id)}
                      className="mt-1 rounded border-slate-300 text-sky-700"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span className="font-mono text-xs text-sky-700 dark:text-sky-400 mr-1.5">
                          {String(t.meta.order).padStart(2, '0')}.
                        </span>
                        {t.meta.shortTitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        {t.quiz.length} retrieval Qs · {t.examQuestions?.length ?? 0}{' '}
                        written prompts
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              2. Configure Length &amp; Timer
            </h2>

            <div className="grid gap-5 sm:grid-cols-3">
              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                  Part A: Retrieval Questions
                </span>
                <select
                  value={retrievalCount}
                  onChange={(e) => setRetrievalCount(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100"
                >
                  {[8, 12, 16, 20].map((n) => (
                    <option key={n} value={n}>
                      {n} mixed questions
                    </option>
                  ))}
                </select>
                <span className="text-slate-500 block">
                  Available in selected topics: {totalPoolRetrieval}
                </span>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                  Part B: Written Theory Prompts
                </span>
                <select
                  value={writtenCount}
                  onChange={(e) => setWrittenCount(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100"
                >
                  {[2, 3, 4, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} written prompts
                    </option>
                  ))}
                </select>
                <span className="text-slate-500 block">
                  Available in selected topics: {totalPoolWritten}
                </span>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                  Countdown Duration
                </span>
                <select
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100"
                >
                  {[15, 30, 45, 60].map((m) => (
                    <option key={m} value={m}>
                      {m} minutes
                    </option>
                  ))}
                </select>
                <span className="text-slate-500 block">
                  Auto-submits when clock hits 00:00
                </span>
              </label>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Questions are interleaved across topics so consecutive items never come from
                the same lecture section when multiple topics are selected.
              </p>
              <button
                type="button"
                disabled={selectedTopicIds.length === 0}
                onClick={handleStartExam}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 text-sm font-semibold disabled:opacity-40"
              >
                <GraduationCap className="h-4 w-4" />
                Start Timed Exam
              </button>
            </div>
          </section>
        </div>
      )}

      {/* PHASE 2: ACTIVE TIMED EXAM */}
      {phase === 'active' && (
        <div className="space-y-8">
          {/* Sticky Timer & Status Bar */}
          <div className="sticky top-14 lg:top-2 z-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div
                className={`inline-flex items-center gap-2 font-mono text-lg font-bold tabular-nums px-3 py-1 rounded-lg ${
                  secondsLeft <= 300
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{formatClock(secondsLeft)}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                )}
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums hidden sm:inline">
                Part A answered:{' '}
                {retrievalDeck.filter((q) => isQuestionAnswered(q)).length}/
                {retrievalDeck.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleFinishExam(false)}
                className="min-h-[38px] px-4 py-1.5 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold"
              >
                Finish &amp; Grade Exam
              </button>
            </div>
          </div>

          {/* Part A: Retrieval Questions */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Part A — Mixed Retrieval ({retrievalDeck.length} Questions)
              </h2>
              <span className="text-xs text-slate-500">
                Answers graded upon submission
              </span>
            </div>

            <div className="space-y-5">
              {retrievalDeck.map((q, idx) => {
                const topic = getTopicMeta(q.topicId);
                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                        Question {idx + 1} · {q.bloomLevel}
                      </span>
                      <span>{topic?.shortTitle ?? q.topicId}</span>
                    </div>

                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                      <RichText text={q.prompt} />
                    </p>

                    {q.type === 'mcq' && (
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = mcqAnswers[q.id] === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors ${
                                selected
                                  ? 'border-sky-600 bg-sky-50/70 dark:bg-sky-950/50 text-slate-900 dark:text-slate-100 font-medium'
                                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                              }`}
                            >
                              <span className="font-mono text-xs text-slate-400 mr-2.5">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              <RichText text={opt} />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'true-false' && (
                      <div className="flex flex-wrap gap-3">
                        {([true, false] as const).map((val) => {
                          const selected = tfAnswers[q.id] === val;
                          return (
                            <button
                              key={String(val)}
                              type="button"
                              onClick={() =>
                                setTfAnswers((prev) => ({ ...prev, [q.id]: val }))
                              }
                              className={`min-h-[42px] px-5 py-2 rounded-lg border text-sm font-medium transition-colors ${
                                selected
                                  ? 'border-sky-600 bg-sky-50/70 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200'
                                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                              }`}
                            >
                              {val ? 'True' : 'False'}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'fill-term' && (
                      <div className="space-y-1.5">
                        <input
                          type="text"
                          value={fillAnswers[q.id] ?? ''}
                          onChange={(e) =>
                            setFillAnswers((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder={q.hint ? `Hint: ${q.hint}` : 'Type exact term or value...'}
                          className="w-full max-w-md min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 text-sm text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    )}

                    {q.type === 'order-steps' && (
                      <div className="space-y-2">
                        {(orderAnswers[q.id] ?? q.correctOrder).map((step, sIdx, arr) => (
                          <div
                            key={`${q.id}-${sIdx}`}
                            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                          >
                            <span className="text-slate-800 dark:text-slate-200">
                              <span className="font-mono text-xs text-slate-400 mr-2">
                                {sIdx + 1}.
                              </span>
                              <RichText text={step} />
                            </span>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={sIdx === 0}
                                onClick={() => moveOrderStep(q.id, sIdx, -1)}
                                aria-label="Move step up"
                                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-white dark:hover:bg-slate-800"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={sIdx === arr.length - 1}
                                onClick={() => moveOrderStep(q.id, sIdx, 1)}
                                aria-label="Move step down"
                                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-white dark:hover:bg-slate-800"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type === 'match-pairs' && (
                      <div className="space-y-2.5">
                        {q.pairs.map((pair, pIdx) => (
                          <div
                            key={pIdx}
                            className="grid gap-2 sm:grid-cols-2 items-center rounded-lg border border-slate-200 dark:border-slate-800 p-3"
                          >
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              <RichText text={pair.left} />
                            </span>
                            <select
                              value={matchAnswers[q.id]?.[pair.left] ?? ''}
                              onChange={(e) =>
                                setMatchAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: {
                                    ...(prev[q.id] ?? {}),
                                    [pair.left]: e.target.value,
                                  },
                                }))
                              }
                              className="min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs text-slate-900 dark:text-slate-100"
                            >
                              <option value="">Select match...</option>
                              {(matchRightOptions[q.id] ?? q.pairs.map((x) => x.right)).map(
                                (rOpt, rIdx) => (
                                  <option key={rIdx} value={rOpt}>
                                    {rOpt}
                                  </option>
                                )
                              )}
                            </select>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Part B: Written Theory Prompts */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Part B — Written Theory Prompts ({writtenDeck.length} Prompts)
              </h2>
              <span className="text-xs text-slate-500">
                Draft your answer first, then compare against 3 model lengths
              </span>
            </div>

            <div className="space-y-5">
              {writtenDeck.map((item, idx) => {
                const draftKey = `exam-written:${item.id}`;
                const draft = store.writtenDrafts[draftKey] ?? '';
                const peeked = Boolean(peekedWritten[item.id]);
                const activeLen = writtenTab[item.id] ?? 'fiveLines';

                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                        Written Prompt {idx + 1} · {item.topicTitle}
                      </span>
                      <span className="font-mono">{item.sourceTag}</span>
                    </div>

                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      <RichText text={item.question} />
                    </h3>

                    <textarea
                      rows={5}
                      value={draft}
                      onChange={(e) => onSaveDraft(draftKey, e.target.value)}
                      placeholder="Write your exam answer here (aim for key physics/math terms, equations, and clear causal reasoning)..."
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm text-slate-900 dark:text-slate-100"
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500 tabular-nums">
                        {draft.trim().split(/\s+/).filter(Boolean).length} words written
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPeekedWritten((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {peeked ? 'Hide model answers' : 'Check 3-length model answers now'}
                      </button>
                    </div>

                    {peeked && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {(
                            [
                              ['oneSentence', '1-Sentence'],
                              ['fiveLines', '5-Line Exam'],
                              ['fullParagraph', 'Full Paragraph'],
                            ] as const
                          ).map(([key, label]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() =>
                                setWrittenTab((prev) => ({ ...prev, [item.id]: key }))
                              }
                              className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
                                activeLen === key
                                  ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          <RichText text={item[activeLen]} />
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => handleFinishExam(false)}
              className="min-h-[44px] px-6 py-2.5 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 text-sm font-semibold"
            >
              Finish &amp; Grade Exam
            </button>
          </div>
        </div>
      )}

      {/* PHASE 3: GRADED REVIEW */}
      {phase === 'review' && gradedResults && (
        <div className="space-y-8">
          {timeExpired && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-5 py-3.5 text-sm font-medium text-amber-900 dark:text-amber-200">
              Time reached 00:00 — your exam was automatically submitted for grading.
            </div>
          )}

          {/* Summary Card */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  Exam Summary
                </p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  Part A Score: {gradedResults.correctCount} / {gradedResults.total} (
                  {gradedResults.total > 0
                    ? Math.round((gradedResults.correctCount / gradedResults.total) * 100)
                    : 0}
                  %)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  Time used: {formatClock(durationMinutes * 60 - secondsLeft)} of{' '}
                  {durationMinutes}:00
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={loggedMissedToLeitner}
                  onClick={handleLogAllMissedToLeitner}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold disabled:opacity-50"
                >
                  {loggedMissedToLeitner
                    ? 'Logged to Spaced Review Queue'
                    : 'Sync Results to Leitner Review Queue'}
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  New Exam
                </button>
              </div>
            </div>

            {/* Per-topic breakdown */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {gradedResults.topicBreakdown.map((tb) => {
                const pct = Math.round((tb.correct / tb.total) * 100);
                return (
                  <button
                    key={tb.topicId}
                    type="button"
                    onClick={() => navigateTo({ name: 'topic', topicId: tb.topicId })}
                    className="text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-sky-400 p-3.5 space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {tb.title}
                    </p>
                    <p className="font-mono text-sm font-bold tabular-nums text-slate-800 dark:text-slate-200">
                      {tb.correct}/{tb.total} ({pct}%)
                    </p>
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full ${
                          pct >= 80
                            ? 'bg-emerald-500'
                            : pct >= 50
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Part B Written Model Answer Comparison */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Part B — Written Theory Review (All 3 Model Answer Lengths)
            </h2>
            <div className="space-y-6">
              {writtenDeck.map((item, idx) => {
                const draftKey = `exam-written:${item.id}`;
                const draft = store.writtenDrafts[draftKey] ?? '';
                const rating = writtenRatings[item.id];
                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        Prompt {idx + 1}. <RichText text={item.question} />
                      </h3>
                      <span className="font-mono text-xs text-slate-500">
                        {item.topicTitle} · {item.sourceTag}
                      </span>
                    </div>

                    <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Your Written Answer
                      </p>
                      <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                        {draft.trim() ? draft : 'No answer typed during the exam.'}
                      </p>
                    </div>

                    {/* All three model lengths stacked clearly */}
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="rounded-lg border border-sky-200 dark:border-sky-900/70 bg-sky-50/50 dark:bg-sky-950/30 p-4 space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                          1-Sentence Model
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          <RichText text={item.oneSentence} />
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-4 space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          5-Line Exam Model
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          <RichText text={item.fiveLines} />
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-4 space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          Full-Paragraph Model
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          <RichText text={item.fullParagraph} />
                        </p>
                      </div>
                    </div>

                    {/* Key Terms Checklist + Self-Rating */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Did you hit these key terms?
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.keyTerms.map((term) => {
                            const hit = Boolean(checkedKeyTerms[item.id]?.[term]);
                            return (
                              <label
                                key={term}
                                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs cursor-pointer ${
                                  hit
                                    ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={hit}
                                  onChange={() =>
                                    setCheckedKeyTerms((prev) => ({
                                      ...prev,
                                      [item.id]: {
                                        ...(prev[item.id] ?? {}),
                                        [term]: !hit,
                                      },
                                    }))
                                  }
                                  className="rounded border-slate-300 text-emerald-600"
                                />
                                <span>{term}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {(
                          [
                            ['confident', 'Confident'],
                            ['partial', 'Partial'],
                            ['missed', 'Missed'],
                          ] as const
                        ).map(([rKey, rLabel]) => (
                          <button
                            key={rKey}
                            type="button"
                            onClick={() =>
                              setWrittenRatings((prev) => ({
                                ...prev,
                                [item.id]: rKey,
                              }))
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                              rating === rKey
                                ? rKey === 'confident'
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : rKey === 'partial'
                                    ? 'bg-amber-500 text-white border-amber-500'
                                    : 'bg-rose-600 text-white border-rose-600'
                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {rLabel}
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Part A Detailed Question Review */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Part A — Question-by-Question Review
            </h2>
            <div className="space-y-4">
              {gradedResults.perQuestion.map(({ question: q, correct }, idx) => (
                <article
                  key={q.id}
                  className={`rounded-xl border p-5 space-y-2.5 ${
                    correct
                      ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20'
                      : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        correct
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {correct ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      Q{idx + 1} · {correct ? 'Correct' : 'Needs Review'}
                    </span>
                    <span className="font-mono text-slate-500">{q.sourceTag}</span>
                  </div>

                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    <RichText text={q.prompt} />
                  </p>

                  {!correct && q.type === 'mcq' && (
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Correct answer: </span>
                      <RichText text={q.options[q.correctIndex]} />
                    </p>
                  )}
                  {!correct && q.type === 'true-false' && (
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Correct answer: </span>
                      {q.correctAnswer ? 'True' : 'False'} —{' '}
                      <RichText text={q.justificationKey} />
                    </p>
                  )}
                  {!correct && q.type === 'fill-term' && (
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Accepted answers: </span>
                      {q.acceptedAnswers.map((ans, i) => (
                        <span key={i}>
                          {i > 0 && ' / '}
                          <RichText text={ans} />
                        </span>
                      ))}
                    </p>
                  )}
                  {!correct && q.type === 'order-steps' && (
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Correct order: </span>
                      {q.correctOrder.map((step, i) => (
                        <span key={i}>
                          {i > 0 && ' → '}
                          <RichText text={step} />
                        </span>
                      ))}
                    </p>
                  )}
                  {!correct && q.type === 'match-pairs' && (
                    <ul className="text-xs text-slate-700 dark:text-slate-300 list-disc pl-5 space-y-0.5">
                      {q.pairs.map((p, i) => (
                        <li key={i}>
                          <RichText text={p.left} /> → <RichText text={p.right} />
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <RichText text={q.explanation} />
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
