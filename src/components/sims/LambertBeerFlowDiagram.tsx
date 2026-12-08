import type { FlowStep } from '../../types/study';

export const LAMBERT_BEER_FLOW_STEPS: FlowStep[] = [
  {
    id: 'lb-step-1',
    title: 'Differential Attenuation dI',
    description:
      'Across an infinitesimal slab dx, intensity drops proportionally to local intensity and attenuation coefficient: dI = −μ(x) I(x) dx.',
    sourceTag: '[L1 s21 · T3 p1, p3]',
  },
  {
    id: 'lb-step-2',
    title: 'Homogeneous Slab Decay',
    description:
      'Separating variables and integrating across a uniform block of thickness D (constant μ) gives exponential decay I = I₀ exp(−μ D).',
    sourceTag: '[L1 s21 · T3 p2–p3]',
  },
  {
    id: 'lb-step-3',
    title: 'Inhomogeneous Line Integral',
    description:
      'For spatially varying human tissue μ(E, x), the exponent becomes an integral along the ray: I(Eₙ) = I₀(Eₙ) exp(−∫₀ᴰ μ(Eₙ, x) dx).',
    sourceTag: '[L1 s21 · T3 p1–p2]',
  },
  {
    id: 'lb-step-4',
    title: 'Extinction Linearization',
    description:
      'Computing Extinction ε = −ln(I / I₀) strips away the exponential and yields the pure linear sum ∫₀ᴰ μ(x) dx needed for CT reconstruction.',
    sourceTag: '[L1 s22 · N1 p2–p3]',
  },
  {
    id: 'lb-step-5',
    title: 'Energy & Material μ = τ + σ',
    description:
      'Photoelectric absorption (τ, sharp K/L edges) and Compton scattering (σ) govern μ(E); at 60 keV, Blood, Brain, and Water sit within 0.203–0.215 cm⁻¹.',
    sourceTag: '[L1 s23–s26 · N1 p3]',
  },
];

interface LambertBeerFlowDiagramProps {
  activeStepIndex: number;
}

