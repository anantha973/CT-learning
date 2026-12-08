import { ArrowRight, BookOpen, CalendarDays, FileCheck2, Sigma } from 'lucide-react';
import {
  LECTURE_SOURCES,
  TOPIC_ACCENT_STYLES,
  TOPICS_META,
} from '../content/curriculum';
import { CtPipelineDiagram } from '../components/study/CtPipelineDiagram';
import { navigateTo } from '../lib/router';
import {
  computeNextRecommendedAction,
  daysUntilDate,
} from '../lib/studyPlan';
import type { StudyProgressStore } from '../types/study';

interface HomeDashboardProps {
  store: StudyProgressStore;
  dueCount: number;
}

export function HomeDashboard({ store, dueCount }: HomeDashboardProps) {
  const orderedTopics = [...TOPICS_META].sort((a, b) => a.order - b.order);
  const nextAction = computeNextRecommendedAction(orderedTopics, store, dueCount);
  const daysLeft = daysUntilDate(store.examDate);

  const skimmedCount = orderedTopics.filter(
    (t) => store.topicProgress[t.id]?.skimmed
  ).length;
  const deepCount = orderedTopics.filter(
    (t) => store.topicProgress[t.id]?.deepRead
  ).length;
  const ratedTopics = orderedTopics
    .map((t) => store.topicProgress[t.id]?.confidence)
    .filter((c): c is 1 | 2 | 3 | 4 | 5 => typeof c === 'number');
  const avgConfidence =
    ratedTopics.length > 0
      ? (ratedTopics.reduce((a, b) => a + b, 0) / ratedTopics.length).toFixed(1)
      : '—';

  const totalSlides = LECTURE_SOURCES.reduce((acc, l) => acc + l.slideCount, 0);

  return (
    <div className="space-y-10">
      {/* Primary focal header & single recommended action */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            OvGU Magdeburg · MSc Medical Systems Engineering · Written Theory Exam
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 max-w-3xl">
            Computed Tomography Theory Companion
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
            Structured around your lecture slides alone — conceptual cause-and-effect,
            exact terminology, source-tagged formulas, and spaced retrieval practice.
          </p>
        </div>

        {/* Next Recommended Action — single dominant focal anchor */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              Next Recommended Action
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {nextAction.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {nextAction.description}
            </p>
          </div>
          <a
            href={nextAction.routeHash}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>{nextAction.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 4-column quantitative KPI strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Due Reviews Today</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {dueCount}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Daily cap: {store.dailyReviewCap} items
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Syllabus Coverage</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {skimmedCount}/{orderedTopics.length}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Skimmed · {deepCount} deep read
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Mean Confidence</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {avgConfidence}
              {avgConfidence !== '—' && (
                <span className="text-sm font-normal text-slate-400"> / 5</span>
              )}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {ratedTopics.length} topics self-rated
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Exam Countdown</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {daysLeft !== null ? `${daysLeft}d` : 'Not set'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {store.examDate ? store.examDate : 'Set date in Study Plan'}
            </p>
          </div>
        </div>
      </section>

      {/* Clickable CT Pipeline Diagram */}
      <section aria-labelledby="pipeline-heading" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="pipeline-heading"
              className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
            >
              CT Imaging Pipeline Map
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Click any stage to jump to its mapped syllabus topic.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {LECTURE_SOURCES.length} lectures · {totalSlides} slides indexed
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <CtPipelineDiagram />
        </div>
      </section>

      {/* Ordered Topic Map */}
      <section aria-labelledby="topic-map-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="topic-map-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Learning Graph &amp; Topics
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Ordered so prerequisites come first
          </span>
        </div>

        {orderedTopics.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Awaiting Unlocked OvGU Lecture PDFs
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
              No lecture PDFs were received in the environment (password-protected PDFs
              cannot be decrypted automatically by the chat attachment loader). Per{' '}
              <span className="font-mono text-xs">STUDY_SPEC.md</span>, no syllabus
              topics, slide tags, or physics definitions have been invented without
              reading your actual lecture slides.
            </p>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                How to unlock and upload your slides in under a minute
              </p>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>
                  On macOS: open each PDF in Preview with password{' '}
                  <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
                    ct-gr2627
                  </code>
                  , then choose File → Export as PDF (leave encryption unchecked).
                </li>
                <li>
                  Or in Terminal:{' '}
                  <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
                    qpdf --password=ct-gr2627 --decrypt lecture.pdf lecture-unlocked.pdf
                  </code>
                </li>
                <li>
                  Upload the unlocked PDFs in the next chat message — every slide,
                  appendix, concept, source tag, and topic stub will be generated
                  directly from them.
                </li>
              </ol>
            </div>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo({ name: 'visual-engine' })}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-sky-600 dark:border-sky-400 text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/50 transition-colors whitespace-nowrap"
              >
                <span>Open FBP Diagram &amp; Sinogram MicroSim</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Deterministic math engine ready — binds to OvGU slide tags upon PDF upload
              </span>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {orderedTopics.map((topic) => {
              const prog = store.topicProgress[topic.id];
              const accent = TOPIC_ACCENT_STYLES[topic.accent];
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => navigateTo({ name: 'topic', topicId: topic.id })}
                  className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 p-5 transition-colors space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className={`font-mono font-semibold tabular-nums ${accent.text}`}>
                      {String(topic.order).padStart(2, '0')} · Importance {topic.importance}/3
                    </span>
                    <span className="font-mono">
                      {topic.sourceLectures.join(', ')}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {topic.goal}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      Skim {topic.skimMinutes}m · Deep {topic.deepMinutes}m
                    </span>
                    <span>
                      {prog?.deepRead
                        ? 'Deep read'
                        : prog?.skimmed
                          ? 'Skimmed'
                          : 'Not started'}
                      {prog?.confidence ? ` · Conf ${prog.confidence}/5` : ''}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Secondary Quick Access Strip */}
      <section aria-label="Reference tools" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            {
              title: 'Study Plan',
              desc: '3-pass day-by-day schedule from your exam date',
              icon: CalendarDays,
              route: { name: 'plan' },
            },
            {
              title: 'Source Coverage',
              desc: 'Audit every lecture slide range to topic mapping',
              icon: FileCheck2,
              route: { name: 'coverage' },
            },
            {
              title: 'Glossary',
              desc: 'Source-tagged English & German CT terminology',
              icon: BookOpen,
              route: { name: 'glossary' },
            },
            {
              title: 'Formula Sheet',
              desc: 'Exact slide equations with variable meanings',
              icon: Sigma,
              route: { name: 'formulas' },
            },
          ] as const
        ).map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => navigateTo(card.route)}
              className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 p-4 transition-colors space-y-1.5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Icon className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                <span>{card.title}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {card.desc}
              </p>
            </button>
          );
        })}
      </section>
    </div>
  );
}
