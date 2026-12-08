import type { StudyProgressStore, TopicMeta } from '../types/study';
import { addDaysIso, todayIsoDate } from './spacedRepetition';

export type StudyPassNumber = 1 | 2 | 3;

export interface StudyPlanDay {
  dayIndex: number;
  dateIso: string;
  pass: StudyPassNumber;
  passLabel: string;
  tasks: {
    topicId?: string;
    label: string;
    minutes: number;
    kind: 'skim' | 'deep' | 'retrieval';
  }[];
  totalMinutes: number;
}

export interface NextRecommendedAction {
  title: string;
  description: string;
  routeHash: string;
  ctaLabel: string;
}

export function daysUntilDate(targetIso: string | null, now = new Date()): number | null {
  if (!targetIso) return null;
  const today = todayIsoDate(now);
  const [y1, m1, d1] = today.split('-').map(Number);
  const [y2, m2, d2] = targetIso.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
}

/**
 * Generates a 3-pass day-by-day exam preparation plan:
 * - Pass 1 (~20% of days, min 1): Skim all topics via Skim Boxes (in learning-graph order)
 * - Pass 2 (~50% of days, min 1): Deep read highest-importance topics first (3 -> 2 -> 1)
 * - Pass 3 (~30% of days, min 1): Retrieval practice, spaced review, & exam answer drills only
 */
export function generateStudyPlan(
  topics: TopicMeta[],
  examDateIso: string | null,
  now = new Date()
): StudyPlanDay[] {
  if (!examDateIso || topics.length === 0) return [];
  const totalDays = daysUntilDate(examDateIso, now);
  if (totalDays === null || totalDays < 1) return [];

  const cappedDays = Math.min(totalDays, 90);
  const startIso = todayIsoDate(now);

  const pass1Days = Math.max(1, Math.round(cappedDays * 0.2));
  const pass3Days = Math.max(1, Math.round(cappedDays * 0.3));
  const pass2Days = Math.max(1, cappedDays - pass1Days - pass3Days);

  const days: StudyPlanDay[] = [];

  // Pass 1: Skim all topics in prerequisite order
  const orderedForSkim = [...topics].sort((a, b) => a.order - b.order);
  const skimPerDay = Math.ceil(orderedForSkim.length / pass1Days);
  for (let d = 0; d < pass1Days; d++) {
    const slice = orderedForSkim.slice(d * skimPerDay, (d + 1) * skimPerDay);
    const tasks = slice.map((t) => ({
      topicId: t.id,
      label: `Skim: ${t.title}`,
      minutes: t.skimMinutes,
      kind: 'skim' as const,
    }));
    days.push({
      dayIndex: days.length + 1,
      dateIso: addDaysIso(startIso, days.length),
      pass: 1,
      passLabel: 'Pass 1: Skim All Topics',
      tasks:
        tasks.length > 0
          ? tasks
          : [
              {
                label: 'Review all skim boxes & build mental pipeline map',
                minutes: 25,
                kind: 'skim',
              },
            ],
      totalMinutes: tasks.reduce((acc, t) => acc + t.minutes, 0) || 25,
    });
  }

  // Pass 2: Deep read highest-importance topics first (ties broken by prerequisite order)
  const orderedForDeep = [...topics].sort((a, b) => {
    if (b.importance !== a.importance) return b.importance - a.importance;
    return a.order - b.order;
  });
  const deepPerDay = Math.max(1, Math.ceil(orderedForDeep.length / pass2Days));
  for (let d = 0; d < pass2Days; d++) {
    const slice = orderedForDeep.slice(d * deepPerDay, (d + 1) * deepPerDay);
    const tasks: StudyPlanDay['tasks'] = slice.map((t) => ({
      topicId: t.id,
      label: `Deep read (Importance ${t.importance}/3): ${t.title}`,
      minutes: t.deepMinutes,
      kind: 'deep',
    }));
    tasks.push({
      label: 'Today spaced retrieval queue',
      minutes: 15,
      kind: 'retrieval',
    });
    days.push({
      dayIndex: days.length + 1,
      dateIso: addDaysIso(startIso, days.length),
      pass: 2,
      passLabel: 'Pass 2: Deep Study by Importance',
      tasks,
      totalMinutes: tasks.reduce((acc, t) => acc + t.minutes, 0),
    });
  }

  // Pass 3: Retrieval only
  for (let d = 0; d < pass3Days; d++) {
    const isFinalDay = d === pass3Days - 1;
    const tasks: StudyPlanDay['tasks'] = isFinalDay
      ? [
          {
            label: 'Final light retrieval check on lowest-confidence items',
            minutes: 25,
            kind: 'retrieval',
          },
          {
            label: 'Skim formula sheet & exam-trap notes',
            minutes: 20,
            kind: 'retrieval',
          },
        ]
      : [
          {
            label: 'Mixed Today retrieval queue (Leitner Box 1–2 priority)',
            minutes: 30,
            kind: 'retrieval',
          },
          {
            label: 'Written Exam Answer Builder & Explain-it-back drills',
            minutes: 30,
            kind: 'retrieval',
          },
        ];
    days.push({
      dayIndex: days.length + 1,
      dateIso: addDaysIso(startIso, days.length),
      pass: 3,
      passLabel: 'Pass 3: Retrieval Only',
      tasks,
      totalMinutes: tasks.reduce((acc, t) => acc + t.minutes, 0),
    });
  }

  return days;
}

