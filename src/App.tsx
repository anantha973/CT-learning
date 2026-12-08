import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { ProgressTransferModal } from './components/layout/ProgressTransferModal';
import { ALL_TOPICS_DATA } from './content/topics';
import { parseHashRoute } from './lib/router';
import {
  buildDailyReviewQueue,
  computeNextLeitnerState,
} from './lib/spacedRepetition';
import {
  getDefaultStore,
  getEmptyTopicProgress,
  loadProgressStore,
  saveProgressStore,
} from './lib/storage';
import { ExamModePage } from './pages/ExamModePage';
import { FormulaSheetPage } from './pages/FormulaSheetPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { HomeDashboard } from './pages/HomeDashboard';
import { NotesAndCheatSheetsPage } from './pages/NotesAndCheatSheetsPage';
import { SearchPage } from './pages/SearchPage';
import { SourceCoveragePage } from './pages/SourceCoveragePage';
import { StudyPlanPage } from './pages/StudyPlanPage';
import { TodayReviewPage } from './pages/TodayReviewPage';
import { TopicPage } from './pages/TopicPage';
import type {
  AppRoute,
  ConfidenceRating,
  StudyProgressStore,
  TimerSettings,
  TopicProgressState,
} from './types/study';

export default function App() {
  const [store, setStore] = useState<StudyProgressStore>(() => loadProgressStore());
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '#/')
  );
  const [transferOpen, setTransferOpen] = useState(false);

  // Sync light/dark theme on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (store.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [store.theme]);

  // Persist progress store to localStorage
  useEffect(() => {
    saveProgressStore(store);
  }, [store]);

  // Listen to hash changes
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const dueCount = useMemo(
    () => buildDailyReviewQueue(ALL_TOPICS_DATA, store).dueNow.length,
    [store]
  );

  const handleToggleTheme = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const handleUpdateTimer = useCallback((next: TimerSettings) => {
    setStore((prev) => ({ ...prev, timerSettings: next }));
  }, []);

  const handleSetExamDate = useCallback((examDate: string | null) => {
    setStore((prev) => ({ ...prev, examDate }));
  }, []);

  const handleUpdateDailyCap = useCallback((dailyReviewCap: number) => {
    setStore((prev) => ({ ...prev, dailyReviewCap }));
  }, []);

  const handleUpdateTopicProgress = useCallback(
    (topicId: string, patch: Partial<TopicProgressState>) => {
      setStore((prev) => {
        const current = prev.topicProgress[topicId] ?? getEmptyTopicProgress();
        return {
          ...prev,
          topicProgress: {
            ...prev.topicProgress,
            [topicId]: { ...current, ...patch },
          },
        };
      });
    },
    []
  );

  const handleRecordReview = useCallback(
    (params: {
      itemId: string;
      topicId: string;
      kind: 'quiz' | 'flashcard';
      isCorrect: boolean;
      confidence: ConfidenceRating;
    }) => {
      setStore((prev) => {
        const nextItem = computeNextLeitnerState(
          prev.itemReviews[params.itemId],
          params
        );
        return {
          ...prev,
          itemReviews: {
            ...prev.itemReviews,
            [params.itemId]: nextItem,
          },
        };
      });
    },
    []
  );

  const handleSaveDraft = useCallback((key: string, value: string) => {
    setStore((prev) => ({
      ...prev,
      writtenDrafts: {
        ...prev.writtenDrafts,
        [key]: value,
      },
    }));
  }, []);

  const handleImportStore = useCallback((imported: StudyProgressStore) => {
    setStore(imported);
  }, []);

  const handleResetAll = useCallback(() => {
    setStore((prev) => ({
      ...getDefaultStore(),
      theme: prev.theme,
    }));
  }, []);

  return (
    <>
      <AppShell
        route={route}
        store={store}
        dueCount={dueCount}
        onToggleTheme={handleToggleTheme}
        onUpdateTimer={handleUpdateTimer}
        onOpenTransfer={() => setTransferOpen(true)}
      >
        {route.name === 'home' && (
          <HomeDashboard store={store} dueCount={dueCount} />
        )}
        {route.name === 'topic' && (
          <TopicPage
            topicId={route.topicId}
            store={store}
            onUpdateTopicProgress={handleUpdateTopicProgress}
            onRecordReview={handleRecordReview}
            onSaveDraft={handleSaveDraft}
          />
        )}
        {route.name === 'today' && (
          <TodayReviewPage
            store={store}
            onUpdateDailyCap={handleUpdateDailyCap}
            onRecordReview={handleRecordReview}
          />
        )}
        {route.name === 'exam' && (
          <ExamModePage
            store={store}
            onRecordReview={handleRecordReview}
            onSaveDraft={handleSaveDraft}
          />
        )}
        {route.name === 'notes' && (
          <NotesAndCheatSheetsPage
            initialTopicId={route.topicId}
            initialMode={route.mode}
          />
        )}
        {route.name === 'plan' && (
          <StudyPlanPage store={store} onSetExamDate={handleSetExamDate} />
        )}
        {route.name === 'coverage' && <SourceCoveragePage />}
        {route.name === 'glossary' && <GlossaryPage />}
        {route.name === 'formulas' && <FormulaSheetPage />}
        {route.name === 'search' && <SearchPage />}
      </AppShell>

      <ProgressTransferModal
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        store={store}
        onImport={handleImportStore}
        onResetAll={handleResetAll}
      />
    </>
  );
}
