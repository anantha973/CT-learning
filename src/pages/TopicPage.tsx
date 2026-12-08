import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Eye,
  FileText,
  GitBranch,
  Printer,
} from 'lucide-react';
import {
  CONCEPTS,
  getAdjacentTopics,
  getTopicMeta,
  TOPIC_ACCENT_STYLES,
  TOPICS_META,
} from '../content/curriculum';
import { getTopicData } from '../content/topics';
import { navigateTo } from '../lib/router';
import { getEmptyTopicProgress } from '../lib/storage';
import type {
  ConfidenceRating,
  StudyProgressStore,
  TopicProgressState,
} from '../types/study';
import { AnswerBuilder } from '../components/study/AnswerBuilder';
import { CompareTable } from '../components/study/CompareTable';
import { ConfidencePicker } from '../components/study/ConfidencePicker';
import { CtPipelineDiagram } from '../components/study/CtPipelineDiagram';
import { Flashcards } from '../components/study/Flashcards';
import { FlowAnimation } from '../components/study/FlowAnimation';
import { LayeredExplainer } from '../components/study/LayeredExplainer';
import { QuizEngine } from '../components/study/QuizEngine';
import { SkimBox } from '../components/study/SkimBox';
import { RichText } from '../components/study/MathFormula';
import { TOPIC_VISUAL_REGISTRY } from '../components/sims/registry';

interface TopicPageProps {
  topicId: string;
  store: StudyProgressStore;
  onUpdateTopicProgress: (topicId: string, patch: Partial<TopicProgressState>) => void;
  onRecordReview: (params: {
    itemId: string;
    topicId: string;
    kind: 'quiz' | 'flashcard';
    isCorrect: boolean;
    confidence: ConfidenceRating;
  }) => void;
  onSaveDraft: (key: string, value: string) => void;
}

function ComingNextCard({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-6"
    >
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Coming next</p>
      <h2
        id={`${id}-heading`}
        className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100"
      >
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{note}</p>
    </section>
  );
}