export function LambertBeerFlowDiagram({ activeStepIndex }: LambertBeerFlowDiagramProps) {
  const stageClass = (idx: number) =>
    activeStepIndex === idx
      ? 'stroke-teal-600 dark:stroke-teal-400 fill-teal-50/80 dark:fill-teal-950/50'
      : 'stroke-slate-300 dark:stroke-slate-700 fill-white dark:fill-slate-900';

  const labelClass = (idx: number) =>
    activeStepIndex === idx
      ? 'fill-teal-800 dark:fill-teal-300 font-semibold'
      : 'fill-slate-600 dark:fill-slate-400 font-medium';

  const arrowClass = (fromIdx: number) =>
    activeStepIndex >= fromIdx + 1
      ? 'stroke-teal-600 dark:stroke-teal-400'
      : 'stroke-slate-300 dark:stroke-slate-700';

  return (
    <svg
      viewBox="0 0 920 250"
      role="img"
      aria-label="Five-step derivation and physical meaning of Lambert-Beer attenuation law from differential slab dI to extinction linearization and energy-dependent tissue coefficients"
      className="w-full min-w-[700px] h-auto"
    >
      <defs>
        <marker
          id="lb-arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-teal-600 dark:fill-teal-400" />
        </marker>
        <marker
          id="lb-arrow-muted"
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

      {/* Stage 1: Differential Slab dx */}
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
          01 · Thin Slab dx
        </text>
        {/* Slab */}
        <rect
          x="78"
          y="74"
          width="26"
          height="84"
          rx="2"
          className="fill-teal-500/25 stroke-teal-600 dark:stroke-teal-400"
          strokeWidth="1.5"
        />
        {/* Incoming & outgoing rays */}
        <line x1="26" y1="116" x2="76" y2="116" strokeWidth="3" className="stroke-sky-600 dark:stroke-sky-400" />
        <line x1="106" y1="116" x2="156" y2="116" strokeWidth="2" className="stroke-sky-600/80 dark:stroke-sky-400/80" />
        <text x="26" y="106" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">
          I(x)
        </text>
        <text x="114" y="106" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">
          I + dI
        </text>
        <text x="83" y="170" className="fill-teal-700 dark:fill-teal-300 text-[10px] font-mono">
          dx
        </text>
        <text x="20" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          dI = −μ(x) I(x) dx
        </text>
      </g>

      <line
        x1="174"
        y1="118"
        x2="196"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 1 ? 'url(#lb-arrow-active)' : 'url(#lb-arrow-muted)'}
        className={arrowClass(0)}
      />

      {/* Stage 2: Homogeneous Exponential */}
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
          02 · Uniform Block
        </text>
        <line x1="218" y1="160" x2="342" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <line x1="218" y1="74" x2="218" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        {/* Exponential curve */}
        <path
          d="M 218 82 Q 252 126 340 152"
          fill="none"
          strokeWidth="2.4"
          className="stroke-teal-600 dark:stroke-teal-400"
        />
        <text x="224" y="84" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-mono">
          I₀
        </text>
        <text x="322" y="144" className="fill-teal-700 dark:fill-teal-300 text-[9px] font-mono">
          I(D)
        </text>
        <text x="210" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          I = I₀ exp(−μ D)
        </text>
      </g>

      <line
        x1="362"
        y1="118"
        x2="384"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 2 ? 'url(#lb-arrow-active)' : 'url(#lb-arrow-muted)'}
        className={arrowClass(1)}
      />

      {/* Stage 3: Inhomogeneous Multi-Tissue Ray */}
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
          03 · Varying μ(x)
        </text>
        {/* 3 tissue cells along ray (like Tutorial 3) */}
        <rect x="408" y="92" width="38" height="46" className="fill-slate-200 dark:fill-slate-800 stroke-slate-500" />
        <rect x="446" y="92" width="38" height="46" className="fill-teal-600/40 dark:fill-teal-500/35 stroke-slate-500" />
        <rect x="484" y="92" width="38" height="46" className="fill-slate-400/50 dark:fill-slate-700 stroke-slate-500" />
        <text x="418" y="120" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono">
          μ₁
        </text>
        <text x="456" y="120" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono">
          μ₂
        </text>
        <text x="494" y="120" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono">
          μ₃
        </text>
        <line x1="394" y1="115" x2="538" y2="115" strokeWidth="1.8" strokeDasharray="4 2" className="stroke-sky-600 dark:stroke-sky-400" />
        <text x="396" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          I = I₀ e^(−∫ μ(x) dx)
        </text>
      </g>

      <line
        x1="550"
        y1="118"
        x2="572"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 3 ? 'url(#lb-arrow-active)' : 'url(#lb-arrow-muted)'}
        className={arrowClass(2)}
      />

      {/* Stage 4: Negative Log Linearization */}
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
          04 · Extinction ε
        </text>
        <line x1="594" y1="160" x2="718" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <line x1="594" y1="74" x2="594" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        {/* Piecewise linear cumulative extinction */}
        <polyline
          points="594,160 632,146 676,104 716,84"
          fill="none"
          strokeWidth="2.4"
          className="stroke-teal-600 dark:stroke-teal-400"
        />
        <text x="602" y="88" className="fill-teal-700 dark:fill-teal-300 text-[9px] font-mono">
          Linear sum!
        </text>
        <text x="586" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          ε = −ln(I/I₀) = Σ μᵢwᵢ
        </text>
      </g>

      <line
        x1="738"
        y1="118"
        x2="760"
        y2="118"
        strokeWidth="1.6"
        markerEnd={activeStepIndex >= 4 ? 'url(#lb-arrow-active)' : 'url(#lb-arrow-muted)'}
        className={arrowClass(3)}
      />

      {/* Stage 5: Energy Curves μ = τ + σ */}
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
          05 · μ(E) = τ + σ
        </text>
        <line x1="780" y1="160" x2="894" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        <line x1="780" y1="74" x2="780" y2="160" className="stroke-slate-400 dark:stroke-slate-600" />
        {/* Steep photoelectric curve */}
        <path d="M 784 78 Q 802 128 836 156" fill="none" strokeWidth="1.8" className="stroke-amber-600 dark:stroke-amber-400" />
        {/* Gentle Compton curve */}
        <path d="M 784 114 Q 838 118 892 138" fill="none" strokeWidth="1.8" className="stroke-sky-600 dark:stroke-sky-400" />
        {/* Diagnostic window band */}
        <rect x="794" y="76" width="38" height="83" className="fill-rose-500/10 stroke-rose-400/60" strokeDasharray="2 2" />
        <text x="836" y="106" className="fill-sky-700 dark:fill-sky-400 text-[9px] font-mono">
          Compton σ
        </text>
        <text x="786" y="174" className="fill-amber-700 dark:fill-amber-400 text-[9px] font-mono">
          Photo τ (K-edge)
        </text>
        <text x="772" y="196" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          20–150 keV window
        </text>
      </g>

      <text x="12" y="236" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
        Differential law dI = −μ I dx integrates to exponential Lambert-Beer decay; −ln(I/I₀) recovers the linear line integral required by CT
      </text>
    </svg>
  );
}
