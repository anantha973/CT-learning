import type { FlowStep } from '../../types/study';

export const FBP_FLOW_STEPS: FlowStep[] = [
  {
    id: 'fbp-step-1',
    title: 'Object & Hessian Ray Geometry',
    description:
      'Parallel X-rays cross the 2D attenuation map μ(x, y) at angle Θ ∈ [0°, 180°]. Each ray is uniquely indexed in Hessian normal form r·e = x cos Θ + y sin Θ = s.',
    sourceTag: '[L2B s7–s9]',
  },
  {
    id: 'fbp-step-2',
    title: 'Line Integral (Radon)',
    description:
      'From Lambert-Beer law Ie = I₀ exp(-∫ μ(x) dx), each ray yields one extinction line integral p(Θ, s) = ∫ f(x, y) δ(x cos Θ + y sin Θ - s) dx dy.',
    sourceTag: '[L2B s3, s8, s18]',
  },
  {
    id: 'fbp-step-3',
    title: 'Sinogram Stacking',
    description:
      'Plotting all line integrals p_Θ(s) for Θ ∈ [0°, 180°] forms the 2D sinogram. A single off-center ball traces a sinusoidal curve s(Θ) = x₀ cos Θ + y₀ sin Θ.',
    sourceTag: '[L2B s10–s16]',
  },
  {
    id: 'fbp-step-4',
    title: '1D |w| Ramp Filtering',
    description:
      'Polar coordinate substitution in the 2D inverse Fourier transform yields the Jacobian factor |w|. Multiplying P_Θ(w) by |w| (or convolving p_Θ(s) with h(s)) introduces negative side-lobes; Ram-Lak and Shepp-Logan cut off |w| at w_max = 1/(2ΔS).',
    sourceTag: '[L2B s30–s33, s46–s50]',
  },
  {
    id: 'fbp-step-5',
    title: 'Filtered Backprojection',
    description:
      'Smearing the filtered projections p̃_Θ(s) across all angles Θ ∈ [0, π] cancels the 1/r point image function (PBF) blur via negative lobes and reconstructs f(x, y).',
    sourceTag: '[L2B s34–s44]',
  },
];

interface RadonFbpFlowDiagramProps {
  activeStepIndex: number;
}

