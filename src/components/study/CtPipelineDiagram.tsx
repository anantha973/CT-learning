import { CT_PIPELINE_STAGES, TOPICS_META } from '../../content/curriculum';
import { navigateTo } from '../../lib/router';
import type { PipelineStageId } from '../../types/study';

interface CtPipelineDiagramProps {
  activeStage?: PipelineStageId;
  compact?: boolean;
}

export function CtPipelineDiagram({
  activeStage,
  compact = false,
}: CtPipelineDiagramProps) {
  const handleStageClick = (stageId: PipelineStageId) => {
    const firstTopic = TOPICS_META.find((t) => t.pipelineStage === stageId);
    if (firstTopic) {
      navigateTo({ name: 'topic', topicId: firstTopic.id });
    } else {
      navigateTo({ name: 'coverage' });
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 960 150"
        role="img"
        aria-label="Computed Tomography imaging pipeline from X-ray generation to image quality and dose"
        className={`w-full min-w-[680px] ${compact ? 'max-h-[126px]' : 'max-h-[160px]'}`}
      >
        <defs>
          <marker
            id="ct-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1 L 10 5 L 0 9 z"
              className="fill-slate-400 dark:fill-slate-500"
            />
          </marker>
        </defs>

        {CT_PIPELINE_STAGES.map((stage, idx) => {
          const x = 14 + idx * 158;
          const y = 24;
          const w = 138;
          const h = 96;
          const isHighlighted = activeStage === stage.id;
          const mappedCount = TOPICS_META.filter(
            (t) => t.pipelineStage === stage.id
          ).length;

          return (
            <g key={stage.id}>
              {idx < CT_PIPELINE_STAGES.length - 1 && (
                <line
                  x1={x + w + 2}
                  y1={y + h / 2}
                  x2={x + 154}
                  y2={y + h / 2}
                  strokeWidth="1.5"
                  markerEnd="url(#ct-arrow)"
                  className="stroke-slate-300 dark:stroke-slate-700"
                />
              )}

              <g
                role="button"
                tabIndex={0}
                onClick={() => handleStageClick(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleStageClick(stage.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="10"
                  strokeWidth={isHighlighted ? 2 : 1}
                  className={
                    isHighlighted
                      ? 'fill-sky-50 stroke-sky-700 dark:fill-sky-950/70 dark:stroke-sky-400'
                      : 'fill-white stroke-slate-200 hover:stroke-sky-500 dark:fill-slate-900 dark:stroke-slate-800 dark:hover:stroke-sky-500'
                  }
                />
                <text
                  x={x + 12}
                  y={y + 24}
                  className={`font-mono text-[11px] font-medium ${
                    isHighlighted
                      ? 'fill-sky-700 dark:fill-sky-300'
                      : 'fill-slate-400 dark:fill-slate-500'
                  }`}
                >
                  0{stage.order}
                </text>
                <text
                  x={x + 12}
                  y={y + 48}
                  className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold"
                >
                  {stage.shortLabel}
                </text>
                <text
                  x={x + 12}
                  y={y + 72}
                  className="fill-slate-500 dark:fill-slate-400 text-[11px]"
                >
                  {mappedCount > 0
                    ? `${mappedCount} ${mappedCount === 1 ? 'topic' : 'topics'}`
                    : 'Awaiting slides'}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