export function computeNextRecommendedAction(
  topics: TopicMeta[],
  store: StudyProgressStore,
  dueCount: number
): NextRecommendedAction {
  if (topics.length === 0) {
    return {
      title: 'Upload unlocked lecture PDFs to populate the syllabus',
      description:
        'Password-protected PDFs could not be read automatically. Export them without a password and upload them so every topic, slide tag, and quiz question is extracted strictly from your OvGU lectures.',
      routeHash: '#/coverage',
      ctaLabel: 'Open Source Coverage',
    };
  }

  if (dueCount > 0) {
    return {
      title: `Complete ${dueCount} due retrieval ${dueCount === 1 ? 'item' : 'items'}`,
      description:
        'Spaced retrieval across mixed topics locks in exact exam terminology before new reading.',
      routeHash: '#/today',
      ctaLabel: 'Start Today Review',
    };
  }

  const ordered = [...topics].sort((a, b) => a.order - b.order);
  const nextUnskimmed = ordered.find((t) => !store.topicProgress[t.id]?.skimmed);
  if (nextUnskimmed) {
    return {
      title: `Pass 1 Skim: ${nextUnskimmed.title}`,
      description: `Spend ~${nextUnskimmed.skimMinutes} minutes on the 60-second Skim Box and core concepts.`,
      routeHash: `#/topic/${nextUnskimmed.id}`,
      ctaLabel: 'Open Topic',
    };
  }

  const nextDeep = [...topics]
    .sort((a, b) => b.importance - a.importance || a.order - b.order)
    .find((t) => !store.topicProgress[t.id]?.deepRead);
  if (nextDeep) {
    return {
      title: `Pass 2 Deep Read: ${nextDeep.title}`,
      description: `High-priority syllabus topic (Importance ${nextDeep.importance}/3, ~${nextDeep.deepMinutes} min).`,
      routeHash: `#/topic/${nextDeep.id}`,
      ctaLabel: 'Study Topic',
    };
  }

  const lowestConf = [...topics].sort((a, b) => {
    const ca = store.topicProgress[a.id]?.confidence ?? 0;
    const cb = store.topicProgress[b.id]?.confidence ?? 0;
    return ca - cb;
  })[0];

  return {
    title: `Strengthen weakest topic: ${lowestConf.title}`,
    description:
      'All topics have been read. Drill written exam answers and explain-it-back prompts on your lowest-confidence topic.',
    routeHash: `#/topic/${lowestConf.id}`,
    ctaLabel: 'Practice Topic',
  };
}
