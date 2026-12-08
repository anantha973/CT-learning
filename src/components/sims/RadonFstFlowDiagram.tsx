import type { FlowStep } from '../../types/study';

export const RADON_FST_FLOW_STEPS: FlowStep[] = [
  {
    id: 'radon-1917',
    title: '1. Radon (1917)',
    description:
      'Johann Radon proved in 1917 that an integrable 2D function f(x,y) is uniquely determined if an infinite number of its definite line integrals l_i = ∫ f(x(l), y(l)) dl are known; a finite set N_p yields an approximation.',
    sourceTag: '[L2B s5–s6]',
  },
  {
    id: 'hessian-normal',
    title: '2. Hessian Normal Form',
    description:
      'To avoid integrating identical lines twice, every 2D ray is indexed once by angle Θ ∈ [0°, 180°] and signed distance s ∈ (−∞, ∞) using unit vector e = (cos Θ, sin Θ), giving x cos Θ + y sin Θ = s.',
    sourceTag: '[L2B s7–s8, s18]',
  },
  {
    id: 'sinogram',
    title: '3. Sinogram p(Θ, s)',
    description:
      'Plotting all parallel-ray extinction profiles p_Θ(s) = ∬ f(x,y) δ(x cos Θ + y sin Θ − s) dx dy across Θ ∈ [0°, 180°] forms the Radon transform or Sinogram, named because each off-center point traces a sinusoid s(Θ).',
    sourceTag: '[L2B s10–s16]',
  },
  {
    id: 'fst',
    title: '4. Fourier-Slice Theorem',
    description:
      'Taking the 1D Fourier transform of projection p_Θ(s) with respect to s collapses the Dirac delta and yields P(Θ, ω) = F(ω cos Θ, ω sin Θ) — an exact radial line through the origin of the 2D Fourier spectrum F(u,v).',
    sourceTag: '[L2B s17–s23]',
  },
  {
    id: 'polar-gap',
    title: '5. Polar Gap & Direct FT Limit',
    description:
      'Direct Fourier Reconstruction fills F(u,v) on polar spokes, leaving high frequencies sparsely sampled. Converting polar samples to a Cartesian grid for 2D IFFT causes strong artifacts — motivating the Linogram method or analytical FBP.',
    sourceTag: '[L2B s24–s26]',
  },
];

