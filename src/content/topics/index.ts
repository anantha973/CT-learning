import type { TopicData } from '../../types/study';

/**
 * One file per topic under src/content/topics/<topic-id>.ts, registered here
 * once the unlocked OvGU lecture PDFs are ingested.
 */
export const TOPIC_DATA_MAP: Record<string, TopicData> = {};

export const ALL_TOPICS_DATA: TopicData[] = Object.values(TOPIC_DATA_MAP).sort(
  (a, b) => a.meta.order - b.meta.order
);

export function getTopicData(topicId: string): TopicData | undefined {
  return TOPIC_DATA_MAP[topicId];
}
