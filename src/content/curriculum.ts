import type {
  Concept,
  LectureSource,
  PipelineStageId,
  SourceCoverageRow,
  TopicAccent,
  TopicMeta,
} from '../types/study';
import { ALL_TOPICS_DATA } from './topics';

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
    label: 'X-Ray Physics & Scatter Control',
    shortLabel: 'X-Ray & ASG',
    summary: '20–150 keV soft/hard X-rays, c=λf, E=hf, scatter deterioration, 1D/2D ASG',
  },
  {
    id: 'attenuation',
    order: 2,
    label: 'Patient Attenuation & Lambert-Beer',
    shortLabel: 'Attenuation',
    summary: 'Lambert-Beer line integral, extinction ε, Photoelectric, Compton, K/L edges',
  },
  {
    id: 'acquisition',
    order: 3,
    label: 'Clinical Motivation & 3D CT',
    shortLabel: 'CT vs. X-Ray',
    summary: '2D superposition vs 3D slices, 1974–2000 Spiral CT, angiography & colonoscopy',
  },
  {
    id: 'reconstruction',
    order: 4,
    label: 'Math, ART, Radon & Fourier-Slice',
    shortLabel: 'Reconstruction',
    summary: 'Operators, Inverse Problems, Kaczmarz ART, Radon sinogram, Fourier-Slice Theorem',
  },
  {
    id: 'display',
    order: 5,
    label: 'Hounsfield Scale & Windowing',
    shortLabel: 'HU & Display',
    summary: 'Water-referenced HU normalization, EN/DE tissue ranges, 0–80 HU soft windowing',
  },
  {
    id: 'quality',
    order: 6,
    label: 'FBP, Sampling, Aliasing & Kernels',
    shortLabel: 'FBP & Kernels',
    summary: '|w| ramp filter, 1/r PBF blur, Nyquist w_max, Ram-Lak vs Shepp-Logan, soft/sharp',
  },
];

export interface TopicAccentStyle {
  text: string;
  bgSubtle: string;
  border: string;
  bar: string;
  rail: string;
  marker: string;
  badgeBg: string;
  badgeText: string;
  activeHeader: string;
  chipBorder: string;
}