export function TopicPage({
  topicId,
  store,
  onUpdateTopicProgress,
  onRecordReview,
  onSaveDraft,
}: TopicPageProps) {
  const topic = getTopicData(topicId);
  const [revealedExplain, setRevealedExplain] = useState<Record<string, boolean>>({});

  if (!topic) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Topic not found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          No syllabus topic matches <code className="font-mono">{topicId}</code>.
        </p>
        <button
          type="button"
          onClick={() => navigateTo({ name: 'home' })}
          className="min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const { meta } = topic;
  const accent = TOPIC_ACCENT_STYLES[meta.accent];
  const progress = store.topicProgress[meta.id] ?? getEmptyTopicProgress();
  const { prev, next } = getAdjacentTopics(meta.id);

  const tocSections = [
    { id: 'skim-box', label: '1. Skim Box' },
    { id: 'big-picture', label: '2. Big Picture' },
    { id: 'core-explanation', label: '3. Core Explanation' },
    { id: 'diagram-flow', label: '4. Labelled Diagram' },
    { id: 'interactive-sim', label: '5. Simulation' },
    { id: 'compare-table', label: '6. Compare Table' },
    { id: 'exam-answer-builder', label: '7. Exam Answer Builder' },
    { id: 'common-mistakes', label: '8. Common Mistakes' },
    { id: 'retrieval-practice', label: '9. Retrieval Practice' },
    { id: 'explain-back', label: '10. Explain It Back' },
    { id: 'flashcards', label: 'Flashcards & Concepts' },
    { id: 'see-also', label: 'See Also' },
  ];

  const prerequisiteTopics = meta.prerequisiteTopicIds
    .map((id) => getTopicMeta(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const dependentTopics = TOPICS_META.filter((t) =>
    t.prerequisiteTopicIds.includes(meta.id)
  ).sort((a, b) => a.order - b.order);

  const externalPrerequisiteConcepts = Array.from(
    new Set(topic.concepts.flatMap((c) => c.prerequisiteIds))
  )
    .map((cid) => CONCEPTS.find((c) => c.id === cid))
    .filter(
      (c): c is NonNullable<typeof c> => c !== undefined && c.topicId !== meta.id
    );

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-mono font-semibold tabular-nums ${accent.text}`}>
              Topic {String(meta.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>Importance {meta.importance}/3</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Skim {meta.skimMinutes} min / Deep {meta.deepMinutes} min
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{meta.sourceLectures.join(', ')}</span>
          </div>
          <div className="no-print flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                navigateTo({
                  name: 'notes',
                  topicId: meta.id,
                  mode: 'cheatsheets',
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              1-Page Cheat Sheet
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Notes
            </button>
          </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          <RichText text={meta.title} />
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-3xl">
          <RichText text={meta.goal} />
        </p>

        {/* Per-topic completion & confidence controls */}
        <div className="no-print pt-2 flex flex-wrap items-end justify-between gap-6">
          <ConfidencePicker
            value={progress.confidence}
            onChange={(rating) =>
              onUpdateTopicProgress(meta.id, {
                confidence: rating,
                lastStudiedAt: new Date().toISOString(),
              })
            }
            label="Topic confidence (1 = unsure, 5 = ready to write full exam answer)"
          />

          <button
            type="button"
            onClick={() =>
              onUpdateTopicProgress(meta.id, {
                deepRead: !progress.deepRead,
                skimmed: true,
                lastStudiedAt: new Date().toISOString(),
              })
            }
            className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
              progress.deepRead
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {progress.deepRead ? 'Pass 2 Deep Read complete' : 'Mark Pass 2 Deep Read'}
          </button>
        </div>
      </header>

      {/* Per-page Contents list */}
      <nav
        aria-label="Page contents"
        className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
      >
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
          On this page
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
          {tocSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-400 py-0.5"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 1. Skim Box */}
      <SkimBox
        data={topic.skimBox}
        accent={meta.accent}
        skimMinutes={meta.skimMinutes}
        skimmed={progress.skimmed}
        onToggleSkimmed={() =>
          onUpdateTopicProgress(meta.id, {
            skimmed: !progress.skimmed,
            lastStudiedAt: new Date().toISOString(),
          })
        }
      />

      {/* 2. Big Picture */}
      <section
        id="big-picture"
        aria-labelledby="big-picture-heading"
        className="space-y-3"
      >
        <h2
          id="big-picture-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Big Picture in the CT Pipeline
        </h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <CtPipelineDiagram activeStage={meta.pipelineStage} compact />
        </div>
      </section>

      {/* Concept List (always visible, including on stubs) */}
      <section aria-labelledby="concepts-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="concepts-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Key Concepts &amp; Definitions
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {topic.concepts.length} concepts
          </span>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          {topic.concepts.map((c) => (
            <div key={c.id} className="p-4 sm:p-5 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <RichText text={c.name} />
                  {c.germanTerm && (
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      {' '}
                      · DE: {c.germanTerm}
                    </span>
                  )}
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {c.sourceTags.join(' · ')}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <RichText text={c.definition} />
              </p>
            </div>
          ))}
        </div>

        {topic.flaggedSlides && topic.flaggedSlides.length > 0 && (
          <div className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/35 p-5 space-y-2.5 print-break-inside-avoid">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-950 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>Check with lecturer or textbook</span>
            </div>
            <ul className="space-y-1.5 text-sm leading-relaxed text-amber-950/90 dark:text-amber-200/90">
              {topic.flaggedSlides.map((flag, i) => (
                <li key={i}>
                  <span className="font-mono text-xs font-semibold mr-2">
                    {flag.sourceTag}
                  </span>
                  <RichText text={flag.issue} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. Core Explanation */}
      {topic.layered ? (
        <LayeredExplainer data={topic.layered} accent={meta.accent} />
      ) : (
        <ComingNextCard
          id="core-explanation"
          title="3. Core Explanation (Intuition · Technical Detail · Formulas & Edge Cases)"
          note="Full three-layer explanation for this topic will be added when this page is upgraded from stub to done."
        />
      )}

      {/* 4. Labelled Diagram / Flowchart */}
      {(() => {
        const visualBundle = TOPIC_VISUAL_REGISTRY[meta.id];
        if (visualBundle) {
          return (
            <FlowAnimation
              title={visualBundle.diagramTitle}
              steps={
                topic.flowSteps && topic.flowSteps.length > 0
                  ? topic.flowSteps
                  : visualBundle.diagramSteps
              }
              whatToNotice={visualBundle.diagramWhatToNotice}
              examTakeaway={visualBundle.diagramExamTakeaway}
              renderDiagram={visualBundle.renderDiagram}
            />
          );
        }
        if (topic.flowSteps && topic.flowSteps.length > 0) {
          return <FlowAnimation title="Process Flowchart" steps={topic.flowSteps} />;
        }
        return (
          <ComingNextCard
            id="diagram-flow"
            title="4. Labelled SVG / Canvas Process Diagram"
            note="Interactive Play / Step / Reset diagram will be added in the full topic build."
          />
        );
      })()}

      {/* 5. Interactive Simulation */}
      {TOPIC_VISUAL_REGISTRY[meta.id] ? (
        TOPIC_VISUAL_REGISTRY[meta.id].renderSim(meta.sourceLectures.join(', '))
      ) : (
        <ComingNextCard
          id="interactive-sim"
          title="5. Interactive MicroSim"
          note="Deterministic browser simulation built strictly where the lecture slides support one."
        />
      )}

      {/* 6. Compare Table */}
      {topic.compareTables && topic.compareTables.length > 0 ? (
        <div id="compare-table" className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Compare Easily Confused Concepts
          </h2>
          {topic.compareTables.map((tbl, i) => (
            <CompareTable key={i} data={tbl} />
          ))}
        </div>
      ) : (
        <ComingNextCard
          id="compare-table"
          title="6. Concept Comparison Table"
          note="Side-by-side exam comparison table for easily confused mechanisms and terms."
        />
      )}

      {/* 7. Exam Answer Builder */}
      {topic.examQuestions && topic.examQuestions.length > 0 ? (
        <AnswerBuilder
          items={topic.examQuestions}
          drafts={store.writtenDrafts}
          onSaveDraft={onSaveDraft}
        />
      ) : (
        <ComingNextCard
          id="exam-answer-builder"
          title="7. Exam Answer Builder"
          note="3 to 5 likely written theory exam questions with one-sentence, five-line, and full-paragraph model answers."
        />
      )}

      {/* 8. Common Mistakes & Exam Traps */}
      {topic.commonMistakes && topic.commonMistakes.length > 0 ? (
        <section
          id="common-mistakes"
          aria-labelledby="common-mistakes-heading"
          className="space-y-3"
        >
          <h2
            id="common-mistakes-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Common Mistakes &amp; Exam Traps
          </h2>
          <div className="space-y-3">
            {topic.commonMistakes.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
                    Trap: <RichText text={m.misconception} />
                  </p>
                  <span className="font-mono text-xs text-slate-500">{m.sourceTag}</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Correction:{' '}
                  </span>
                  <RichText text={m.correction} />
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <ComingNextCard
          id="common-mistakes"
          title="8. Common Mistakes & Exam Traps"
          note="High-frequency conceptual pitfalls and exact corrections from the lecture slides."
        />
      )}

      {/* 9. Retrieval Practice */}
      <QuizEngine
        questions={topic.quiz}
        reviewStates={store.itemReviews}
        onRecordReview={onRecordReview}
      />

      {/* 10. Explain It Back */}
      {topic.explainBack && topic.explainBack.length > 0 ? (
        <section
          id="explain-back"
          aria-labelledby="explain-back-heading"
          className="space-y-4"
        >
          <h2
            id="explain-back-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Explain It Back
          </h2>
          <div className="space-y-4">
            {topic.explainBack.map((item, idx) => {
              const draftKey = `explain:${item.id}`;
              const draft = store.writtenDrafts[draftKey] ?? '';
              const shown = Boolean(revealedExplain[item.id]);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {idx + 1}. <RichText text={item.prompt} />
                    </h3>
                    <span className="font-mono text-xs text-slate-500">
                      {item.sourceTag}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={draft}
                    onChange={(e) => onSaveDraft(draftKey, e.target.value)}
                    placeholder="Explain the mechanism in your own words without peeking..."
                    className="no-print w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedExplain((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="no-print min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{shown ? 'Hide comparison answer' : 'Compare with model answer'}</span>
                  </button>
                  {shown && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                        <RichText text={item.modelAnswer} />
                      </p>
                      <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        {item.rubricPoints.map((pt, i) => (
                          <li key={i}>
                            <RichText text={pt} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <ComingNextCard
          id="explain-back"
          title="10. Explain It Back"
          note="Two open-ended synthesis prompts with self-check rubrics and model comparisons."
        />
      )}

      {/* Concept Flashcards */}
      <Flashcards
        concepts={topic.concepts}
        reviewStates={store.itemReviews}
        onRecordReview={onRecordReview}
      />

      {/* See Also — Learning Graph Connections */}
      <section
        id="see-also"
        aria-labelledby="see-also-heading"
        className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
      >
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
          <h2
            id="see-also-heading"
            className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            See Also — Related Topics in the Learning Graph
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Prerequisites (Builds On)
            </h3>
            {prerequisiteTopics.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Entry point of the syllabus — no earlier topics required.
              </p>
            ) : (
              <ul className="space-y-2">
                {prerequisiteTopics.map((pre) => (
                  <li key={pre.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'topic', topicId: pre.id })}
                      className="w-full text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-sky-400 dark:hover:border-sky-600 px-3.5 py-2.5 transition-colors"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span className="font-mono text-xs text-sky-700 dark:text-sky-400 mr-1.5">
                          {String(pre.order).padStart(2, '0')}.
                        </span>
                        <RichText text={pre.title} />
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        <RichText text={pre.goal} />
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Leads Directly To
            </h3>
            {dependentTopics.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Capstone reconstruction topic — synthesizes all earlier CT physics, math,
                and Radon/Fourier concepts.
              </p>
            ) : (
              <ul className="space-y-2">
                {dependentTopics.map((dep) => (
                  <li key={dep.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'topic', topicId: dep.id })}
                      className="w-full text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-sky-400 dark:hover:border-sky-600 px-3.5 py-2.5 transition-colors"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span className="font-mono text-xs text-sky-700 dark:text-sky-400 mr-1.5">
                          {String(dep.order).padStart(2, '0')}.
                        </span>
                        <RichText text={dep.title} />
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        <RichText text={dep.goal} />
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {externalPrerequisiteConcepts.length > 0 && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Referenced Concepts from Earlier Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {externalPrerequisiteConcepts.map((concept) => {
                const parent = getTopicMeta(concept.topicId);
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() =>
                      navigateTo({ name: 'topic', topicId: concept.topicId })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-sky-400 dark:hover:border-sky-600 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      <RichText text={concept.name} />
                    </span>
                    {parent && (
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        (T{String(parent.order).padStart(2, '0')})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Previous & Next by learning-graph order */}
      <nav
        aria-label="Topic pagination"
        className="no-print pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4"
      >
        {prev ? (
          <button
            type="button"
            onClick={() => navigateTo({ name: 'topic', topicId: prev.id })}
            className="min-h-[48px] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 text-left"
          >
            <ArrowLeft className="h-4 w-4 text-slate-500 shrink-0" />
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Previous topic</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {prev.order}. {prev.shortTitle}
              </p>
            </div>
          </button>
        ) : (
          <div />
        )}

        {next && (
          <button
            type="button"
            onClick={() => navigateTo({ name: 'topic', topicId: next.id })}
            className="min-h-[48px] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 text-right"
          >
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Next topic</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {next.order}. {next.shortTitle}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
          </button>
        )}
      </nav>
    </div>
  );
}
