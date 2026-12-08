import type { FlowStep } from '../../types/study';

export const INVERSE_FLOW_STEPS: FlowStep[] = [
  {
    id: 'operator',
    title: '1. Linear Operator A',
    description:
      'In CT mathematics, the scanner acts as a linear operator A[f] = g mapping an unknown attenuation function f(x,y) in L² to measured projection data g, with an adjoint A* defined by ⟨A[f], g⟩ = ⟨f, A*[g]⟩.',
    sourceTag: '[T1 p1]',
  },
  {
    id: 'fourier-conv',
    title: '2. Fourier & Convolution',
    description:
      'The Fourier transform maps spatial signals to frequency spectra (broader in space means narrower in frequency). By the Convolution Theorem, spatial filtering (f * g) equals simple frequency-domain multiplication F[f] · F[g].',
    sourceTag: '[T1 p2]',
  },
  {
    id: 'ill-posed',
    title: '3. Hadamard Ill-Posedness',
    description:
      'Even when the forward operator A is bounded (||A[f]|| ≤ C||f||), inverting a smoothing integral operator can violate existence, uniqueness, or stability — noise in g explodes unless regularization is applied.',
    sourceTag: '[T2 p1–p2]',
  },
  {
    id: 'riemann-midpoint',
    title: '4. Integral Discretization',
    description:
      'Because digital CT detectors sample finitely, continuous integrals ∫ f(x) dx are approximated by Riemann sums and the Midpoint Rule Q_n = Σ f(t_i) Δx, turning integral equations into finite sums.',
    sourceTag: '[T2 p2–p3]',
  },
  {
    id: 'linear-system',
    title: '5. System Au = f & LSQ',
    description:
      'Discretization yields Au = f (row picture = intersecting lines/planes; column picture = linear combination of columns). With measurement noise and huge size, we solve min ||Au − f||₂² iteratively rather than computing A⁻¹.',
    sourceTag: '[T2 p3–p5]',
  },
];

