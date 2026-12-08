import type { FlowStep } from '../../types/study';

export const WINDOWING_FLOW_STEPS: FlowStep[] = [
  {
    id: 'hu-step-1',
    title: 'Raw μ Soft-Tissue Cluster',
    description:
      'Absolute linear attenuation μ [cm⁻¹] varies with X-ray photon energy and squeezes Blood (0.215), Brain (0.210), and Water (0.203 cm⁻¹) into a tiny interval.',
    sourceTag: '[L1 s26–s27]',
  },
  {
    id: 'hu-step-2',
    title: 'Water-Anchored HU Formula',
    description:
      'Because the human body is ~60% water, CT normalizes μ relative to water: μ_rel = ((μ − μ_Water) / μ_Water) · 1000 [HU], fixing Water = 0 HU and Air = −1000 HU.',
    sourceTag: '[L1 s27]',
  },
  {
    id: 'hu-step-3',
    title: 'Full Anatomical HU Axis',
    description:
      'Tissues span over 2000 HU: Air (−1000), Lung (−950 to −550), Fat (−100 to −80), Water (0), Soft Organs (+20 to +70), Spongy Bone (+50 to +200), Compact Bone (+250 to >+1000).',
    sourceTag: '[L1 s28–s29]',
  },
  {
    id: 'hu-step-4',
    title: 'Full-Scale Gray Bottleneck',
    description:
      'Displaying −1000 to +1000 HU linearly across 256 monitor gray levels compresses all abdominal soft organs (20–70 HU) into nearly identical mid-gray shades.',
    sourceTag: '[L1 s29]',
  },
  {
    id: 'hu-step-5',
    title: 'Soft-Tissue Windowing (0–80 HU)',
    description:
      'Windowing stretches a selected sub-range (e.g., 0–80 HU) across full black-to-white display brightness, cleanly separating Kidney (20–40), Pancreas (30–50), Blood (50–60), and Liver (50–70 HU).',
    sourceTag: '[L1 s29]',
  },
];

interface WindowingFlowDiagramProps {
  activeStepIndex: number;
}

