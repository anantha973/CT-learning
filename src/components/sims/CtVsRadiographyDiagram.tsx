import type { FlowStep } from '../../types/study';

export const CT_INTRO_FLOW_STEPS: FlowStep[] = [
  {
    id: 'intro-step-1',
    title: 'Non-Invasive Inspection',
    description:
      'Medical imaging answers our curiosity about internal anatomy without opening or hurting the patient—avoiding destructive inspection.',
    sourceTag: '[L1 s6 · N1 p1]',
  },
  {
    id: 'intro-step-2',
    title: '2D Radiography (Superposition)',
    description:
      'A single-angle X-ray projects a 3D body onto a 2D detector. Every ray sums all attenuation along its path, so dense bone hides soft lesions behind it.',
    sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
  },
  {
    id: 'intro-step-3',
    title: 'Multi-Angle CT Rotation',
    description:
      'A rotating X-ray tube and opposite detector inside the CT gantry scan the patient from many directions to eliminate depth ambiguity.',
    sourceTag: '[L1 s7 · N1 p1 · T3 p1]',
  },
  {
    id: 'intro-step-4',
    title: 'Axial Slice Reconstruction',
    description:
      'Computer reconstruction computes local attenuation per pixel in a superposition-free slice, evolving from 80 × 80 (1974) to 512 × 512 Spiral-CT (2000).',
    sourceTag: '[L1 s8–s9 · N1 p1 · T3 p1]',
  },
  {
    id: 'intro-step-5',
    title: '3D Volumetric Applications',
    description:
      'Stacking contiguous slices enables 3D Volume Rendering, contrast-enhanced cerebral Angiography (aneurysms), and Virtual Colonoscopy.',
    sourceTag: '[L1 s10–s14 · N1 p1]',
  },
];

interface CtVsRadiographyDiagramProps {
  activeStepIndex: number;
}

