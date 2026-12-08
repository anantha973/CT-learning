import type { ReactNode } from 'react';
import type { FlowStep } from '../../types/study';
import { FBP_FLOW_STEPS, RadonFbpFlowDiagram } from './RadonFbpFlowDiagram';
import { SinogramFbpSim } from './SinogramFbpSim';

export interface TopicVisualBundle {
  diagramTitle: string;
  diagramSteps: FlowStep[];
  diagramWhatToNotice: string;
  diagramExamTakeaway: string;
  renderDiagram: (activeStepIndex: number) => ReactNode;
  renderSim: (sourceTag?: string) => ReactNode;
}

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
 * Pluggable visual registry keyed by topic ID.
 * Bound directly to the verified OvGU Lecture 2 Part 2 Gold FBP topic.
 */
export const TOPIC_VISUAL_REGISTRY: Record<string, TopicVisualBundle> = {
  'filtered-backprojection-fbp': FBP_VISUAL_BUNDLE,
};