export function WindowingFlowDiagram({ activeStepIndex }: WindowingFlowDiagramProps) {
  const stageClass = (idx: number) =>
    activeStepIndex === idx
      ? 'stroke-emerald-600 dark:stroke-emerald-400 fill-emerald-50/75 dark:fill-emerald-950/45'
      : 'stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-slate-900';

  const labelClass = (idx: number) =>
    activeStepIndex === idx
      ? 'fill-emerald-800 dark:fill-emerald-300 font-semibold'
      : 'fill-slate-600 dark:fill-slate-400 font-medium';

  const arrowClass = (fromIdx: number) =>
    activeStepIndex >= fromIdx + 1
      ? 'stroke-emerald-600 dark:stroke-emerald-400'
      : 'stroke-slate-300 dark:stroke-slate-700';

  return (
    <svg
      viewBox="0 0 920 250"
      role="img"
      aria-label="Five-step diagram from raw linear attenuation clustering through water-referenced Hounsfield normalization to narrow 0 to 80 HU soft-tissue gray-scale windowing"
      className="w-full min-w-[700px] h-auto"
    >
      <defs>
        <marker
          id="hu-arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-600 dark:fill-emerald-400" />
        </marker>
        <marker
          id="hu-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-600" />
        </marker>
        <linearGradient id="hu-gray-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>

      {/* Stage 1: Raw μ clustering */}
      <g>
        <rect
          x="10"
          y="24"
          width="162"
          height="186"
          rx="10"
          strokeWidth={activeStepIndex === 0 ? 2 : 1}
          className={stageClass(0)}
        />
        <text x="20" y="46" className={`text-[11px] font-mono ${labelClass(0)}`}>
          01 · Raw μ [cm⁻¹]
        </text>
        <line x1="42" y1="68" x2="42" y2="170" strokeWidth="2" className="stroke-slate-400 dark:stroke-slate-600" />
        {/* Tick marks showing Bone far above, Air at bottom, Blood/Brain/Water squished */}
        <circle cx="42" cy="74" r="4" className="fill-slate-700 dark:fill-slate-200" />
        <text x="52" y="77" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-mono">
          Bone 0.400
        </text>
        <rect x="36" y="114" width="12" height="14" rx="2" className="fill-amber-500/40 stroke-amber-600 dark:stroke-amber-400" />
        <text x="52" y="119" className="fill-amber-800 dark:fill-amber-300 text-[9px] font-mono">
          Blood/Brain
        </text>
        <text x="52" y="130" className="fill-amber-800 dark:fill-amber-300 text-[9px] font-mono">
          Water ~0.21
        </text>
        <circle cx="42" cy="166" r="4" className="fill-slate-400 dark:fill-slate-500" />
        <text x="52" y="169" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">
          Air 0.0002
        </text>
        <text x="20" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Energy-dependent μ
        </text>
      </g>

      <line
        x1="174"
        y1="118"
        x2="196"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 1 ? 'url(#hu-arrow-active)' : 'url(#hu-arrow-muted)'}
        className={arrowClass(0)}
      />

      {/* Stage 2: Water-Anchored Normalization */}
      <g>
        <rect
          x="198"
          y="24"
          width="162"
          height="186"
          rx="10"
          strokeWidth={activeStepIndex === 1 ? 2 : 1}
          className={stageClass(1)}
        />
        <text x="208" y="46" className={`text-[11px] font-mono ${labelClass(1)}`}>
          02 · HU Anchor
        </text>
        <rect
          x="212"
          y="74"
          width="134"
          height="52"
          rx="6"
          className="fill-slate-100 dark:fill-slate-800/80 stroke-emerald-600/50 dark:stroke-emerald-400/50"
        />
        <text x="279" y="96" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-mono font-semibold">
          (μ − μ_W) / μ_W
        </text>
        <text x="279" y="114" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-mono font-semibold">
          × 1000 [HU]
        </text>
        <text x="214" y="146" className="fill-sky-700 dark:fill-sky-400 text-[9px] font-mono">
          Water = 0 HU
        </text>
        <text x="214" y="162" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-mono">
          Air = −1000 HU
        </text>
        <text x="208" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Body is ~60% water
        </text>
      </g>

      <line
        x1="362"
        y1="118"
        x2="384"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 2 ? 'url(#hu-arrow-active)' : 'url(#hu-arrow-muted)'}
        className={arrowClass(1)}
      />

      {/* Stage 3: Full HU Scale */}
      <g>
        <rect
          x="386"
          y="24"
          width="162"
          height="186"
          rx="10"
          strokeWidth={activeStepIndex === 2 ? 2 : 1}
          className={stageClass(2)}
        />
        <text x="396" y="46" className={`text-[11px] font-mono ${labelClass(2)}`}>
          03 · Full HU Axis
        </text>
        {/* Vertical grayscale bar */}
        <rect x="404" y="66" width="14" height="106" rx="2" fill="url(#hu-gray-grad)" className="stroke-slate-400 dark:stroke-slate-600" />
        <text x="424" y="75" className="fill-slate-700 dark:fill-slate-200 text-[9px] font-mono">
          +1000 Bone
        </text>
        <text x="424" y="114" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono font-semibold">
          0..80 Soft organs
        </text>
        <text x="424" y="132" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">
          −90 Fat
        </text>
        <text x="424" y="152" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">
          −750 Lung
        </text>
        <text x="424" y="170" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
          −1000 Air
        </text>
        <text x="396" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          2000+ HU total span
        </text>
      </g>

      <line
        x1="550"
        y1="118"
        x2="572"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 3 ? 'url(#hu-arrow-active)' : 'url(#hu-arrow-muted)'}
        className={arrowClass(2)}
      />

      {/* Stage 4: Full-Scale Gray Compression */}
      <g>
        <rect
          x="574"
          y="24"
          width="162"
          height="186"
          rx="10"
          strokeWidth={activeStepIndex === 3 ? 2 : 1}
          className={stageClass(3)}
        />
        <text x="584" y="46" className={`text-[11px] font-mono ${labelClass(3)}`}>
          04 · Wide Display
        </text>
        {/* Flat shallow ramp */}
        <line x1="594" y1="160" x2="718" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <line x1="594" y1="74" x2="594" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <line x1="596" y1="158" x2="716" y2="78" strokeWidth="2" className="stroke-slate-500 dark:stroke-slate-400" />
        {/* Tiny highlighted sliver around 0..80 */}
        <rect x="652" y="110" width="12" height="14" className="fill-rose-500/35 stroke-rose-600 dark:stroke-rose-400" />
        <text x="602" y="92" className="fill-rose-700 dark:fill-rose-400 text-[9px] font-mono">
          Only ~4% of gray!
        </text>
        <text x="584" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Soft organs look flat
        </text>
      </g>

      <line
        x1="738"
        y1="118"
        x2="760"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 4 ? 'url(#hu-arrow-active)' : 'url(#hu-arrow-muted)'}
        className={arrowClass(3)}
      />

      {/* Stage 5: Narrow Windowing 0-80 HU */}
      <g>
        <rect
          x="762"
          y="24"
          width="148"
          height="186"
          rx="10"
          strokeWidth={activeStepIndex === 4 ? 2 : 1}
          className={stageClass(4)}
        />
        <text x="772" y="46" className={`text-[11px] font-mono ${labelClass(4)}`}>
          05 · Window 0–80
        </text>
        {/* Steep stretched window ramp */}
        <line x1="780" y1="160" x2="896" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <line x1="780" y1="74" x2="780" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <polyline
          points="782,158 824,158 852,78 894,78"
          fill="none"
          strokeWidth="2.4"
          className="stroke-emerald-600 dark:stroke-emerald-400"
        />
        <text x="786" y="90" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono">
          Liver 50–70
        </text>
        <text x="786" y="103" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono">
          Blood 50–60
        </text>
        <text x="786" y="116" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono">
          Pancr 30–50
        </text>
        <text x="786" y="129" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono">
          Kidney 20–40
        </text>
        <text x="772" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Full contrast stretch
        </text>
      </g>

      <text x="12" y="236" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
        Water normalization standardizes CT numbers across scanners · Windowing stretches narrow organ bands across all 256 display gray levels
      </text>
    </svg>
  );
}
