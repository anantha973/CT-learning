import type {
  Concept,
  LectureSource,
  PipelineStageId,
  SourceCoverageRow,
  TopicAccent,
  TopicMeta,
} from '../types/study';

export interface PipelineStageMeta {
  id: PipelineStageId;
  order: number;
  label: string;
  shortLabel: string;
  summary: string;
}

export const CT_PIPELINE_STAGES: PipelineStageMeta[] = [
  {
    id: 'source',
    order: 1,
    label: 'X-Ray Generation & Beam',
    shortLabel: 'X-Ray Tube',
    summary: 'Tube physics, bremsstrahlung & characteristic spectra, filtration, collimation',
  },
  {
    id: 'attenuation',
    order: 2,
    label: 'Patient Interaction & Attenuation',
    shortLabel: 'Attenuation',
    summary: 'Photoelectric, Compton, Beer-Lambert law, linear attenuation coefficients',
  },
  {
    id: 'acquisition',
    order: 3,
    label: 'Scanner Geometry & Detection',
    shortLabel: 'Acquisition',
    summary: 'Gantry generations, detectors, slip-ring, helical pitch, multi-slice geometry',
  },
  {
    id: 'reconstruction',
    order: 4,
    label: 'Projections & Reconstruction',
    shortLabel: 'Reconstruction',
    summary: 'Radon transform, sinogram, filtered backprojection, iterative methods',
  },
  {
    id: 'display',
    order: 5,
    label: 'HU Scale & Windowing',
    shortLabel: 'HU & Display',
    summary: 'Hounsfield unit normalization, window center/width, clinical display',
  },
  {
    id: 'quality',
    order: 6,
    label: 'Image Quality, Artifacts & Dose',
    shortLabel: 'Quality & Dose',
    summary: 'Noise, spatial & contrast resolution, artifacts, CTDI/DLP, dose optimization',
  },
];

export const TOPIC_ACCENT_STYLES: Record<
  TopicAccent,
  { text: string; bgSubtle: string; border: string; bar: string }
> = {
  sky: {
    text: 'text-sky-700 dark:text-sky-300',
    bgSubtle: 'bg-sky-50/70 dark:bg-sky-950/40',
    border: 'border-sky-200 dark:border-sky-800/70',
    bar: 'bg-sky-600 dark:bg-sky-400',
  },
  teal: {
    text: 'text-teal-700 dark:text-teal-300',
    bgSubtle: 'bg-teal-50/70 dark:bg-teal-950/40',
    border: 'border-teal-200 dark:border-teal-800/70',
    bar: 'bg-teal-600 dark:bg-teal-400',
  },
  indigo: {
    text: 'text-indigo-700 dark:text-indigo-300',
    bgSubtle: 'bg-indigo-50/70 dark:bg-indigo-950/40',
    border: 'border-indigo-200 dark:border-indigo-800/70',
    bar: 'bg-indigo-600 dark:bg-indigo-400',
  },
  emerald: {
    text: 'text-emerald-700 dark:text-emerald-300',
    bgSubtle: 'bg-emerald-50/70 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/70',
    bar: 'bg-emerald-600 dark:bg-emerald-400',
  },
  amber: {
    text: 'text-amber-700 dark:text-amber-300',
    bgSubtle: 'bg-amber-50/70 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/70',
    bar: 'bg-amber-600 dark:bg-amber-400',
  },
  rose: {
    text: 'text-rose-700 dark:text-rose-300',
    bgSubtle: 'bg-rose-50/70 dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800/70',
    bar: 'bg-rose-600 dark:bg-rose-400',
  },
  violet: {
    text: 'text-violet-700 dark:text-violet-300',
    bgSubtle: 'bg-violet-50/70 dark:bg-violet-950/40',
    border: 'border-violet-200 dark:border-violet-800/70',
    bar: 'bg-violet-600 dark:bg-violet-400',
  },
  cyan: {
    text: 'text-cyan-700 dark:text-cyan-300',
    bgSubtle: 'bg-cyan-50/70 dark:bg-cyan-950/40',
    border: 'border-cyan-200 dark:border-cyan-800/70',
    bar: 'bg-cyan-600 dark:bg-cyan-400',
  },
};

/**
 * Syllabus source-of-truth registry (Module A).
 * Populated strictly from uploaded OvGU Magdeburg CT lecture PDFs.
 * Kept empty until unlocked lecture PDFs are provided — never fabricated.
 */
export const LECTURE_SOURCES: LectureSource[] = [];

export const TOPICS_META: TopicMeta[] = [];

export const CONCEPTS: Concept[] = [];

export const SOURCE_COVERAGE: SourceCoverageRow[] = [];

export function getTopicMeta(topicId: string): TopicMeta | undefined {
  return TOPICS_META.find((t) => t.id === topicId);
}

export function getAdjacentTopics(topicId: string): {
  prev: TopicMeta | null;
  next: TopicMeta | null;
} {
  const ordered = [...TOPICS_META].sort((a, b) => a.order - b.order);
  const idx = ordered.findIndex((t) => t.id === topicId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}
