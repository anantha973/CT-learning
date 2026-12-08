import type {
  Concept,
  ConfidenceRating,
  LeitnerItemState,
  QuizQuestion,
  StudyProgressStore,
  TopicData,
} from '../types/study';

// Leitner intervals in days for boxes 1..5
const BOX_INTERVALS_DAYS: Record<1 | 2 | 3 | 4 | 5, number> = {
  1: 1,
  2: 2,
  3: 4,
  4: 8,
  5: 16,
};

export function todayIsoDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(baseIso: string, days: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return todayIsoDate(dt);
}

/**
 * Leitner-style spaced repetition update incorporating correctness and 1-5 confidence.
 * Wrong answers or low confidence (1-2) reset to Box 1 for immediate/next-day review.
 */
export function computeNextLeitnerState(
  prev: LeitnerItemState | undefined,
  params: {
    itemId: string;
    topicId: string;
    kind: 'quiz' | 'flashcard';
    isCorrect: boolean;
    confidence: ConfidenceRating;
  },
  now = new Date()
): LeitnerItemState {
  const today = todayIsoDate(now);
  const currentBox = prev?.box ?? 1;

  let nextBox: 1 | 2 | 3 | 4 | 5;
  let intervalDays: number;

  if (!params.isCorrect || params.confidence <= 2) {
    nextBox = 1;
    intervalDays = 1;
  } else if (params.confidence === 3) {
    // Correct but hesitant: keep box (or step to 2 max if at 1)
    nextBox = currentBox === 1 ? 2 : currentBox;
    intervalDays = Math.max(1, Math.floor(BOX_INTERVALS_DAYS[nextBox] * 0.75));
  } else {
    // Correct and confident (4 or 5): advance one Leitner box
    nextBox = Math.min(5, currentBox + 1) as 1 | 2 | 3 | 4 | 5;
    intervalDays = BOX_INTERVALS_DAYS[nextBox];
  }

  return {
    itemId: params.itemId,
    topicId: params.topicId,
    kind: params.kind,
    box: nextBox,
    dueDate: addDaysIso(today, intervalDays),
    confidence: params.confidence,
    attempts: (prev?.attempts ?? 0) + 1,
    correctCount: (prev?.correctCount ?? 0) + (params.isCorrect ? 1 : 0),
    lastReviewedAt: now.toISOString(),
  };
}

export type ReviewQueueItem =
  | {
      itemId: string;
      topicId: string;
      topicTitle: string;
      kind: 'quiz';
      question: QuizQuestion;
      state: LeitnerItemState | null;
      priority: number;
    }
  | {
      itemId: string;
      topicId: string;
      topicTitle: string;
      kind: 'flashcard';
      concept: Concept;
      state: LeitnerItemState | null;
      priority: number;
    };

/**
 * Builds today's mixed review queue across all topics, prioritizing:
 * 1. Overdue items with lowest confidence & lowest Leitner box
 * 2. Items due today
 * 3. Unseen items from topics the learner has already skimmed or read
 * Capped at `store.dailyReviewCap` and interleaved across topics.
 */
export function buildDailyReviewQueue(
  topics: TopicData[],
  store: StudyProgressStore,
  now = new Date()
): { dueNow: ReviewQueueItem[]; totalDueCount: number } {
  const today = todayIsoDate(now);
  const candidates: ReviewQueueItem[] = [];

  for (const topic of topics) {
    const topicState = store.topicProgress[topic.meta.id];
    const hasStartedTopic = Boolean(
      topicState?.skimmed || topicState?.deepRead || topicState?.confidence
    );

    for (const q of topic.quiz) {
      const itemId = `quiz:${q.id}`;
      const rev = store.itemReviews[itemId] ?? null;
      if (rev && rev.dueDate <= today) {
        const overdueBonus = rev.dueDate < today ? 30 : 15;
        const lowConfBonus = (6 - rev.confidence) * 8;
        const lowBoxBonus = (6 - rev.box) * 4;
        candidates.push({
          itemId,
          topicId: topic.meta.id,
          topicTitle: topic.meta.shortTitle,
          kind: 'quiz',
          question: q,
          state: rev,
          priority: 100 + overdueBonus + lowConfBonus + lowBoxBonus,
        });
      } else if (!rev && hasStartedTopic) {
        candidates.push({
          itemId,
          topicId: topic.meta.id,
          topicTitle: topic.meta.shortTitle,
          kind: 'quiz',
          question: q,
          state: null,
          priority: 50 + topic.meta.importance * 5,
        });
      }
    }

    for (const concept of topic.concepts) {
      const itemId = `card:${concept.id}`;
      const rev = store.itemReviews[itemId] ?? null;
      if (rev && rev.dueDate <= today) {
        const overdueBonus = rev.dueDate < today ? 25 : 12;
        const lowConfBonus = (6 - rev.confidence) * 7;
        candidates.push({
          itemId,
          topicId: topic.meta.id,
          topicTitle: topic.meta.shortTitle,
          kind: 'flashcard',
          concept,
          state: rev,
          priority: 95 + overdueBonus + lowConfBonus,
        });
      } else if (!rev && hasStartedTopic) {
        candidates.push({
          itemId,
          topicId: topic.meta.id,
          topicTitle: topic.meta.shortTitle,
          kind: 'flashcard',
          concept,
          state: null,
          priority: 40 + topic.meta.importance * 4,
        });
      }
    }
  }

  // Group by topic and round-robin interleave highest-priority items across topics
  const byTopic = new Map<string, ReviewQueueItem[]>();
  for (const item of candidates) {
    const list = byTopic.get(item.topicId) ?? [];
    list.push(item);
    byTopic.set(item.topicId, list);
  }
  for (const list of byTopic.values()) {
    list.sort((a, b) => b.priority - a.priority);
  }

  const mixed: ReviewQueueItem[] = [];
  const topicIds = Array.from(byTopic.keys());
  let remaining = true;
  while (remaining) {
    remaining = false;
    for (const tid of topicIds) {
      const bucket = byTopic.get(tid);
      if (bucket && bucket.length > 0) {
        mixed.push(bucket.shift()!);
        remaining = true;
      }
    }
  }

  return {
    dueNow: mixed.slice(0, store.dailyReviewCap),
    totalDueCount: mixed.length,
  };
}

export function getLeitnerDistribution(
  store: StudyProgressStore
): Record<1 | 2 | 3 | 4 | 5, number> {
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const item of Object.values(store.itemReviews)) {
    counts[item.box] += 1;
  }
  return counts;
}
