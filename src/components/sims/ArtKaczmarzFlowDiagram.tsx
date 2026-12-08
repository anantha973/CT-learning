import type { FlowStep } from '../../types/study';

export const ART_FLOW_STEPS: FlowStep[] = [
  {
    id: 'discretize',
    title: '1. Voxels & Rays',
    description:
      'A CT slice of thickness s is decomposed into discrete cubical voxels (displayed as 2D pixels). Each ray k crosses a subset of voxels with geometric intersection lengths d_ki (or finite conical beam overlap area).',
    sourceTag: '[L2A s4, s25, s27]',
  },
  {
    id: 'matrix-memory',
    title: '2. Sparse A & 512 GB Limit',
    description:
      'Stacking all rays gives ε = Aμ. For a 512×512 slice (262,144 voxels), a dense system matrix has 512⁴ entries × 8 bytes = 512 GB — plus noise and underflow make direct μ = A⁻¹ε impossible, even though A itself is very sparse.',
    sourceTag: '[L2A s11, s26 · N2 p2]',
  },
  {
    id: 'forward-proj',
    title: '3. Forward Estimate',
    description:
      'Starting from an initial guess μ⁽⁰⁾, ART computes the predicted extinction along ray k using the current voxel estimates: P_kⁱ = Σ_j d_kj μ_kjⁱ, and compares it against the measured extinction P_k.',
    sourceTag: '[L2A s16, s24]',
  },
  {
    id: 'kaczmarz-update',
    title: '4. Squared-Norm Update',
    description:
      'To make the updated ray match P_k exactly (δ_k = Σ d_ki δ_ki), the correction must divide by the squared norm d_k² = Σ d_kj²: μ_kⁱ⁺¹ = μ_kⁱ + [(P_k − Σ d_kj μ_kjⁱ) / d_k²] d_k. Dividing by Σ d_kj gives the wrong sum whenever d_ki ≠ 1.',
    sourceTag: '[L2A s23–s24]',
  },
  {
    id: 'iterate-converge',
    title: '5. Iterate & Regularize',
    description:
      'Sweeping across all directions repeats for 10–50 iterations until |Aμ − ε| is minimized. ART handles arbitrary beam geometry (even conical finite-width rays) and error compensation, at ~100× higher compute cost than FBP.',
    sourceTag: '[L2A s21–s22, s27 · N2 p3]',
  },
];

