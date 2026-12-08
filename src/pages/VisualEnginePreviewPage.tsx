import { ArrowLeft } from 'lucide-react';
import { FBP_VISUAL_BUNDLE } from '../components/sims/registry';
import { FlowAnimation } from '../components/study/FlowAnimation';
import { navigateTo } from '../lib/router';

export function VisualEnginePreviewPage() {
  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <button
          type="button"
          onClick={() => navigateTo({ name: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Dashboard
        </button>
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Gold Topic Visual Engine · Deterministic SVG &amp; Canvas
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Projections, Sinogram, and Filtered Backprojection
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-3xl">
          Interactive diagram and discrete Radon/FBP simulation built ahead of syllabus
          ingestion. Once you upload the unlocked OvGU lecture PDFs, these visual modules
          bind directly into Sections 4 and 5 of the verified Gold Topic Page alongside
          source-tagged explanations, formulas, exam answers, and retrieval questions.
        </p>
      </header>

      <FlowAnimation
        title={FBP_VISUAL_BUNDLE.diagramTitle}
        steps={FBP_VISUAL_BUNDLE.diagramSteps}
        whatToNotice={FBP_VISUAL_BUNDLE.diagramWhatToNotice}
        examTakeaway={FBP_VISUAL_BUNDLE.diagramExamTakeaway}
        renderDiagram={FBP_VISUAL_BUNDLE.renderDiagram}
      />

      {FBP_VISUAL_BUNDLE.renderSim('Mathematical physics engine · OvGU slide tags pending PDFs')}
    </div>
  );
}