export function RadonFbpFlowDiagram({ activeStepIndex }: RadonFbpFlowDiagramProps) {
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
      aria-label="Five-step Computed Tomography reconstruction diagram from X-ray projection geometry to sinogram, ramp filtering, and filtered backprojection"
      className="w-full min-w-[700px] h-auto"
    >
      <defs>
        <marker
          id="fbp-arrow-active"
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
          id="fbp-arrow-muted"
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

      {/* Stage 1: Object & Parallel Rays */}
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
          01 · Object μ(x,y)
        </text>
        {/* Object circle + eccentric insert */}
        <circle
          cx="91"
          cy="118"
          r="42"
          className="fill-slate-200/80 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1.2"
        />
        <circle
          cx="109"
          cy="104"
          r="11"
          className="fill-slate-700 dark:fill-slate-200"
        />
        {/* Parallel X-rays at angle theta */}
        {[-28, -14, 0, 14, 28].map((offset) => (
          <line
            key={offset}
            x1="34"
            y1={118 + offset}
            x2="148"
            y2={118 + offset}
            strokeWidth={activeStepIndex === 0 ? 1.5 : 1}
            strokeDasharray={activeStepIndex === 0 ? '4 2' : '2 3'}
            className={
              activeStepIndex === 0
                ? 'stroke-sky-600 dark:stroke-sky-400'
                : 'stroke-slate-400 dark:stroke-slate-600'
            }
          />
        ))}
        {/* Detector bar */}
        <line
          x1="150"
          y1="74"
          x2="150"
          y2="162"
          strokeWidth="3"
          className="stroke-slate-700 dark:stroke-slate-300"
        />
        <text x="24" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Rays at angle θ, axis s
        </text>
      </g>

      {/* Arrow 1 -> 2 */}
      <line
        x1="174"
        y1="118"
        x2="196"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 1 ? 'url(#fbp-arrow-active)' : 'url(#fbp-arrow-muted)'}
        className={arrowClass(0)}
      />

      {/* Stage 2: 1D Projection Profile */}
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
          02 · Projection p(s,θ)
        </text>
        {/* Axes */}
        <line
          x1="216"
          y1="164"
          x2="344"
          y2="164"
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1"
        />
        <line
          x1="216"
          y1="78"
          x2="216"
          y2="164"
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1"
        />
        {/* Profile curve with shoulder + peak from dense insert */}
        <path
          d="M 222 164 Q 246 164 252 132 Q 268 122 284 124 Q 294 86 304 124 Q 318 128 326 164 L 340 164"
          fill="none"
          strokeWidth="2.4"
          className={
            activeStepIndex === 1
              ? 'stroke-sky-700 dark:stroke-sky-400'
              : 'stroke-slate-600 dark:stroke-slate-300'
          }
        />
        <text x="214" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          p(s,θ) = -ln(I / I₀)
        </text>
      </g>

      {/* Arrow 2 -> 3 */}
      <line
        x1="362"
        y1="118"
        x2="384"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 2 ? 'url(#fbp-arrow-active)' : 'url(#fbp-arrow-muted)'}
        className={arrowClass(1)}
      />

      {/* Stage 3: Sinogram */}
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
          03 · Sinogram (s, θ)
        </text>
        <rect
          x="408"
          y="66"
          width="118"
          height="104"
          rx="4"
          className="fill-slate-900 dark:fill-slate-950 stroke-slate-400 dark:stroke-slate-700"
        />
        {/* Subtle body band */}
        <rect
          x="432"
          y="67"
          width="70"
          height="102"
          className="fill-slate-700/70"
        />
        {/* Sinusoidal trace of eccentric pin */}
        <path
          d="M 484 68 C 504 94, 504 118, 467 136 C 436 150, 440 162, 450 168"
          fill="none"
          strokeWidth="3.5"
          className={
            activeStepIndex === 2
              ? 'stroke-sky-400'
              : 'stroke-slate-200'
          }
        />
        {/* Active row marker */}
        <line
          x1="408"
          y1="106"
          x2="526"
          y2="106"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          className="stroke-amber-400"
        />
        <text x="404" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          s(θ) = x₀cosθ + y₀sinθ
        </text>
      </g>

      {/* Arrow 3 -> 4 */}
      <line
        x1="550"
        y1="118"
        x2="572"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 3 ? 'url(#fbp-arrow-active)' : 'url(#fbp-arrow-muted)'}
        className={arrowClass(2)}
      />

      {/* Stage 4: Frequency Ramp Filter */}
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
          04 · Ramp Filter |k|
        </text>
        {/* Axes */}
        <line
          x1="594"
          y1="160"
          x2="718"
          y2="160"
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1"
        />
        <line
          x1="656"
          y1="74"
          x2="656"
          y2="164"
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1"
        />
        {/* Pure Ram-Lak V-shape */}
        <polyline
          points="604,84 656,160 708,84"
          fill="none"
          strokeWidth="2.2"
          className={
            activeStepIndex === 3
              ? 'stroke-sky-700 dark:stroke-sky-400'
              : 'stroke-slate-600 dark:stroke-slate-300'
          }
        />
        {/* Apodized / Hamming roll-off dashed curve */}
        <path
          d="M 604 148 Q 628 112 656 160 Q 684 112 708 148"
          fill="none"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          className="stroke-teal-600 dark:stroke-teal-400"
        />
        <text x="590" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Solid: |k| · Dash: windowed
        </text>
      </g>

      {/* Arrow 4 -> 5 */}
      <line
        x1="738"
        y1="118"
        x2="760"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 4 ? 'url(#fbp-arrow-active)' : 'url(#fbp-arrow-muted)'}
        className={arrowClass(3)}
      />

      {/* Stage 5: Backprojection */}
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
          05 · Backproject μ̂
        </text>
        <rect
          x="786"
          y="66"
          width="100"
          height="100"
          rx="4"
          className="fill-slate-900 dark:fill-slate-950 stroke-slate-400 dark:stroke-slate-700"
        />
        {/* Subtle backprojection rays converging on pin */}
        {[0, 36, 72, 108, 144].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 846;
          const cy = 108;
          const r = 38;
          return (
            <line
              key={deg}
              x1={cx - r * Math.cos(rad)}
              y1={cy - r * Math.sin(rad)}
              x2={cx + r * Math.cos(rad)}
              y2={cy + r * Math.sin(rad)}
              strokeWidth="1"
              className={
                activeStepIndex === 4
                  ? 'stroke-sky-400/50'
                  : 'stroke-slate-600/40'
              }
            />
          );
        })}
        <circle
          cx="836"
          cy="116"
          r="30"
          className="fill-slate-600/45 stroke-slate-400/60"
        />
        <circle
          cx="846"
          cy="108"
          r="8"
          className={activeStepIndex === 4 ? 'fill-sky-300' : 'fill-slate-200'}
        />
        <text x="774" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          Sharp slice μ̂(x,y)
        </text>
      </g>

      {/* Bottom coordinate / caption axis */}
      <text
        x="12"
        y="236"
        className="fill-slate-500 dark:fill-slate-400 text-[11px]"
      >
        Spatial domain (x, y) → Radon / Sinogram space (s, θ) → 1D Frequency filter (k) → Reconstructed image μ̂(x, y)
      </text>
    </svg>
  );
}
