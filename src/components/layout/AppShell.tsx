import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  CalendarDays,
  Clock,
  FileCheck2,
  FileText,
  GraduationCap,
  Home,
  Moon,
  Printer,
  RotateCw,
  Search,
  Sigma,
  Sun,
} from 'lucide-react';
import type { AppRoute, StudyProgressStore, TimerSettings } from '../../types/study';
import { TOPICS_META } from '../../content/curriculum';
import { navigateTo } from '../../lib/router';
import { FocusTimer } from './FocusTimer';

interface AppShellProps {
  route: AppRoute;
  store: StudyProgressStore;
  dueCount: number;
  onToggleTheme: () => void;
  onUpdateTimer: (next: TimerSettings) => void;
  onOpenTransfer: () => void;
  children: ReactNode;
}

export function AppShell({
  route,
  store,
  dueCount,
  onToggleTheme,
  onUpdateTimer,
  onOpenTransfer,
  children,
}: AppShellProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileTimerOpen, setMobileTimerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route]);

  const navItems: {
    id: AppRoute['name'];
    label: string;
    icon: typeof Home;
    suffix?: string;
    route: AppRoute;
  }[] = [
    { id: 'home', label: 'Dashboard', icon: Home, route: { name: 'home' } },
    {
      id: 'today',
      label: 'Today Review',
      icon: RotateCw,
      suffix: dueCount > 0 ? String(dueCount) : undefined,
      route: { name: 'today' },
    },
    { id: 'exam', label: 'Exam Mode', icon: GraduationCap, route: { name: 'exam' } },
    {
      id: 'notes',
      label: 'Cheat Sheets & Notes',
      icon: FileText,
      route: { name: 'notes', mode: 'cheatsheets' },
    },
    { id: 'plan', label: 'Study Plan', icon: CalendarDays, route: { name: 'plan' } },
    { id: 'search', label: 'Search', icon: Search, route: { name: 'search' } },
    { id: 'coverage', label: 'Source Coverage', icon: FileCheck2, route: { name: 'coverage' } },
    { id: 'glossary', label: 'Glossary', icon: BookOpen, route: { name: 'glossary' } },
    { id: 'formulas', label: 'Formula Sheet', icon: Sigma, route: { name: 'formulas' } },
  ];

  const orderedTopics = [...TOPICS_META].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row">
      {/* Reading progress hairline */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 h-0.5 z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-sky-600 dark:bg-sky-400 transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Mobile & iPad compact top header */}
      <header className="no-print lg:hidden sticky top-0 z-30 h-14 px-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateTo({ name: 'home' })}
          className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
        >
          CT Theory Companion
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setMobileTimerOpen((v) => !v)}
            aria-label="Toggle focus timer"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Clock className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenTransfer}
            aria-label="Export or import progress"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={store.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {store.theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile collapsible Focus Timer tray */}
      {mobileTimerOpen && (
        <div className="no-print lg:hidden px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <FocusTimer settings={store.timerSettings} onUpdateSettings={onUpdateTimer} />
        </div>
      )}

      {/* Desktop persistent left sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="px-6 py-5 border-b border-slate-200/80 dark:border-slate-800">
          <button
            type="button"
            onClick={() => navigateTo({ name: 'home' })}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 text-left whitespace-nowrap"
          >
            CT Theory Companion
          </button>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            MSc Medical Systems Engineering · OvGU
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          <nav aria-label="Primary navigation" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = route.name === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`w-full min-h-[40px] flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.suffix && (
                    <span className="font-mono text-xs tabular-nums text-sky-700 dark:text-sky-400">
                      {item.suffix}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="space-y-2">
            <div className="px-3 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>Syllabus Topics</span>
              <span className="font-mono tabular-nums">{orderedTopics.length}</span>
            </div>

            {orderedTopics.length === 0 ? (
              <div className="px-3 py-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Awaiting unlocked OvGU lecture PDFs to build the ordered topic graph.
              </div>
            ) : (
              <ol className="space-y-0.5">
                {orderedTopics.map((topic) => {
                  const isActive =
                    route.name === 'topic' && route.topicId === topic.id;
                  const prog = store.topicProgress[topic.id];
                  return (
                    <li key={topic.id}>
                      <button
                        type="button"
                        onClick={() => navigateTo({ name: 'topic', topicId: topic.id })}
                        className={`w-full min-h-[38px] flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-left text-xs transition-colors ${
                          isActive
                            ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono text-slate-400 dark:text-slate-500 mr-1.5 tabular-nums">
                            {String(topic.order).padStart(2, '0')}.
                          </span>
                          {topic.shortTitle}
                        </span>
                        {prog?.confidence && (
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                            {prog.confidence}/5
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
          <FocusTimer settings={store.timerSettings} onUpdateSettings={onUpdateTimer} />

          <div className="flex items-center justify-between gap-1 pt-1">
            <button
              type="button"
              onClick={onToggleTheme}
              className="min-h-[38px] flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {store.theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenTransfer}
              className="min-h-[38px] flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>Sync</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print notes view"
              className="min-h-[38px] px-2.5 py-1.5 inline-flex items-center justify-center rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main viewport content */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
          {children}
        </div>
      </main>

      {/* Mobile & iPad bottom navigation bar (<= 64px height) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs grid grid-cols-5"
      >
        {(
          [
            { id: 'home', label: 'Home', icon: Home, route: { name: 'home' } },
            {
              id: 'today',
              label: dueCount > 0 ? `Today (${dueCount})` : 'Today',
              icon: RotateCw,
              route: { name: 'today' },
            },
            { id: 'exam', label: 'Exam', icon: GraduationCap, route: { name: 'exam' } },
            {
              id: 'notes',
              label: 'Notes',
              icon: FileText,
              route: { name: 'notes', mode: 'cheatsheets' },
            },
            { id: 'search', label: 'Search', icon: Search, route: { name: 'search' } },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = route.name === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigateTo(tab.route)}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'text-sky-700 dark:text-sky-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="truncate max-w-[72px]">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
