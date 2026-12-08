import type { FlowStep } from '../../types/study';

export const ASG_SCATTER_FLOW_STEPS: FlowStep[] = [
  {
    id: 'asg-step-1',
    title: 'X-Ray Tube & Aperture',
    description:
      'The generator drives the X-ray tube to emit a polychromatic 20–150 keV spectrum; an aperture and base plate collimate the beam and block off-focal wall rays (Wandstrahlen).',
    sourceTag: '[L1 s16–s17, s19 · N1 p2]',
  },
  {
    id: 'asg-step-2',
    title: 'Primary Ray Attenuation',
    description:
      'Primary photons travel in straight lines through the patient; material-dependent photoelectric absorption and interaction-free passage shape the diagnostic shadow profile.',
    sourceTag: '[L1 s16–s17]',
  },
  {
    id: 'asg-step-3',
    title: 'Scattered Radiation (Compton)',
    description:
      'Compton interactions in the patient and table top deflect photons at oblique angles—creating radiation burden for patient/staff and an unstructured haze ("film fog") that washes out contrast.',
    sourceTag: '[L1 s16–s19 · N1 p1]',
  },
  {
    id: 'asg-step-4',
    title: 'Anti-Scatter Grid (1D / 2D)',
    description:
      'Angled absorbing lamellae aligned toward the tube focus transmit straight primary rays while blocking up to 70–80% of oblique scattered photons (1D linear vs. 2D crossed grid).',
    sourceTag: '[L1 s19–s20 · N1 p2]',
  },
  {
    id: 'asg-step-5',
    title: 'Detector & Lead Shielding',
    description:
      'Because the detector cannot distinguish primary from scattered photons itself, the ASG restores sharp anatomical contrast (as in the 75 kV pelvis) while a rear lead plate absorbs residual rays.',
    sourceTag: '[L1 s18–s19 · N1 p2]',
  },
];

interface AsgScatterFlowDiagramProps {
  activeStepIndex: number;
}