export const TOPIC_ACCENT_STYLES: Record<TopicAccent, TopicAccentStyle> = {
  sky: {
    text: 'text-sky-700 dark:text-sky-300',
    bgSubtle: 'bg-sky-50/70 dark:bg-sky-950/40',
    border: 'border-sky-200 dark:border-sky-800/70',
    bar: 'bg-sky-600 dark:bg-sky-400',
    rail: 'border-l-sky-500 dark:border-l-sky-400',
    marker: 'marker:text-sky-600 dark:marker:text-sky-400',
    badgeBg: 'bg-sky-100/80 dark:bg-sky-950/75',
    badgeText: 'text-sky-800 dark:text-sky-200',
    activeHeader: 'bg-sky-50/55 dark:bg-sky-950/30',
    chipBorder: 'border-sky-200/90 dark:border-sky-800/70',
  },
  teal: {
    text: 'text-teal-700 dark:text-teal-300',
    bgSubtle: 'bg-teal-50/70 dark:bg-teal-950/40',
    border: 'border-teal-200 dark:border-teal-800/70',
    bar: 'bg-teal-600 dark:bg-teal-400',
    rail: 'border-l-teal-500 dark:border-l-teal-400',
    marker: 'marker:text-teal-600 dark:marker:text-teal-400',
    badgeBg: 'bg-teal-100/80 dark:bg-teal-950/75',
    badgeText: 'text-teal-800 dark:text-teal-200',
    activeHeader: 'bg-teal-50/55 dark:bg-teal-950/30',
    chipBorder: 'border-teal-200/90 dark:border-teal-800/70',
  },
  indigo: {
    text: 'text-indigo-700 dark:text-indigo-300',
    bgSubtle: 'bg-indigo-50/70 dark:bg-indigo-950/40',
    border: 'border-indigo-200 dark:border-indigo-800/70',
    bar: 'bg-indigo-600 dark:bg-indigo-400',
    rail: 'border-l-indigo-500 dark:border-l-indigo-400',
    marker: 'marker:text-indigo-600 dark:marker:text-indigo-400',
    badgeBg: 'bg-indigo-100/80 dark:bg-indigo-950/75',
    badgeText: 'text-indigo-800 dark:text-indigo-200',
    activeHeader: 'bg-indigo-50/55 dark:bg-indigo-950/30',
    chipBorder: 'border-indigo-200/90 dark:border-indigo-800/70',
  },
  emerald: {
    text: 'text-emerald-700 dark:text-emerald-300',
    bgSubtle: 'bg-emerald-50/70 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/70',
    bar: 'bg-emerald-600 dark:bg-emerald-400',
    rail: 'border-l-emerald-500 dark:border-l-emerald-400',
    marker: 'marker:text-emerald-600 dark:marker:text-emerald-400',
    badgeBg: 'bg-emerald-100/80 dark:bg-emerald-950/75',
    badgeText: 'text-emerald-800 dark:text-emerald-200',
    activeHeader: 'bg-emerald-50/55 dark:bg-emerald-950/30',
    chipBorder: 'border-emerald-200/90 dark:border-emerald-800/70',
  },
  amber: {
    text: 'text-amber-700 dark:text-amber-300',
    bgSubtle: 'bg-amber-50/70 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/70',
    bar: 'bg-amber-600 dark:bg-amber-400',
    rail: 'border-l-amber-500 dark:border-l-amber-400',
    marker: 'marker:text-amber-600 dark:marker:text-amber-400',
    badgeBg: 'bg-amber-100/80 dark:bg-amber-950/75',
    badgeText: 'text-amber-800 dark:text-amber-200',
    activeHeader: 'bg-amber-50/55 dark:bg-amber-950/30',
    chipBorder: 'border-amber-200/90 dark:border-amber-800/70',
  },
  rose: {
    text: 'text-rose-700 dark:text-rose-300',
    bgSubtle: 'bg-rose-50/70 dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800/70',
    bar: 'bg-rose-600 dark:bg-rose-400',
    rail: 'border-l-rose-500 dark:border-l-rose-400',
    marker: 'marker:text-rose-600 dark:marker:text-rose-400',
    badgeBg: 'bg-rose-100/80 dark:bg-rose-950/75',
    badgeText: 'text-rose-800 dark:text-rose-200',
    activeHeader: 'bg-rose-50/55 dark:bg-rose-950/30',
    chipBorder: 'border-rose-200/90 dark:border-rose-800/70',
  },
  violet: {
    text: 'text-violet-700 dark:text-violet-300',
    bgSubtle: 'bg-violet-50/70 dark:bg-violet-950/40',
    border: 'border-violet-200 dark:border-violet-800/70',
    bar: 'bg-violet-600 dark:bg-violet-400',
    rail: 'border-l-violet-500 dark:border-l-violet-400',
    marker: 'marker:text-violet-600 dark:marker:text-violet-400',
    badgeBg: 'bg-violet-100/80 dark:bg-violet-950/75',
    badgeText: 'text-violet-800 dark:text-violet-200',
    activeHeader: 'bg-violet-50/55 dark:bg-violet-950/30',
    chipBorder: 'border-violet-200/90 dark:border-violet-800/70',
  },
  cyan: {
    text: 'text-cyan-700 dark:text-cyan-300',
    bgSubtle: 'bg-cyan-50/70 dark:bg-cyan-950/40',
    border: 'border-cyan-200 dark:border-cyan-800/70',
    bar: 'bg-cyan-600 dark:bg-cyan-400',
    rail: 'border-l-cyan-500 dark:border-l-cyan-400',
    marker: 'marker:text-cyan-600 dark:marker:text-cyan-400',
    badgeBg: 'bg-cyan-100/80 dark:bg-cyan-950/75',
    badgeText: 'text-cyan-800 dark:text-cyan-200',
    activeHeader: 'bg-cyan-50/55 dark:bg-cyan-950/30',
    chipBorder: 'border-cyan-200/90 dark:border-cyan-800/70',
  },
};