export function RadonFstFlowDiagram({ activeStepIndex }: { activeStepIndex: number }) {
  const s0 = activeStepIndex === 0;
  const s1 = activeStepIndex === 1;
  const s2 = activeStepIndex === 2;
  const s3 = activeStepIndex === 3;
  const s4 = activeStepIndex === 4;

  return (
    <svg
      viewBox="0 0 760 265"
      className="w-full h-auto"
      role="img"
      aria-label="Animated 5-step diagram from Radon 1917 line integrals and Hessian normal form to Sinogram, Fourier-Slice Theorem, and Direct Fourier polar sampling gap"
    >
      <rect width="760" height="265" rx="10" fill="#0f172a" />

      <g transform="translate(18, 36)" opacity={s0 ? 1 : 0.56}>
        <rect width="130" height="164" rx="10" fill="#1e293b" stroke={s0 ? '#38bdf8' : '#334155'} strokeWidth={s0 ? 2.5 : 1.5} />
        <text x="65" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">1. Radon (1917)</text>
        <circle cx="65" cy="76" r="32" fill="#0f172a" stroke="#475569" />
        <line x1="28" y1="54" x2="104" y2="96" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="34" y1="104" x2="96" y2="48" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="65" y1="38" x2="65" y2="114" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="65" y="132" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">lᵢ = ∫ f(x,y) dl</text>
        <text x="65" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8.5">∞ rays → exact f</text>
      </g>

      <line x1="150" y1="118" x2="166" y2="118" stroke="#475569" strokeWidth="2" />
      <polygon points="166,113 175,118 166,123" fill="#475569" />

      <g transform="translate(176, 36)" opacity={s1 ? 1 : 0.56}>
        <rect width="134" height="164" rx="10" fill="#1e293b" stroke={s1 ? '#34d399' : '#334155'} strokeWidth={s1 ? 2.5 : 1.5} />
        <text x="67" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">2. Hessian Form</text>
        <g transform="translate(67, 82)">
          <line x1="-42" y1="0" x2="42" y2="0" stroke="#475569" strokeWidth="1" />
          <line x1="0" y1="-34" x2="0" y2="34" stroke="#475569" strokeWidth="1" />
          <line x1="0" y1="0" x2="22" y2="-15" stroke="#34d399" strokeWidth="2.4" />
          <line x1="4" y1="-40" x2="40" y2="12" stroke="#f87171" strokeWidth="2" />
          <text x="16" y="-19" fill="#34d399" fontSize="9" fontFamily="monospace">s</text>
          <text x="14" y="-3" fill="#fbbf24" fontSize="8.5">Θ</text>
        </g>
        <text x="67" y="132" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontFamily="monospace">x cosΘ + y sinΘ = s</text>
        <text x="67" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Θ ∈ [0°, 180°]</text>
      </g>

      <line x1="312" y1="118" x2="328" y2="118" stroke="#475569" strokeWidth="2" />
      <polygon points="328,113 337,118 328,123" fill="#475569" />

      <g transform="translate(338, 36)" opacity={s2 ? 1 : 0.56}>
        <rect width="126" height="164" rx="10" fill="#1e293b" stroke={s2 ? '#fbbf24' : '#334155'} strokeWidth={s2 ? 2.5 : 1.5} />
        <text x="63" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">3. Sinogram</text>
        <rect x="16" y="42" width="94" height="72" rx="4" fill="#0f172a" stroke="#475569" />
        <path d="M 18 76 Q 42 48, 63 78 T 108 80" fill="none" stroke="#fbbf24" strokeWidth="3" />
        <text x="63" y="132" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">p(Θ, s)</text>
        <text x="63" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Ball → sine trace</text>
      </g>

      <line x1="466" y1="118" x2="482" y2="118" stroke="#475569" strokeWidth="2" />
      <polygon points="482,113 491,118 482,123" fill="#475569" />

      <g transform="translate(492, 36)" opacity={s3 ? 1 : 0.56}>
        <rect width="126" height="164" rx="10" fill="#1e293b" stroke={s3 ? '#a78bfa' : '#334155'} strokeWidth={s3 ? 2.5 : 1.5} />
        <text x="63" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">4. 1D FT → Slice</text>
        <g transform="translate(63, 78)">
          <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#475569" />
          <line x1="-30" y1="0" x2="30" y2="0" stroke="#475569" strokeWidth="1" />
          <line x1="0" y1="-30" x2="0" y2="30" stroke="#475569" strokeWidth="1" />
          <line x1="-26" y1="18" x2="26" y2="-18" stroke="#a78bfa" strokeWidth="3" />
        </g>
        <text x="63" y="130" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="monospace">P(Θ,ω) = F(ω cosΘ,</text>
        <text x="63" y="143" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="monospace">ω sinΘ)</text>
      </g>

      <line x1="620" y1="118" x2="634" y2="118" stroke="#475569" strokeWidth="2" />
      <polygon points="634,113 642,118 634,123" fill="#475569" />

      <g transform="translate(643, 36)" opacity={s4 ? 1 : 0.56}>
        <rect width="100" height="164" rx="10" fill="#1e293b" stroke={s4 ? '#fb7185' : '#334155'} strokeWidth={s4 ? 2.5 : 1.5} />
        <text x="50" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">5. Polar Gap</text>
        <g transform="translate(50, 78)">
          <circle cx="0" cy="0" r="31" fill="#0f172a" stroke="#475569" />
          {[0, 30, 60, 90, 120, 150].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={-28 * Math.cos(rad)}
                y1={-28 * Math.sin(rad)}
                x2={28 * Math.cos(rad)}
                y2={28 * Math.sin(rad)}
                stroke="#fb7185"
                strokeWidth="1.2"
              />
            );
          })}
          <circle cx="0" cy="0" r="5" fill="#34d399" />
        </g>
        <text x="50" y="130" textAnchor="middle" fill="#fda4af" fontSize="8.5">Outer high ω sparse</text>
        <text x="50" y="144" textAnchor="middle" fill="#fbbf24" fontSize="8.5">→ Linogram / FBP</text>
      </g>

      <text x="380" y="236" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
        Direct 2D IFFT needs Cartesian grid → simple interpolation creates artifacts → motivates analytical FBP [L2B s24–s27]
      </text>
    </svg>
  );
}