export function CtVsRadiographyDiagram({ activeStepIndex }: CtVsRadiographyDiagramProps) {
  const stageClass = (idx: number) =>
    activeStepIndex === idx
      ? 'stroke-sky-600 dark:stroke-sky-400 fill-sky-50/80 dark:fill-sky-950/60'
      : 'stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-slate-900';

  const labelClass = (idx: number) =>
    activeStepIndex === idx
      ? 'fill-sky-800 dark:fill-sky-300 font-semibold'
      : 'fill-slate-600 dark:fill-slate-400 font-medium';

  const arrowClass = (fromIdx: number) =>
    activeStepIndex >= fromIdx + 1
      ? 'stroke-sky-600 dark:stroke-sky-400'
      : 'stroke-slate-300 dark:stroke-slate-700';

  return (
    <svg
      viewBox="0 0 920 250"
      role="img"
      aria-label="Five-step progression from non-invasive imaging goal and 2D radiography superposition to rotating CT acquisition, cross-sectional slices, and 3D clinical visualization"
      className="w-full min-w-[700px] h-auto"
    >
      <defs>
        <marker
          id="intro-arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-600 dark:fill-sky-400" />
        </marker>
        <marker
          id="intro-arrow-muted"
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

      {/* Stage 1: Non-Invasive Clinical Goal */}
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
        <text x="22" y="46" className={`text-[11px] font-mono ${labelClass(0)}`}>
          01 · Clinical Goal
        </text>
        {/* Patient torso cross-section silhouette */}
        <ellipse
          cx="91"
          cy="118"
          rx="48"
          ry="34"
          className="fill-slate-200/80 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1.4"
        />
        {/* Internal target structures: bone + soft target */}
        <circle
          cx="76"
          cy="118"
          r="11"
          className="fill-slate-700 dark:fill-slate-200"
        />
        <circle
          cx="109"
          cy="118"
          r="8"
          className={
            activeStepIndex === 0
              ? 'fill-amber-500 dark:fill-amber-400'
              : 'fill-amber-500/70 dark:fill-amber-400/70'
          }
        />
        <text x="64" y="140" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">
          Bone
        </text>
        <text x="96" y="140" className="fill-amber-700 dark:fill-amber-400 text-[9px] font-mono">
          Target
        </text>
        <text x="20" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Look inside safely
        </text>
      </g>

      <line
        x1="174"
        y1="118"
        x2="196"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 1 ? 'url(#intro-arrow-active)' : 'url(#intro-arrow-muted)'}
        className={arrowClass(0)}
      />

      {/* Stage 2: 2D Radiography Superposition */}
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
        <text x="210" y="46" className={`text-[11px] font-mono ${labelClass(1)}`}>
          02 · 2D Projection
        </text>
        {/* Source point */}
        <circle cx="218" cy="118" r="4" className="fill-sky-600 dark:fill-sky-400" />
        {/* Rays passing through bone AND target in line */}
        {[-22, 0, 22].map((dy) => (
          <line
            key={dy}
            x1="222"
            y1="118"
            x2="338"
            y2={118 + dy}
            strokeWidth={dy === 0 ? 1.8 : 1}
            strokeDasharray="3 2"
            className={
              dy === 0 && activeStepIndex === 1
                ? 'stroke-rose-600 dark:stroke-rose-400'
                : 'stroke-slate-400 dark:stroke-slate-600'
            }
          />
        ))}
        {/* Object with bone in front of target */}
        <ellipse
          cx="278"
          cy="118"
          rx="34"
          ry="28"
          className="fill-slate-200/70 dark:fill-slate-800/80 stroke-slate-400 dark:stroke-slate-600"
        />
        <circle cx="268" cy="118" r="9" className="fill-slate-700 dark:fill-slate-200" />
        <circle cx="292" cy="118" r="6" className="fill-amber-500 dark:fill-amber-400" />
        {/* Flat detector shadow */}
        <line
          x1="340"
          y1="82"
          x2="340"
          y2="154"
          strokeWidth="4"
          className="stroke-slate-700 dark:stroke-slate-300"
        />
        {/* Single merged shadow spot */}
        <line
          x1="340"
          y1="110"
          x2="340"
          y2="126"
          strokeWidth="5"
          className="stroke-rose-500 dark:stroke-rose-400"
        />
        <text x="208" y="176" className="fill-rose-700 dark:fill-rose-400 text-[9px] font-mono">
          Depth lost (overlap)
        </text>
        <text x="208" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          1 angle → shadow sum
        </text>
      </g>

      <line
        x1="362"
        y1="118"
        x2="384"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 2 ? 'url(#intro-arrow-active)' : 'url(#intro-arrow-muted)'}
        className={arrowClass(1)}
      />

      {/* Stage 3: Rotating CT Gantry */}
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
        <text x="398" y="46" className={`text-[11px] font-mono ${labelClass(2)}`}>
          03 · Rotating Gantry
        </text>
        {/* Outer gantry ring */}
        <circle
          cx="467"
          cy="118"
          r="48"
          fill="none"
          strokeWidth="3"
          strokeDasharray={activeStepIndex === 2 ? '8 4' : 'none'}
          className={
            activeStepIndex === 2
              ? 'stroke-sky-600 dark:stroke-sky-400'
              : 'stroke-slate-400 dark:stroke-slate-600'
          }
        />
        {/* Fan beam from top-left source to bottom-right detector arc */}
        <polygon
          points="434,84 504,132 484,154"
          className={
            activeStepIndex === 2
              ? 'fill-sky-500/20 stroke-sky-600 dark:stroke-sky-400'
              : 'fill-slate-400/15 stroke-slate-400 dark:stroke-slate-600'
          }
          strokeWidth="1"
        />
        {/* Tube & detector markers */}
        <rect x="428" y="78" width="12" height="10" rx="2" className="fill-sky-700 dark:fill-sky-400" />
        <path
          d="M 480 156 A 48 48 0 0 0 508 130"
          fill="none"
          strokeWidth="4"
          className="stroke-slate-800 dark:stroke-slate-200"
        />
        {/* Patient inside bore */}
        <ellipse
          cx="467"
          cy="118"
          rx="22"
          ry="16"
          className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
        />
        <circle cx="460" cy="118" r="5" className="fill-slate-700 dark:fill-slate-200" />
        <circle cx="475" cy="118" r="4" className="fill-amber-500 dark:fill-amber-400" />
        <text x="398" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          360° fan-beam views
        </text>
      </g>

      <line
        x1="550"
        y1="118"
        x2="572"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 3 ? 'url(#intro-arrow-active)' : 'url(#intro-arrow-muted)'}
        className={arrowClass(2)}
      />

      {/* Stage 4: Superposition-Free Axial Slice */}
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
        <text x="586" y="46" className={`text-[11px] font-mono ${labelClass(3)}`}>
          04 · Axial CT Slice
        </text>
        <rect
          x="602"
          y="64"
          width="106"
          height="106"
          rx="5"
          className="fill-slate-900 dark:fill-slate-950 stroke-slate-400 dark:stroke-slate-700"
        />
        {/* Reconstructed axial cross-section */}
        <ellipse
          cx="655"
          cy="117"
          rx="40"
          ry="31"
          className="fill-slate-600/80 stroke-slate-300"
          strokeWidth="2"
        />
        {/* Distinct separated bone + soft lesion */}
        <circle cx="638" cy="117" r="9" className="fill-slate-100" />
        <circle
          cx="672"
          cy="117"
          r="7"
          className={
            activeStepIndex === 3
              ? 'fill-amber-400 stroke-white'
              : 'fill-amber-400/80'
          }
          strokeWidth={activeStepIndex === 3 ? 1.5 : 0}
        />
        <text x="586" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          80² (1974) → 512² (2000)
        </text>
      </g>

      <line
        x1="738"
        y1="118"
        x2="760"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 4 ? 'url(#intro-arrow-active)' : 'url(#intro-arrow-muted)'}
        className={arrowClass(3)}
      />

      {/* Stage 5: 3D Volumetric Post-Processing */}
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
        <text x="774" y="46" className={`text-[11px] font-mono ${labelClass(4)}`}>
          05 · 3D Clinical CT
        </text>
        {/* Stacked slices cube / 3D volume */}
        {[0, 1, 2, 3].map((k) => (
          <polygon
            key={k}
            points={`${792 + k * 4},${148 - k * 14} ${864 + k * 4},${148 - k * 14} ${882 + k * 4},${134 - k * 14} ${810 + k * 4},${134 - k * 14}`}
            strokeWidth="1.2"
            className={
              activeStepIndex === 4
                ? 'fill-sky-500/20 stroke-sky-600 dark:stroke-sky-400'
                : 'fill-slate-200/60 dark:fill-slate-800/70 stroke-slate-400 dark:stroke-slate-600'
            }
          />
        ))}
        {/* Vessel aneurysm highlight curve */}
        <path
          d="M 812 138 Q 838 118 846 102 Q 852 92 864 96"
          fill="none"
          strokeWidth="2.4"
          className="stroke-rose-600 dark:stroke-rose-400"
        />
        <circle cx="848" cy="100" r="5" className="fill-rose-500 dark:fill-rose-400" />
        <text x="774" y="176" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">
          Volume · Angio · Colon
        </text>
        <text x="774" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          3D post-processing
        </text>
      </g>

      <text x="12" y="236" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
        Single-angle projection merges depth into one shadow · Multi-angle CT resolves local μ(x, y) per voxel and stacks slices into 3D volumes
      </text>
    </svg>
  );
}
