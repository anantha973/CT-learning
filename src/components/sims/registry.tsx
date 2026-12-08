import type { ReactNode } from 'react';
import type { FlowStep } from '../../types/study';
import { ART_FLOW_STEPS, ArtKaczmarzFlowDiagram } from './ArtKaczmarzFlowDiagram';
import { ArtKaczmarzSim } from './ArtKaczmarzSim';
import { ASG_SCATTER_FLOW_STEPS, AsgScatterFlowDiagram } from './AsgScatterFlowDiagram';
import { CT_INTRO_FLOW_STEPS, CtVsRadiographyDiagram } from './CtVsRadiographyDiagram';
import { FourierMidpointSim } from './FourierMidpointSim';
import { FourierSliceSim } from './FourierSliceSim';
import { HounsfieldWindowingSim } from './HounsfieldWindowingSim';
import { INVERSE_FLOW_STEPS, InverseProblemsFlowDiagram } from './InverseProblemsFlowDiagram';
import { LAMBERT_BEER_FLOW_STEPS, LambertBeerFlowDiagram } from './LambertBeerFlowDiagram';
import { LambertBeerSim } from './LambertBeerSim';
import { MatrixResolutionSim } from './MatrixResolutionSim';
import { FBP_FLOW_STEPS, RadonFbpFlowDiagram } from './RadonFbpFlowDiagram';
import { RADON_FST_FLOW_STEPS, RadonFstFlowDiagram } from './RadonFstFlowDiagram';
import { SinogramFbpSim } from './SinogramFbpSim';
import { WINDOWING_FLOW_STEPS, WindowingFlowDiagram } from './WindowingFlowDiagram';
import { XraySpectrumAsgSim } from './XraySpectrumAsgSim';

export interface TopicVisualBundle {
  diagramTitle: string;
  diagramSteps: FlowStep[];
  diagramWhatToNotice: string;
  diagramExamTakeaway: string;
  renderDiagram: (activeStepIndex: number) => ReactNode;
  renderSim: (sourceTag?: string) => ReactNode;
}

export const CT_INTRO_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'From 2D Projection Superposition to 3D Volumetric CT [L1 s6–s14, s17 · N1 p1 · T3 p1]',
  diagramSteps: CT_INTRO_FLOW_STEPS,
  diagramWhatToNotice:
    'Track the amber soft-tissue target from Step 01 to Step 04: in Step 02 (2D Radiography) it lines up behind dense bone and disappears into a single merged shadow, whereas rotating the gantry in Step 03 lets Step 04 separate bone and target cleanly in depth.',
  diagramExamTakeaway:
    'Tutorial 3 Exercise 1(c) asks how standard X-ray radiography differs from CT—always contrast single-angle depth superposition against multi-angle axial reconstruction, and note the 80 × 80 (1974) to 512 × 512 (2000 Spiral-CT) leap [L1 s8–s9 · T3 p1].',
  renderDiagram: (activeStepIndex) => (
    <CtVsRadiographyDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <MatrixResolutionSim sourceTag="[L1 s8–s9, s17 · N1 p1 · T3 p1]" />,
};

export const XRAY_ASG_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'X-Ray Beam Path, Compton Scatter & Anti-Scatter Grid (ASG) [L1 s16–s20 · N1 p1–p2]',
  diagramSteps: ASG_SCATTER_FLOW_STEPS,
  diagramWhatToNotice:
    'Compare the straight blue primary rays with the oblique red scattered rays from Step 03 into Step 04: the focused lamellae let straight primary photons pass cleanly to the detector while stopping oblique scatter from washing out the shadow dip in Step 05.',
  diagramExamTakeaway:
    'In exams, always name BOTH effects of scattered radiation (patient/physician dose burden + contrast-degrading "film fog") and remember that an ASG removes ~70–80% of scatter because the detector itself cannot separate primary from scattered photons [L1 s18–s20 · N1 p2].',
  renderDiagram: (activeStepIndex) => (
    <AsgScatterFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <XraySpectrumAsgSim sourceTag="[L1 s16–s20 · N1 p1–p2]" />,
};

export const LAMBERT_BEER_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'From Differential Loss dI to Linear Extinction ε & Tissue μ(E) [L1 s21–s26 · T3 p1–p3]',
  diagramSteps: LAMBERT_BEER_FLOW_STEPS,
  diagramWhatToNotice:
    'Notice the structural transformation between Step 02/03 (curving exponential intensity I(x)) and Step 04 (piecewise-linear extinction ε(x) = −ln(I/I₀)). That single logarithm turns multiplicative attenuation into the linear sum CT reconstruction needs.',
  diagramExamTakeaway:
    'Be ready to derive I(D) = I₀ exp(−∫ μ dx) from dI = −μ I dx (Tutorial 3 bonus), define τ, α, and ε, and explain why Compton scattering dominates water above ~30 keV while Photoelectric dominates high-Z lead with sharp K/L edges [L1 s21–s25 · T3 p3].',
  renderDiagram: (activeStepIndex) => (
    <LambertBeerFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <LambertBeerSim sourceTag="[L1 s21–s26 · T3 p2–p3]" />,
};

