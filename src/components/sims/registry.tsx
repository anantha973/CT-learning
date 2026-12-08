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
  diagramTitle: 'From X-Ray Line Integrals to Filtered Backprojection',
  diagramSteps: FBP_FLOW_STEPS,
  diagramWhatToNotice:
    'Follow the eccentric high-attenuation insert from Step 01 through Step 05: it becomes a narrow peak in each 1D projection, traces a sine wave in the sinogram, gains negative edge side-lobes after 1D ramp filtering, and resolves sharply upon backprojection.',
  diagramExamTakeaway:
    'Exam questions frequently ask you to sketch and label the reconstruction chain in order—always place 1D frequency filtering BEFORE backprojection and explain why skipping it causes the 1/r star blur.',
  renderDiagram: (activeStepIndex) => (
    <RadonFbpFlowDiagram activeStepIndex={activeStepIndex} />
  ),
  renderSim: (sourceTag) => <SinogramFbpSim sourceTag={sourceTag} />,
};

/**
 * Pluggable visual registry keyed by topic ID.
 * When unlocked OvGU lecture PDFs establish the exact topic ID for
 * Projections, Sinogram, and Filtered Backprojection, register it here
 * so TopicPage Sections 4 and 5 automatically mount its interactive visuals.
 */
export const TOPIC_VISUAL_REGISTRY: Record<string, TopicVisualBundle> = {
  'projections-sinogram-fbp': FBP_VISUAL_BUNDLE,
};
