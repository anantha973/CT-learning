import type {
  ConfidenceRating,
  LeitnerItemState,
  StudyProgressStore,
  TopicProgressState,
} from '../types/study';

const STORAGE_KEY = 'ovgu_ct_study_progress_v1';

export function getDefaultStore(): StudyProgressStore {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;

  return {
    version: 1,
    examDate: null,
    dailyReviewCap: 20,
    theme: prefersDark ? 'dark' : 'light',
    timerSettings: {
      focusMinutes: 25,
      breakMinutes: 5,
    },
    topicProgress: {},
    itemReviews: {},
    writtenDrafts: {},
  };
}

export function getEmptyTopicProgress(): TopicProgressState {
  return {
    skimmed: false,
    deepRead: false,
    confidence: null,
    lastStudiedAt: null,
    notes: '',
  };
}

export function loadProgressStore(): StudyProgressStore {
  if (typeof window === 'undefined') return getDefaultStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultStore();
    const parsed = JSON.parse(raw) as Partial<StudyProgressStore>;
    const defaults = getDefaultStore();
    return {
      version: 1,
      examDate: typeof parsed.examDate === 'string' ? parsed.examDate : null,
      dailyReviewCap:
        typeof parsed.dailyReviewCap === 'number' &&
        parsed.dailyReviewCap >= 5 &&
        parsed.dailyReviewCap <= 100
          ? parsed.dailyReviewCap
          : defaults.dailyReviewCap,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : defaults.theme,
      timerSettings: {
        focusMinutes:
          typeof parsed.timerSettings?.focusMinutes === 'number' &&
          parsed.timerSettings.focusMinutes >= 1 &&
          parsed.timerSettings.focusMinutes <= 90
            ? parsed.timerSettings.focusMinutes
            : defaults.timerSettings.focusMinutes,
        breakMinutes:
          typeof parsed.timerSettings?.breakMinutes === 'number' &&
          parsed.timerSettings.breakMinutes >= 1 &&
          parsed.timerSettings.breakMinutes <= 30
            ? parsed.timerSettings.breakMinutes
            : defaults.timerSettings.breakMinutes,
      },
      topicProgress:
        parsed.topicProgress && typeof parsed.topicProgress === 'object'
          ? parsed.topicProgress
          : {},
      itemReviews:
        parsed.itemReviews && typeof parsed.itemReviews === 'object'
          ? parsed.itemReviews
          : {},
      writtenDrafts:
        parsed.writtenDrafts && typeof parsed.writtenDrafts === 'object'
          ? parsed.writtenDrafts
          : {},
    };
  } catch {
    return getDefaultStore();
  }
}

export function saveProgressStore(store: StudyProgressStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function exportProgressJson(store: StudyProgressStore): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'ovgu-ct-study-companion',
      data: store,
    },
    null,
    2
  );
}

export function parseImportedProgressJson(
  jsonText: string
): { ok: true; store: StudyProgressStore } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText) as Record<string, unknown>;
    const candidate =
      parsed && typeof parsed === 'object' && 'data' in parsed && parsed.data
        ? (parsed.data as Partial<StudyProgressStore>)
        : (parsed as Partial<StudyProgressStore>);

    if (!candidate || typeof candidate !== 'object' || candidate.version !== 1) {
      return {
        ok: false,
        error: 'Invalid backup file: missing version 1 study progress payload.',
      };
    }

    const defaults = getDefaultStore();
    const validated: StudyProgressStore = {
      version: 1,
      examDate: typeof candidate.examDate === 'string' ? candidate.examDate : null,
      dailyReviewCap:
        typeof candidate.dailyReviewCap === 'number'
          ? Math.min(100, Math.max(5, Math.round(candidate.dailyReviewCap)))
          : defaults.dailyReviewCap,
      theme:
        candidate.theme === 'dark' || candidate.theme === 'light'
          ? candidate.theme
          : defaults.theme,
      timerSettings: {
        focusMinutes:
          typeof candidate.timerSettings?.focusMinutes === 'number'
            ? Math.min(90, Math.max(1, Math.round(candidate.timerSettings.focusMinutes)))
            : defaults.timerSettings.focusMinutes,
        breakMinutes:
          typeof candidate.timerSettings?.breakMinutes === 'number'
            ? Math.min(30, Math.max(1, Math.round(candidate.timerSettings.breakMinutes)))
            : defaults.timerSettings.breakMinutes,
      },
      topicProgress:
        candidate.topicProgress && typeof candidate.topicProgress === 'object'
          ? (candidate.topicProgress as Record<string, TopicProgressState>)
          : {},
      itemReviews:
        candidate.itemReviews && typeof candidate.itemReviews === 'object'
          ? (candidate.itemReviews as Record<string, LeitnerItemState>)
          : {},
      writtenDrafts:
        candidate.writtenDrafts && typeof candidate.writtenDrafts === 'object'
          ? (candidate.writtenDrafts as Record<string, string>)
          : {},
    };

    return { ok: true, store: validated };
  } catch {
    return {
      ok: false,
      error: 'Could not parse JSON. Check that you selected an exported progress file.',
    };
  }
}

export function isValidConfidence(n: number): n is ConfidenceRating {
  return n === 1 || n === 2 || n === 3 || n === 4 || n === 5;
}
