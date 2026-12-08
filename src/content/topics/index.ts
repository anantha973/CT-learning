import type { TopicData } from '../../types/study';
import { topicCtIntroMotivation } from './ct-intro-motivation';
import { topicXrayPhysicsScatter } from './xray-physics-scatter';
import { topicAttenuationLambertBeer } from './attenuation-lambert-beer';
import { topicHounsfieldWindowing } from './hounsfield-windowing';
import { topicMathFoundationsInverse } from './math-foundations-inverse';
import { topicAlgebraicReconstructionArt } from './algebraic-reconstruction-art';
import { topicRadonSinogramFourier } from './radon-sinogram-fourier';
import { topicFilteredBackprojectionFbp } from './filtered-backprojection-fbp';

/**
 * Single source of truth for all syllabus topics (one file per topic).
 * TOPICS_META and CONCEPTS in src/content/curriculum.ts derive directly from this registry.
 */
const REGISTERED_TOPICS: TopicData[] = [
  topicCtIntroMotivation,
  topicXrayPhysicsScatter,
  topicAttenuationLambertBeer,
  topicHounsfieldWindowing,
  topicMathFoundationsInverse,
  topicAlgebraicReconstructionArt,
  topicRadonSinogramFourier,
  topicFilteredBackprojectionFbp,
];

export const ALL_TOPICS_DATA: TopicData[] = [...REGISTERED_TOPICS].sort(
  (a, b) => a.meta.order - b.meta.order
);

export const TOPIC_DATA_MAP: Record<string, TopicData> = Object.fromEntries(
  ALL_TOPICS_DATA.map((topic) => [topic.meta.id, topic])
);

export function getTopicData(topicId: string): TopicData | undefined {
  return TOPIC_DATA_MAP[topicId];
}