export function ArtKaczmarzFlowDiagram({ activeStepIndex }: { activeStepIndex: number }) {
  const s0 = activeStepIndex === 0;
  const s1 = activeStepIndex === 1;
  const s2 = activeStepIndex === 2;
  const s3 = activeStepIndex === 3;
  const s4 = activeStepIndex === 4;

  return (
    <svg
      viewBox="0 0 760 275"
      className="w-full h-auto"
      role="img"
      aria-label="Animated 5-step Algebraic Reconstruction Technique pipeline showing voxel grid, 512 GB sparse matrix barrier, forward projection, squared-norm Kaczmarz update, and iterative convergence"
    >
      <rect width="760" height="275" rx="10" fill="#0f172a" />

      <g transform="translate(20, 38)" opacity={s0 ? 1 : 0.58}>
        <rect width="130" height="154" rx="10" fill="#1e293b" stroke={s0 ? '#38bdf8' : '#334155'} strokeWidth={s0 ? 2.5 : 1.5} />
        <text x="65" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">1. Voxel Grid</text>
        <g transform="translate(26, 36)">
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 26}
                y={r * 26}
                width="24"
                height="24"
                rx="2"
                fill={r === c ? '#0284c7' : '#0f172a'}
                fillOpacity={r === c ? 0.45 : 1}
                stroke="#475569"
              />
            ))
          )}
          <line x1="-6" y1="-4" x2="82" y2="82" stroke="#fbbf24" strokeWidth="2.5" />
        </g>
        <text x="65" y="132" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">ray k: d_ki ≠ 1</text>
        <text x="65" y="146" textAnchor="middle" fill="#94a3b8" fontSize="8.5">ε = Σ d_ki · μ_i</text>
      </g>

      <line x1="152" y1="115" x2="170" y2="115" stroke="#475569" strokeWidth="2" />
      <polygon points="170,110 179,115 170,120" fill="#475569" />

      <g transform="translate(180, 38)" opacity={s1 ? 1 : 0.58}>
        <rect width="136" height="154" rx="10" fill="#1e293b" stroke={s1 ? '#f87171' : '#334155'} strokeWidth={s1 ? 2.5 : 1.5} />
        <text x="68" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">2. Direct A⁻¹ Fails</text>
        <text x="68" y="48" textAnchor="middle" fill="#f87171" fontSize="12" fontFamily="monospace" fontWeight="700">512⁴ × 8 B</text>
        <text x="68" y="68" textAnchor="middle" fill="#fca5a5" fontSize="13" fontFamily="monospace" fontWeight="700">= 512 GB!</text>
        <text x="68" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="9">512² = 262,144 voxels</text>
        <text x="68" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="9">A is sparse (mostly 0)</text>
        <text x="68" y="128" textAnchor="middle" fill="#fbbf24" fontSize="9">Overdetermined + Noise</text>
        <text x="68" y="144" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">|Aμ − ε| = min</text>
      </g>

      <line x1="318" y1="115" x2="336" y2="115" stroke="#475569" strokeWidth="2" />
      <polygon points="336,110 345,115 336,120" fill="#475569" />

      <g transform="translate(346, 38)" opacity={s2 ? 1 : 0.58}>
        <rect width="126" height="154" rx="10" fill="#1e293b" stroke={s2 ? '#a78bfa' : '#334155'} strokeWidth={s2 ? 2.5 : 1.5} />
        <text x="63" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">3. Ray Residual</text>
        <text x="63" y="52" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontFamily="monospace">P_k (measured)</text>
        <text x="63" y="72" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">− Σ d_kj μ_kjⁱ</text>
        <line x1="20" y1="82" x2="106" y2="82" stroke="#64748b" strokeWidth="1.2" />
        <text x="63" y="102" textAnchor="middle" fill="#fbbf24" fontSize="12" fontFamily="monospace" fontWeight="700">= δ_k</text>
        <text x="63" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">Mismatch along</text>
        <text x="63" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">active ray k</text>
      </g>

      <line x1="474" y1="115" x2="492" y2="115" stroke="#475569" strokeWidth="2" />
      <polygon points="492,110 501,115 492,120" fill="#475569" />

      <g transform="translate(502, 38)" opacity={s3 ? 1 : 0.58}>
        <rect width="134" height="154" rx="10" fill="#1e293b" stroke={s3 ? '#34d399' : '#334155'} strokeWidth={s3 ? 2.5 : 1.5} />
        <text x="67" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">4. Kaczmarz Step</text>
        <text x="67" y="54" textAnchor="middle" fill="#34d399" fontSize="10.5" fontFamily="monospace" fontWeight="700">δ_ki = (δ_k / d_k²)·d_ki</text>
        <rect x="14" y="70" width="106" height="32" rx="6" fill="#064e3b" stroke="#10b981" />
        <text x="67" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace" fontWeight="700">d_k² = Σ d_kj²</text>
        <text x="67" y="96" textAnchor="middle" fill="#a7f3d0" fontSize="8.2">NOT Σ d_kj !</text>
        <text x="67" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">Guarantees:</text>
        <text x="67" y="138" textAnchor="middle" fill="#38bdf8" fontSize="9.2" fontFamily="monospace">Σ d_ki δ_ki = δ_k</text>
      </g>

      <line x1="638" y1="115" x2="654" y2="115" stroke="#475569" strokeWidth="2" />
      <polygon points="654,110 662,115 654,120" fill="#475569" />

      <g transform="translate(663, 38)" opacity={s4 ? 1 : 0.58}>
        <rect width="80" height="154" rx="10" fill="#1e293b" stroke={s4 ? '#38bdf8' : '#334155'} strokeWidth={s4 ? 2.5 : 1.5} />
        <text x="40" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">5. Repeat</text>
        <text x="40" y="54" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="700">10–50</text>
        <text x="40" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9">cycles</text>
        <text x="40" y="100" textAnchor="middle" fill="#34d399" fontSize="8.5">Any beam</text>
        <text x="40" y="114" textAnchor="middle" fill="#34d399" fontSize="8.5">geometry</text>
        <text x="40" y="138" textAnchor="middle" fill="#fbbf24" fontSize="8.5">~100× slower</text>
      </g>

      <path d="M 703 196 C 703 242, 410 242, 410 198" fill="none" stroke={s4 || s3 ? '#34d399' : '#475569'} strokeWidth="2" strokeDasharray="6 4" />
      <polygon points="405,202 410,192 415,202" fill={s4 || s3 ? '#34d399' : '#475569'} />
      <text x="556" y="250" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">
        Next ray k+1 → full sweeps across all angles until convergence [L2A s21–s24]
      </text>
    </svg>
  );
}