export function AsgScatterFlowDiagram({ activeStepIndex }: AsgScatterFlowDiagramProps) {
  const stageClass = (idx: number) =>
    activeStepIndex === idx
      ? 'stroke-amber-600 dark:stroke-amber-400 fill-amber-50/75 dark:fill-amber-950/45'
      : 'stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-slate-900';

  const labelClass = (idx: number) =>
    activeStepIndex === idx
      ? 'fill-amber-800 dark:fill-amber-300 font-semibold'
      : 'fill-slate-600 dark:fill-slate-400 font-medium';

  const arrowClass = (fromIdx: number) =>
    activeStepIndex >= fromIdx + 1
      ? 'stroke-amber-600 dark:stroke-amber-400'
      : 'stroke-slate-300 dark:stroke-slate-700';

  return (
    <svg
      viewBox="0 0 920 250"
      role="img"
      aria-label="Five-step X-ray beam and scatter suppression diagram from X-ray tube and aperture through patient scatter, 1D or 2D anti-scatter grid, to detector and lead plate"
      className="w-full min-w-[700px] h-auto"
    >
      <defs>
        <marker
          id="asg-arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-600 dark:fill-amber-400" />
        </marker>
        <marker
          id="asg-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-600" />
        </marker>
      </defs>

      {/* Stage 1: X-Ray Tube & Aperture */}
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
          01 · Tube &amp; Aperture
        </text>
        {/* Tube housing */}
        <rect
          x="32"
          y="68"
          width="48"
          height="32"
          rx="6"
          className="fill-slate-200 dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="1.5"
        />
        <circle cx="56" cy="84" r="5" className="fill-amber-500 dark:fill-amber-400" />
        {/* Base plate + aperture pinhole */}
        <line x1="26" y1="118" x2="72" y2="118" strokeWidth="4" className="stroke-slate-700 dark:stroke-slate-300" />
        <line x1="94" y1="118" x2="148" y2="118" strokeWidth="4" className="stroke-slate-700 dark:stroke-slate-300" />
        {/* Useful beam through aperture */}
        <line x1="56" y1="89" x2="78" y2="168" strokeWidth="1.5" className="stroke-sky-600 dark:stroke-sky-400" />
        <line x1="56" y1="89" x2="108" y2="168" strokeWidth="1.5" className="stroke-sky-600 dark:stroke-sky-400" />
        {/* Blocked Wandstrahlen */}
        <line
          x1="70"
          y1="96"
          x2="132"
          y2="116"
          strokeWidth="1.3"
          strokeDasharray="3 2"
          className="stroke-rose-500 dark:stroke-rose-400"
        />
        <text x="88" y="88" className="fill-rose-700 dark:fill-rose-400 text-[9px] font-mono">
          Wandstrahlen
        </text>
        <text x="22" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          20–150 keV collimated
        </text>
      </g>

      <line
        x1="174"
        y1="118"
        x2="196"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 1 ? 'url(#asg-arrow-active)' : 'url(#asg-arrow-muted)'}
        className={arrowClass(0)}
      />

      {/* Stage 2: Primary Attenuation */}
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
          02 · Primary Rays
        </text>
        <ellipse
          cx="279"
          cy="118"
          rx="42"
          ry="30"
          className="fill-slate-200/80 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
        />
        {/* Dense bone core absorbing primary ray */}
        <circle cx="279" cy="118" r="12" className="fill-slate-700 dark:fill-slate-200" />
        {/* Straight rays */}
        {[-22, 0, 22].map((dx) => (
          <line
            key={dx}
            x1={279 + dx}
            y1="62"
            x2={279 + dx}
            y2={dx === 0 ? 114 : 172}
            strokeWidth={dx === 0 ? 2 : 1.5}
            className={
              dx === 0
                ? 'stroke-amber-600 dark:stroke-amber-400'
                : 'stroke-sky-600 dark:stroke-sky-400'
            }
          />
        ))}
        <text x="294" y="106" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-mono">
          Photo-abs
        </text>
        <text x="208" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Straight shadow info
        </text>
      </g>

      <line
        x1="362"
        y1="118"
        x2="384"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 2 ? 'url(#asg-arrow-active)' : 'url(#asg-arrow-muted)'}
        className={arrowClass(1)}
      />

      {/* Stage 3: Compton Scatter & Film Fog */}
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
          03 · Scatter Haze
        </text>
        <ellipse
          cx="467"
          cy="108"
          rx="38"
          ry="24"
          className="fill-slate-200/80 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
        />
        {/* Table top line */}
        <line x1="412" y1="142" x2="522" y2="142" strokeWidth="3" className="stroke-slate-500 dark:stroke-slate-500" />
        {/* Incident + scattered red deflected rays */}
        <line x1="452" y1="62" x2="452" y2="108" strokeWidth="1.6" className="stroke-sky-600 dark:stroke-sky-400" />
        <line x1="482" y1="62" x2="482" y2="142" strokeWidth="1.6" className="stroke-sky-600 dark:stroke-sky-400" />
        {/* Deflected oblique rays */}
        <line x1="452" y1="108" x2="516" y2="168" strokeWidth="1.8" strokeDasharray="4 2" className="stroke-rose-600 dark:stroke-rose-400" />
        <line x1="452" y1="108" x2="404" y2="132" strokeWidth="1.5" strokeDasharray="3 2" className="stroke-rose-600 dark:stroke-rose-400" />
        <line x1="482" y1="142" x2="424" y2="170" strokeWidth="1.8" strokeDasharray="4 2" className="stroke-rose-600 dark:stroke-rose-400" />
        <circle cx="452" cy="108" r="3.5" className="fill-rose-600 dark:fill-rose-400" />
        <circle cx="482" cy="142" r="3.5" className="fill-rose-600 dark:fill-rose-400" />
        <text x="396" y="196" className="fill-rose-700 dark:fill-rose-400 text-[10px] font-mono">
          Dose burden + film fog
        </text>
      </g>

      <line
        x1="550"
        y1="118"
        x2="572"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 3 ? 'url(#asg-arrow-active)' : 'url(#asg-arrow-muted)'}
        className={arrowClass(2)}
      />

      {/* Stage 4: Anti-Scatter Grid (ASG) */}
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
          04 · 1D / 2D ASG
        </text>
        {/* Lamellae aligned toward focal spot */}
        {[600, 622, 644, 666, 688, 710].map((lx, idx) => {
          const tilt = (idx - 2.5) * 2.4;
          return (
            <line
              key={lx}
              x1={lx - tilt}
              y1="96"
              x2={lx + tilt}
              y2="140"
              strokeWidth="4"
              className="stroke-slate-700 dark:stroke-slate-200"
            />
          );
        })}
        {/* Primary ray passing cleanly between septa */}
        <line x1="655" y1="62" x2="655" y2="172" strokeWidth="2" className="stroke-sky-600 dark:stroke-sky-400" />
        {/* Oblique scattered rays stopped by septa */}
        <line x1="606" y1="68" x2="642" y2="116" strokeWidth="1.8" strokeDasharray="3 2" className="stroke-rose-600 dark:stroke-rose-400" />
        <line x1="704" y1="72" x2="670" y2="118" strokeWidth="1.8" strokeDasharray="3 2" className="stroke-rose-600 dark:stroke-rose-400" />
        <circle cx="642" cy="116" r="3" className="fill-rose-600 dark:fill-rose-400" />
        <circle cx="670" cy="118" r="3" className="fill-rose-600 dark:fill-rose-400" />
        <text x="588" y="162" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-mono">
          Blocks 70–80% scatter
        </text>
        <text x="588" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Focused lamellae
        </text>
      </g>

      <line
        x1="738"
        y1="118"
        x2="760"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 4 ? 'url(#asg-arrow-active)' : 'url(#asg-arrow-muted)'}
        className={arrowClass(3)}
      />

      {/* Stage 5: Detector & Lead Plate */}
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
          05 · Detector + Pb
        </text>
        {/* Clean high-contrast profile */}
        <path
          d="M 782 88 L 806 88 L 814 128 L 856 128 L 864 88 L 892 88"
          fill="none"
          strokeWidth="2.2"
          className="stroke-sky-700 dark:stroke-sky-400"
        />
        {/* Foggy uncorrected dashed profile */}
        <path
          d="M 782 76 L 806 78 L 816 102 L 854 102 L 864 78 L 892 76"
          fill="none"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          className="stroke-rose-500/80 dark:stroke-rose-400/80"
        />
        {/* Detector slab */}
        <rect x="780" y="140" width="112" height="12" rx="2" className="fill-sky-600/80 dark:fill-sky-500/70" />
        {/* Lead plate behind detector */}
        <rect x="780" y="156" width="112" height="8" rx="1" className="fill-slate-700 dark:fill-slate-400" />
        <text x="780" y="178" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-mono">
          Detector + Lead plate
        </text>
        <text x="776" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          High contrast restored
        </text>
      </g>

      <text x="12" y="236" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
        Primary rays carry anatomy (blue) · Oblique Compton scatter degrades contrast (red) · Focused 1D/2D ASG rejects oblique rays before the detector
      </text>
    </svg>
  );
}