export function InverseProblemsFlowDiagram({ activeStepIndex }: { activeStepIndex: number }) {
  const isOp = activeStepIndex === 0;
  const isFt = activeStepIndex === 1;
  const isIll = activeStepIndex === 2;
  const isMid = activeStepIndex === 3;
  const isSys = activeStepIndex === 4;

  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full h-auto"
      role="img"
      aria-label="Animated 5-step mathematical pipeline from continuous operator and Fourier transform to Hadamard ill-posedness, Midpoint discretization, and linear system Au = f"
    >
      <rect width="760" height="270" rx="10" fill="#0f172a" />

      <g stroke="#1e293b" strokeWidth="1" opacity="0.55">
        {[60, 120, 180, 240].map((y) => (
          <line key={y} x1="16" y1={y} x2="744" y2={y} />
        ))}
      </g>

      <g transform="translate(22, 46)" opacity={isOp ? 1 : 0.6} className="transition-opacity duration-300">
        <rect width="132" height="136" rx="10" fill="#1e293b" stroke={isOp ? '#38bdf8' : '#334155'} strokeWidth={isOp ? 2.5 : 1.5} />
        <text x="66" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">1. Operator A</text>
        <text x="66" y="48" textAnchor="middle" fill="#38bdf8" fontSize="12" fontFamily="monospace">A[f] = g</text>
        <text x="66" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Linear:</text>
        <text x="66" y="86" textAnchor="middle" fill="#94a3b8" fontSize="8.8" fontFamily="monospace">A[αf₁+βf₂]</text>
        <text x="66" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8.8" fontFamily="monospace">= αA[f₁]+βA[f₂]</text>
        <text x="66" y="122" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">⟨Af,g⟩ = ⟨f,A*g⟩</text>
      </g>

      <line x1="156" y1="114" x2="176" y2="114" stroke={isFt ? '#38bdf8' : '#475569'} strokeWidth="2" />
      <polygon points="176,109 185,114 176,119" fill={isFt ? '#38bdf8' : '#475569'} />

      <g transform="translate(186, 46)" opacity={isFt ? 1 : 0.6} className="transition-opacity duration-300">
        <rect width="136" height="136" rx="10" fill="#1e293b" stroke={isFt ? '#a78bfa' : '#334155'} strokeWidth={isFt ? 2.5 : 1.5} />
        <text x="68" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">2. Fourier &amp; Conv</text>
        <path d="M 18 68 Q 42 68 52 44 Q 62 68 86 68" fill="none" stroke="#a78bfa" strokeWidth="2" />
        <path d="M 94 68 L 106 46 L 118 68" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x="68" y="88" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontFamily="monospace">F[f * g] = F[f]·F[g]</text>
        <text x="68" y="106" textAnchor="middle" fill="#94a3b8" fontSize="8.8">f(ax) ↔ (1/|a|)f̃(ν/a)</text>
        <text x="68" y="122" textAnchor="middle" fill="#38bdf8" fontSize="8.5">→ Analytical CT (FBP)</text>
      </g>

      <line x1="324" y1="114" x2="344" y2="114" stroke={isIll ? '#f59e0b' : '#475569'} strokeWidth="2" />
      <polygon points="344,109 353,114 344,119" fill={isIll ? '#f59e0b' : '#475569'} />

      <g transform="translate(354, 46)" opacity={isIll ? 1 : 0.6} className="transition-opacity duration-300">
        <rect width="136" height="136" rx="10" fill="#1e293b" stroke={isIll ? '#f59e0b' : '#334155'} strokeWidth={isIll ? 2.5 : 1.5} />
        <text x="68" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">3. Inverse &amp; Noise</text>
        <text x="68" y="46" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="600">Hadamard Criteria</text>
        <text x="16" y="66" fill="#cbd5e1" fontSize="9">1. Existence</text>
        <text x="16" y="82" fill="#cbd5e1" fontSize="9">2. Uniqueness</text>
        <text x="16" y="98" fill="#f87171" fontSize="9" fontWeight="700">3. Stability (breaks!)</text>
        <text x="68" y="122" textAnchor="middle" fill="#fbbf24" fontSize="8.5">Needs regularization</text>
      </g>

      <line x1="492" y1="114" x2="512" y2="114" stroke={isMid ? '#34d399' : '#475569'} strokeWidth="2" />
      <polygon points="512,109 521,114 512,119" fill={isMid ? '#34d399' : '#475569'} />

      <g transform="translate(522, 46)" opacity={isMid ? 1 : 0.6} className="transition-opacity duration-300">
        <rect width="104" height="136" rx="10" fill="#1e293b" stroke={isMid ? '#34d399' : '#334155'} strokeWidth={isMid ? 2.5 : 1.5} />
        <text x="52" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">4. Midpoint</text>
        <g transform="translate(14, 42)">
          <rect x="0" y="38" width="17" height="12" fill="#34d399" opacity="0.45" stroke="#34d399" />
          <rect x="19" y="30" width="17" height="20" fill="#34d399" opacity="0.55" stroke="#34d399" />
          <rect x="38" y="18" width="17" height="32" fill="#34d399" opacity="0.65" stroke="#34d399" />
          <rect x="57" y="4" width="17" height="46" fill="#34d399" opacity="0.75" stroke="#34d399" />
          <path d="M 0 50 Q 40 44 74 0" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        </g>
        <text x="52" y="110" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="monospace">Σ f(tᵢ)·Δx</text>
        <text x="52" y="124" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Q₄ = 2.625</text>
      </g>

      <line x1="628" y1="114" x2="642" y2="114" stroke={isSys ? '#38bdf8' : '#475569'} strokeWidth="2" />
      <polygon points="642,109 650,114 642,119" fill={isSys ? '#38bdf8' : '#475569'} />

      <g transform="translate(651, 46)" opacity={isSys ? 1 : 0.6} className="transition-opacity duration-300">
        <rect width="92" height="136" rx="10" fill="#1e293b" stroke={isSys ? '#38bdf8' : '#334155'} strokeWidth={isSys ? 2.5 : 1.5} />
        <text x="46" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">5. Au = f</text>
        <text x="46" y="54" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">min||Au−f||₂²</text>
        <text x="46" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">Row &amp; Col</text>
        <text x="46" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">pictures</text>
        <text x="46" y="114" textAnchor="middle" fill="#34d399" fontSize="8.5">→ Iterative</text>
        <text x="46" y="126" textAnchor="middle" fill="#34d399" fontSize="8.5">ART / LSQ</text>
      </g>

      <path d="M 696 190 C 696 238, 88 238, 88 190" fill="none" stroke={isIll || isSys ? '#f59e0b' : '#475569'} strokeWidth="2" strokeDasharray="6 4" />
      <polygon points="83,194 88,184 93,194" fill={isIll || isSys ? '#f59e0b' : '#475569'} />
      <text x="380" y="246" textAnchor="middle" fill="#fbbf24" fontSize="10.5" fontWeight="600">
        Inverse Problem: Recover internal attenuation f(x,y) from noisy external projections g [T2 p1]
      </text>
    </svg>
  );
}
