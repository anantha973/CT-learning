import { TOPICS_META } from '../content/curriculum';
import { navigateTo } from '../lib/router';
import { todayIsoDate } from '../lib/spacedRepetition';
import { daysUntilDate, generateStudyPlan } from '../lib/studyPlan';
import type { StudyProgressStore } from '../types/study';

interface StudyPlanPageProps {
  store: StudyProgressStore;
  onSetExamDate: (dateIso: string | null) => void;
}

export function StudyPlanPage({ store, onSetExamDate }: StudyPlanPageProps) {
  const daysLeft = daysUntilDate(store.examDate);
  const schedule = generateStudyPlan(TOPICS_META, store.examDate);
  const minDate = todayIsoDate();

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Module F · Three-Pass Study Coach
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Exam Study Plan
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Enter your written CT theory exam date to build a day-by-day three-pass plan:
          Pass 1 skim all topics, Pass 2 deep read highest-importance topics first, Pass 3
          retrieval only.
        </p>
      </header>

      {/* Exam date input */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2">
          <label
            htmlFor="exam-date-input"
            className="block text-sm font-semibold text-slate-900 dark:text-slate-100"
          >
            Written Exam Date
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id="exam-date-input"
              type="date"
              min={minDate}
              value={store.examDate ?? ''}
              onChange={(e) => onSetExamDate(e.target.value || null)}
              className="min-h-[42px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 font-mono text-sm text-slate-900 dark:text-slate-100"
            />
            {store.examDate && (
              <button
                type="button"
                onClick={() => onSetExamDate(null)}
                className="min-h-[42px] px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                Clear date
              </button>
            )}
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-xs text-slate-500 dark:text-slate-400">Time Remaining</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {daysLeft !== null
              ? daysLeft > 0
                ? `${daysLeft} days`
                : 'Exam day or past'
              : 'Pick a date'}
          </p>
        </div>
      </section>

      {/* Three-pass methodology overview */}
      <section aria-label="Three pass structure" className="grid gap-4 md:grid-cols-3">
        {[
          {
            pass: 'Pass 1 · ~20% of days',
            title: 'Skim All Topics',
            body: 'Walk through every topic in prerequisite order using the 60-second Skim Boxes so the full CT imaging chain fits in working memory early.',
          },
          {
            pass: 'Pass 2 · ~50% of days',
            title: 'Deep Read by Importance',
            body: 'Study Importance 3 topics first, then 2, then 1 — using layered explanations, diagrams, MicroSims, and Compare Tables alongside short daily retrieval.',
          },
          {
            pass: 'Pass 3 · ~30% of days',
            title: 'Retrieval Only',
            body: 'No passive rereading. Focus exclusively on Today’s mixed Leitner queue, timed Exam Answer Builder drafts, and Explain-it-back synthesis.',
          },
        ].map((p) => (
          <div
            key={p.title}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
          >
            <p className="font-mono text-xs text-sky-700 dark:text-sky-400">{p.pass}</p>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {p.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {p.body}
            </p>
          </div>
        ))}
      </section>

      {/* Generated day-by-day schedule */}
      <section aria-labelledby="schedule-heading" className="space-y-4">
        <h2
          id="schedule-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Day-by-Day Schedule
        </h2>

        {!store.examDate ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400">
            Select your exam date above to generate a personalized day-by-day plan.
          </div>
        ) : TOPICS_META.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              Exam date saved ({store.examDate}) — awaiting syllabus topics
            </p>
            <p>
              As soon as your unlocked OvGU lecture PDFs are uploaded and the learning
              graph is populated with topic time estimates and exam importance ratings,
              your {daysLeft ?? 0}-day schedule will render here automatically.
            </p>
          </div>
        ) : schedule.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400">
            Pick an exam date at least 1 day in the future to generate a daily schedule.
          </div>
        ) : (
          <div className="space-y-3">
            {schedule.map((day) => (
              <div
                key={day.dayIndex}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      Day {day.dayIndex} · {day.dateIso}
                    </span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                    <span className="text-sky-700 dark:text-sky-400 font-medium">
                      {day.passLabel}
                    </span>
                  </div>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    ~{day.totalMinutes} min
                  </span>
                </div>

                <ul className="space-y-1.5 text-sm">
                  {day.tasks.map((task, tIdx) => (
                    <li
                      key={tIdx}
                      className="flex items-baseline justify-between gap-4 text-slate-700 dark:text-slate-300"
                    >
                      {task.topicId ? (
                        <button
                          type="button"
                          onClick={() =>
                            navigateTo({ name: 'topic', topicId: task.topicId! })
                          }
                          className="text-left hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
                        >
                          {task.label}
                        </button>
                      ) : (
                        <span>{task.label}</span>
                      )}
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {task.minutes}m
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