/**
 * Verified inventory of all uploaded OvGU Magdeburg CT course documents (WT 2026/27).
 * Includes all 9 valid, readable PDFs (131 total slides/pages, 100% audited).
 */
export const LECTURE_SOURCES: LectureSource[] = [
  {
    id: 'L1',
    number: 1,
    title: 'Lecture 1 — Introduction & Theoretical Prerequisites (Prof. Dr. G. Rose)',
    filename: 'CT-1-Einführung_Englisch.pdf',
    slideCount: 30,
    appendixRange: '15 PDF pages (2 slides/page; s1–s30)',
    notes: 'Covers clinical CT motivation, X-ray physics, scatter/ASG, Lambert-Beer, tissue μ, and Hounsfield scale.',
  },
  {
    id: 'L2A',
    number: 2,
    title: 'Lecture 2 (Part 1) — Algebraic Reconstruction Technique (ART) (Prof. Dr. G. Rose)',
    filename: 'CT-2-Reco_engl-t.pdf',
    slideCount: 28,
    appendixRange: '14 PDF pages (2 slides/page; s1–s28, incl. MATLAB ART exercise on s28)',
    notes: 'Covers discretization, 512×512 memory proof, 2×2 & 3×3 ART, Kaczmarz d≠1 update, sparse matrix A, finite ray thickness.',
  },
  {
    id: 'L2B',
    number: 3,
    title: 'Lecture 2 (Part 2) — Analytical Reconstruction Methods & FBP (Prof. Dr. G. Rose)',
    filename: 'CT-2-Reco_engl-tmp.pdf',
    slideCount: 51,
    appendixRange: '26 PDF pages (s1–s47, s49–s52; slide number 48 skipped on deck)',
    notes: 'Covers Radon transform, sinogram, Fourier-Slice Theorem, Direct Fourier Reconstruction, analytical FBP, 1/r blur, sampling/aliasing, Ram-Lak, Shepp-Logan, and clinical kernels.',
  },
  {
    id: 'N1',
    number: 4,
    title: 'Handwritten Lecture 1 Notes (13 Oct 2026)',
    filename: 'Introduction-mirko_notes.pdf',
    slideCount: 3,
    appendixRange: '3 handwritten pages (p1–p3)',
  },
  {
    id: 'N2',
    number: 5,
    title: 'Handwritten Lecture 2 ART Notes (20 & 27 Oct 2026)',
    filename: 'Lecture-2_mirko-notes.pdf',
    slideCount: 5,
    appendixRange: '5 handwritten pages (p1–p5)',
  },
  {
    id: 'T1',
    number: 6,
    title: 'Tutorial 1 — Mathematical Refresher (Dr. M. Volk)',
    filename: 'Tutorial 1.pdf',
    slideCount: 3,
    appendixRange: '3 pages (p1–p3)',
  },
  {
    id: 'T2',
    number: 7,
    title: 'Tutorial 2 — Inverse Problems, Integration & Linear Algebra (Dr. M. Volk & J. Kley)',
    filename: 'Tutorial2.pdf',
    slideCount: 5,
    appendixRange: '5 pages (p1–p5; 5 Nov 2026)',
  },
  {
    id: 'T3',
    number: 8,
    title: 'Tutorial 3 — Radiography vs. CT, Lambert-Beer & 2×2 ART (Dr. M. Volk)',
    filename: 'Tutorial3.pdf',
    slideCount: 3,
    appendixRange: '3 pages (p1–p3; 19 Nov 2026; header typo prints "Tutorial 2")',
  },
  {
    id: 'T4',
    number: 9,
    title: 'Tutorial 4 — Radon Transform & Analytical CT Reconstruction (Dr. M. Volk)',
    filename: 'Tutorial 4.pdf',
    slideCount: 3,
    appendixRange: '3 pages (p1–p3)',
    notes: 'Covers Radon line parameterization, linearity, [0, π) symmetry, Lambert–Beer link, parallel vs. fan-beam profiles, unit disk 2√(1−s²), 12×3 sinogram exercise, unfiltered backprojection, FST, Direct Fourier & FBP windows.',
  },
];