export const HOUNSFIELD_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'From Raw Attenuation μ to Water-Anchored Hounsfield Windowing [L1 s26–s29]',
  diagramSteps: WINDOWING_FLOW_STEPS,
  diagramWhatToNotice:
    'Compare the shallow gray ramp in Step 04 (where all abdominal soft organs occupy ~4% of display brightness) against the steep 0–80 HU ramp in Step 05 that stretches Kidney, Pancreas, Blood, and Liver across the entire black-to-white display range.',
  diagramExamTakeaway:
    'Memorize the Hounsfield formula anchored to Water = 0 HU and Air = −1000 HU, recall the EN/DE tissue ranges from slide 29, and explain why windowing boosts contrast inside the chosen band without changing the underlying HU data [L1 s27–s29 · T3 p3].',
  renderDiagram: (activeStepIndex) => (
    <WindowingFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <HounsfieldWindowingSim sourceTag="[L1 s27–s29 · T3 p3]" />,
};

export const INVERSE_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'From Continuous Physics to Discretized CT Inverse Problems [T1 p1–p3 · T2 p1–p5]',
  diagramSteps: INVERSE_FLOW_STEPS,
  diagramWhatToNotice:
    'Watch how two parallel mathematical roads emerge from the same forward operator A[f] = g: the Fourier/Convolution path (Step 2) leads directly to analytical reconstruction (FST & FBP), while the Midpoint-rule discretization path (Steps 4–5) turns the integral into Au = f and leads to algebraic reconstruction (ART) and least-squares.',
  diagramExamTakeaway:
    'On the exam, connect the abstract math back to CT: boundedness guarantees forward stability (not a stable inverse), Hadamard’s 3 conditions define well-posedness, the Convolution Theorem justifies frequency-domain filtering, and huge noisy Au = f systems demand iterative least-squares [T1 p1–p2 · T2 p1–p5].',
  renderDiagram: (activeStepIndex) => (
    <InverseProblemsFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <FourierMidpointSim />,
};

export const ART_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'Algebraic Reconstruction Technique (ART / Kaczmarz) Pipeline [L2A s4–s27 · N2 p1–p5]',
  diagramSteps: ART_FLOW_STEPS,
  diagramWhatToNotice:
    'Pay close attention to Step 4: the denominator is the sum of SQUARED ray lengths d_k² = Σ d_kj², NOT the linear sum Σ d_kj. That single square ensures Σ d_ki δ_ki = (δ_k / Σ d_kj²) · Σ d_ki² = δ_k identically.',
  diagramExamTakeaway:
    'If asked to derive ART on the exam: cite the 512⁴ × 8 B = 512 GB memory barrier, write the Kaczmarz update with denominator d_k² = Σ d_kj², prove why Σ d_kj fails when d_ki ≠ 1, and list ART’s 2 advantages (any beam geometry, error compensation) vs. its speed drawback [L2A s11, s22–s24].',
  renderDiagram: (activeStepIndex) => (
    <ArtKaczmarzFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <ArtKaczmarzSim />,
};

export const RADON_FST_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'Radon Transform, Sinogram & Fourier-Slice Theorem Pipeline [L2B s5–s26]',
  diagramSteps: RADON_FST_FLOW_STEPS,
  diagramWhatToNotice:
    'Compare Step 4 and Step 5 side by side: the Fourier-Slice Theorem is mathematically exact, yet collecting radial slices at uniform ΔΘ packs samples tightly near the origin (low spatial frequencies) and spreads them far apart in the outer plane (high spatial frequencies).',
  diagramExamTakeaway:
    'Know the 4-line Dirac-delta proof of the Fourier-Slice Theorem verbatim [L2B s18–s19], know why parallel-beam Θ only runs from 0° to 180°, and explain why Direct Fourier Reconstruction suffers polar-to-Cartesian interpolation artifacts unless replaced by Linogram or analytical FBP [L2B s24–s26].',
  renderDiagram: (activeStepIndex) => (
    <RadonFstFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <FourierSliceSim />,
};

export const FBP_VISUAL_BUNDLE: TopicVisualBundle = {
  diagramTitle: 'From Parallel Line Integrals to Filtered Backprojection [L2B s7–s44]',
  diagramSteps: FBP_FLOW_STEPS,
  diagramWhatToNotice:
    'Follow the eccentric high-attenuation insert from Step 01 through Step 05: it becomes a narrow peak in each 1D projection p_Θ(s), traces a sine wave in the sinogram, gains negative edge side-lobes after |w| filtering, and resolves sharply upon backprojection.',
  diagramExamTakeaway:
    'Exam questions frequently ask you to describe FBP step by step and explain why filtering is necessary—always place 1D convolution with h(s) = F⁻¹(|w|) BEFORE backprojection, and explain that skipping it leaves a 1/r point image function (PBF) blur [L2B s33, s40–s44].',
  renderDiagram: (activeStepIndex) => (
    <RadonFbpFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: () => <SinogramFbpSim sourceTag="[L2B s10–s16, s33–s52]" />,
};

/**
 * Pluggable visual registry keyed by topic ID — all 8 of 8 topics registered.
 */
export const TOPIC_VISUAL_REGISTRY: Record<string, TopicVisualBundle> = {
  'ct-intro-motivation': CT_INTRO_VISUAL_BUNDLE,
  'xray-physics-scatter': XRAY_ASG_VISUAL_BUNDLE,
  'attenuation-lambert-beer': LAMBERT_BEER_VISUAL_BUNDLE,
  'hounsfield-windowing': HOUNSFIELD_VISUAL_BUNDLE,
  'math-foundations-inverse': INVERSE_VISUAL_BUNDLE,
  'algebraic-reconstruction-art': ART_VISUAL_BUNDLE,
  'radon-sinogram-fourier': RADON_FST_VISUAL_BUNDLE,
  'filtered-backprojection-fbp': FBP_VISUAL_BUNDLE,
};