/**
 * Derived directly from registered topic files (single source of truth — zero drift).
 */
export const TOPICS_META: TopicMeta[] = ALL_TOPICS_DATA.map((t) => t.meta);

export const CONCEPTS: Concept[] = ALL_TOPICS_DATA.flatMap((t) => t.concepts);

/**
 * 100% slide-range audit across all 9 valid readable PDFs.
 */
export const SOURCE_COVERAGE: SourceCoverageRow[] = [
  {
    id: 'cov-l1-intro',
    lectureId: 'L1',
    slideRange: 's1–s14, s30',
    sectionTitle: 'Title, Course Contents, Literature, Goal of Medical Imaging, 1974 vs. 2000 CT, Volume Rendering, Angiography & Virtual Colonoscopy',
    topicId: 'ct-intro-motivation',
    status: 'covered',
  },
  {
    id: 'cov-l1-xray',
    lectureId: 'L1',
    slideRange: 's15–s20',
    sectionTitle: 'X-Ray Physics (c=λf, E=hf, 20–150 keV, soft/hard), Radiography Scatter & 1D/2D Anti-Scatter Grids (ASG)',
    topicId: 'xray-physics-scatter',
    status: 'covered',
  },
  {
    id: 'cov-l1-beer',
    lectureId: 'L1',
    slideRange: 's21–s26',
    sectionTitle: 'Lambert-Beer Law, Transmission/Absorptance/Extinction, Water/Lead/Carbon μ Curves & 60 keV Tissue Table',
    topicId: 'attenuation-lambert-beer',
    status: 'flagged',
    note: 'Flagged: s21 typo "homogeneous, i.e. μ=μ(x)"; τ reused for Transmission (s22) and Photo-Effect (s23); "Crabon" typo (s25).',
  },
  {
    id: 'cov-l1-hu',
    lectureId: 'L1',
    slideRange: 's27–s29',
    sectionTitle: 'Hounsfield Scale Formula, Anatomical HU Bar Chart (EN/DE) & 0–80 HU Soft-Tissue Windowing',
    topicId: 'hounsfield-windowing',
    status: 'flagged',
    note: 'Minor typos on s27 ("whater", "μ_Watter"); minor HU range variation between s28 bar chart and s29 zoomed labels (use s29 numeric labels as primary exam reference).',
  },
  {
    id: 'cov-n1-all',
    lectureId: 'N1',
    slideRange: 'p1–p3',
    sectionTitle: 'Handwritten Lecture 1 Notes (CT vs. X-Ray, ASG 70–80% scatter removal, Lambert-Beer, Water μ=τ+σ, Lead shielding)',
    topicId: 'xray-physics-scatter',
    status: 'flagged',
    note: 'Cross-covered across Topics 1–3. Flagged: p2 phrasing "decreases primary radiation absorption" for denser ASG lamellae; p3 writes 20 keV μ in 1/m instead of cm⁻¹.',
  },
  {
    id: 'cov-t1-all',
    lectureId: 'T1',
    slideRange: 'p1–p3',
    sectionTitle: 'Math Refresher: Linear Operators, Inner Product, L² Norm, Adjoint, 1D/2D Fourier Transform & Convolution Theorem',
    topicId: 'math-foundations-inverse',
    status: 'covered',
  },
  {
    id: 'cov-t2-all',
    lectureId: 'T2',
    slideRange: 'p1–p5',
    sectionTitle: 'Forward vs. Inverse Problems, Well-Posed vs. Ill-Posed, Riemann/Midpoint Integral, Linear Systems Au=f & Least Squares',
    topicId: 'math-foundations-inverse',
    status: 'covered',
  },
  {
    id: 'cov-t3-all',
    lectureId: 'T3',
    slideRange: 'p1–p3',
    sectionTitle: 'X-Ray vs. CT Comparison, Lambert-Beer 3×3 Grid Exercise, Voxel Gray Values & 2×2 ART Exercise',
    topicId: 'algebraic-reconstruction-art',
    status: 'flagged',
    note: 'Header typo prints "CT1: Tutorial 2" on all 3 pages; cross-covered in Topics 1, 3, 4, and 6.',
  },
  {
    id: 'cov-l2a-all',
    lectureId: 'L2A',
    slideRange: 's1–s28',
    sectionTitle: 'Voxel Discretization, 512×512 Matrix (512 GB), 2×2 & 3×3 ART Walkthroughs, Kaczmarz d≠1 Derivation, Sparse Matrix A, Conical Rays & MATLAB Exercise',
    topicId: 'algebraic-reconstruction-art',
    status: 'flagged',
    note: 'Flagged: s10/s11/s26 horiz3 prints ε_A2; s15 row 6 prints (0 0 1 1) instead of (0 1 1 0); s25 exponent μ_k^{i+i}.',
  },
  {
    id: 'cov-n2-all',
    lectureId: 'N2',
    slideRange: 'p1–p5',
    sectionTitle: 'Handwritten Lecture 2 ART Notes (Voxel sum, Sparse Matrix, Kaczmarz d² normalization, Finite rays, 10–50 iterations, FBP ~100× faster)',
    topicId: 'algebraic-reconstruction-art',
    status: 'flagged',
    note: 'Student note on p2 writes "512² ≈ 1.4 million" (misreading slide L2A s11 "~1/4 mill." = 262,144).',
  },
  {
    id: 'cov-l2b-radon',
    lectureId: 'L2B',
    slideRange: 's1–s26',
    sectionTitle: 'Inverse Problem, Radon (1917), Hessian Normal Form, Sinogram, Fourier-Slice Theorem & Direct Fourier Reconstruction',
    topicId: 'radon-sinogram-fourier',
    status: 'flagged',
    note: 'Flagged: s8 prints reversed membership symbol "∀ Θ ∋ [0..180°]"; s19 prints a stray closing bracket after P(Θ, ω)] (the 2D FT exponent on s19 is visually clean).',
  },
  {
    id: 'cov-l2b-fbp',
    lectureId: 'L2B',
    slideRange: 's27–s47, s49–s52',
    sectionTitle: 'Analytical Polar FBP Derivation, |w| Filter & Convolution, Pixel Interpolation, 1/r PBF Blur, Sampling/Aliasing, Ram-Lak, Shepp-Logan & Clinical Kernels',
    topicId: 'filtered-backprojection-fbp',
    status: 'flagged',
    note: 'Flagged: s45 prints ε→0 limit as -1/(2πs²) instead of -1/(4π²s²); s34–s35 cite missing slide #57; s48 skipped in numbering.',
  },
  {
    id: 'cov-t4-all',
    lectureId: 'T4',
    slideRange: 'p1–p3',
    sectionTitle: 'Radon Transform Parameterization, Symmetry, Unit Disk 2√(1−s²), 12×3 Sinogram, Unfiltered Backprojection, FST, Direct Fourier & FBP Filters',
    topicId: 'radon-sinogram-fourier',
    status: 'covered',
    note: 'Cross-covered across Topic 7 (Radon, Sinogram, FST, Direct Fourier) and Topic 8 (Unfiltered Backprojection & FBP filter windows).',
  },
];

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
