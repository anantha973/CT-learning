import { useMemo, useState } from 'react';
import { SimFrame } from '../study/SimFrame';

type ObjectPreset = 'ball' | 'centered' | 'two-bones';

interface Ball {
  x: number; // in [-0.7, 0.7]
  y: number;
  r: number;
  color: string;
  label: string;
}

export function FourierSliceSim() {
  const [preset, setPreset] = useState<ObjectPreset>('ball');
  const [ballX, setBallX] = useState(0.45);
  const [ballY, setBallY] = useState(0.30);
  const [thetaDeg, setThetaDeg] = useState(35);
  const [numAngles, setNumAngles] = useState(12);

  const balls: Ball[] = useMemo(() => {
    if (preset === 'centered') {
      return [{ x: 0, y: 0, r: 0.14, color: '#38bdf8', label: 'Center' }];
    }
    if (preset === 'two-bones') {
      return [
        { x: -0.45, y: 0.18, r: 0.12, color: '#38bdf8', label: 'Bone L' },
        { x: 0.42, y: -0.22, r: 0.13, color: '#fbbf24', label: 'Bone R' },
      ];
    }
    return [{ x: ballX, y: ballY, r: 0.12, color: '#fb7185', label: 'Ball' }];
  }, [preset, ballX, ballY]);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const cosT = Math.cos(thetaRad);
  const sinT = Math.sin(thetaRad);

  // Active signed projection distance s = x cos(Θ) + y sin(Θ) for primary ball
  const primaryS = balls[0].x * cosT + balls[0].y * sinT;

  // Polar sampling gap ratio at outer radius vs inner radius
  const outerArcGap = (Math.PI / numAngles) * 1.0; // at normalized R = 1
  const innerArcGap = (Math.PI / numAngles) * 0.2; // at R = 0.2

  return (
    <SimFrame
      title="Sinogram & Fourier-Slice Polar Sampling Explorer"
      sourceTag="[L2B s10–s26]"
      whatToNotice="1) Set the ball at (0, 0): its sinogram collapses to a straight horizontal line s = 0, proving that off-center displacement creates the sine wave! 2) Look at the 2D Fourier Space panel on the right: with M = 6–12 angles, radial samples cluster tightly around the center (low spatial frequencies) while leaving huge empty wedges between spokes near the outer circle (high spatial frequencies)."
      examTakeaway="Exam gold: an object at (x₀, y₀) traces s(Θ) = x₀ cos Θ + y₀ sin Θ in the sinogram [L2B s14, s18], and each 1D projection FT fills one radial spoke at angle Θ through the origin of F(u,v) [L2B s19–s23]. The growing outer radial gap explains why Direct Fourier polar-to-Cartesian interpolation creates severe high-frequency artifacts [L2B s24–s26]."
      onReset={() => {
        setPreset('ball');
        setBallX(0.45);
        setBallY(0.30);
        setThetaDeg(35);
        setNumAngles(12);
      }}
    >
      <div className="space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPreset('ball')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                preset === 'ball'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              Off-Center Ball [L2B s14]
            </button>
            <button
              type="button"
              onClick={() => setPreset('centered')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                preset === 'centered'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              Centered Ball (s ≡ 0)
            </button>
            <button
              type="button"
              onClick={() => setPreset('two-bones')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                preset === 'two-bones'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              Two Circular Bones [L2B s15]
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <label htmlFor="fst-theta">Angle Θ</label>
                <span className="font-mono font-semibold text-amber-600 dark:text-amber-400">
                  {thetaDeg}°
                </span>
              </div>
              <input
                id="fst-theta"
                type="range"
                min={0}
                max={180}
                step={1}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <label htmlFor="fst-views">Polar Spokes M</label>
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                  {numAngles} views
                </span>
              </div>
              <input
                id="fst-views"
                type="range"
                min={4}
                max={36}
                step={2}
                value={numAngles}
                onChange={(e) => setNumAngles(parseInt(e.target.value, 10))}
                className="w-full accent-sky-600"
              />
            </div>

            {preset === 'ball' && (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                    <label htmlFor="fst-bx">Ball x₀</label>
                    <span className="font-mono">{ballX.toFixed(2)}</span>
                  </div>
                  <input
                    id="fst-bx"
                    type="range"
                    min={-0.65}
                    max={0.65}
                    step={0.05}
                    value={ballX}
                    onChange={(e) => setBallX(parseFloat(e.target.value))}
                    className="w-full accent-rose-500"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                    <label htmlFor="fst-by">Ball y₀</label>
                    <span className="font-mono">{ballY.toFixed(2)}</span>
                  </div>
                  <input
                    id="fst-by"
                    type="range"
                    min={-0.65}
                    max={0.65}
                    step={0.05}
                    value={ballY}
                    onChange={(e) => setBallY(parseFloat(e.target.value))}
                    className="w-full accent-rose-500"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Panel 1: Object Space f(x,y) & Hessian Ray */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold">1. Object Space f(x,y)</span>
            <span className="font-mono text-amber-400">s₀ = {primaryS.toFixed(2)}</span>
          </div>
          <svg viewBox="-115 -115 230 230" className="w-full h-auto">
            {/* Field of view circle */}
            <circle cx="0" cy="0" r="88" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
            <line x1="-98" y1="0" x2="98" y2="0" stroke="#475569" strokeWidth="1" />
            <line x1="0" y1="-98" x2="0" y2="98" stroke="#475569" strokeWidth="1" />
            <text x="92" y="-5" fill="#94a3b8" fontSize="9">x</text>
            <text x="5" y="-90" fill="#94a3b8" fontSize="9">y</text>

            {/* Unit vector e = (cos Θ, sin Θ) (SVG y is inverted) */}
            <line
              x1="0"
              y1="0"
              x2={cosT * 88}
              y2={-sinT * 88}
              stroke="#34d399"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text x={cosT * 74 + 6} y={-sinT * 74} fill="#34d399" fontSize="9" fontFamily="monospace">
              s-axis
            </text>

            {/* Parallel ray through primary ball at s = primaryS */}
            {(() => {
              const px = primaryS * cosT * 80;
              const py = -primaryS * sinT * 80;
              // Direction perpendicular to e is (-sinT, cosT) -> in SVG (-sinT, -cosT)
              const dx = -sinT * 95;
              const dy = -cosT * 95;
              return (
                <>
                  <line
                    x1={px - dx}
                    y1={py - dy}
                    x2={px + dx}
                    y2={py + dy}
                    stroke="#fbbf24"
                    strokeWidth="2"
                  />
                  {/* Signed distance s vector */}
                  <line x1="0" y1="0" x2={px} y2={py} stroke="#fbbf24" strokeWidth="2.5" />
                </>
              );
            })()}

            {/* Circular objects */}
            {balls.map((b, idx) => (
              <circle
                key={idx}
                cx={b.x * 80}
                cy={-b.y * 80}
                r={b.r * 80}
                fill={b.color}
                fillOpacity="0.85"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            ))}
          </svg>
          <p className="text-[11px] text-slate-400 font-mono">
            Ray: x cos({thetaDeg}°) + y sin({thetaDeg}°) = {primaryS.toFixed(2)}
          </p>
        </div>

        {/* Panel 2: Sinogram p(Θ, s) */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold">2. Sinogram p(Θ, s)</span>
            <span className="font-mono text-sky-400">Θ ∈ [0°, 180°]</span>
          </div>
          <svg viewBox="0 0 240 210" className="w-full h-auto">
            <rect x="28" y="16" width="196" height="168" fill="#0f172a" stroke="#334155" />
            {/* Center s = 0 dashed line */}
            <line x1="28" y1="100" x2="224" y2="100" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

            {/* Sinusoid ribbon for each ball */}
            {balls.map((b, idx) => {
              const pts: string[] = [];
              for (let deg = 0; deg <= 180; deg += 3) {
                const rad = (deg * Math.PI) / 180;
                const s = b.x * Math.cos(rad) + b.y * Math.sin(rad);
                const xPx = 28 + (deg / 180) * 196;
                const yPx = 100 - s * 78;
                pts.push(`${deg === 0 ? 'M' : 'L'} ${xPx.toFixed(1)} ${yPx.toFixed(1)}`);
              }
              return (
                <path
                  key={idx}
                  d={pts.join(' ')}
                  fill="none"
                  stroke={b.color}
                  strokeWidth={b.r * 55}
                  strokeOpacity="0.82"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Current Θ vertical cursor */}
            <line
              x1={28 + (thetaDeg / 180) * 196}
              y1="16"
              x2={28 + (thetaDeg / 180) * 196}
              y2="184"
              stroke="#fbbf24"
              strokeWidth="1.8"
              strokeDasharray="4 2"
            />
            <circle
              cx={28 + (thetaDeg / 180) * 196}
              cy={100 - primaryS * 78}
              r="4.5"
              fill="#fbbf24"
              stroke="#0f172a"
              strokeWidth="1.5"
            />

            <text x="28" y="198" fill="#94a3b8" fontSize="9" fontFamily="monospace">0°</text>
            <text x="126" y="198" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">90°</text>
            <text x="224" y="198" textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="monospace">180°</text>
            <text x="14" y="26" fill="#94a3b8" fontSize="9" fontFamily="monospace">+s</text>
            <text x="14" y="182" fill="#94a3b8" fontSize="9" fontFamily="monospace">−s</text>
          </svg>
          <p className="text-[11px] text-slate-400">
            One column at fixed Θ is projection p_Θ(s); two bones cross as two overlapping sine waves [L2B s15].
          </p>
        </div>

        {/* Panel 3: 2D Fourier Space F(u,v) Polar Spokes */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold">3. 2D Fourier Space F(u,v)</span>
            <span className="font-mono text-rose-400">
              Outer/Inner gap: {(outerArcGap / innerArcGap).toFixed(0)}×
            </span>
          </div>
          <svg viewBox="-115 -115 230 230" className="w-full h-auto">
            {/* Subtle Cartesian FFT target grid */}
            <g stroke="#1e293b" strokeWidth="0.9">
              {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((g) => (
                <g key={g}>
                  <line x1={g} y1="-90" x2={g} y2="90" />
                  <line x1="-90" y1={g} x2="90" y2={g} />
                </g>
              ))}
            </g>

            {/* Outer & inner frequency circles */}
            <circle cx="0" cy="0" r="86" fill="none" stroke="#334155" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="24" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeDasharray="3 2" />

            {/* M radial spokes from 0 to 180 deg */}
            {Array.from({ length: numAngles }, (_, i) => {
              const deg = (i * 180) / numAngles;
              const rad = (deg * Math.PI) / 180;
              const cx = Math.cos(rad) * 86;
              const cy = -Math.sin(rad) * 86;
              return (
                <g key={i}>
                  <line x1={-cx} y1={-cy} x2={cx} y2={cy} stroke="#38bdf8" strokeWidth="1.1" opacity="0.55" />
                  {[-78, -52, -26, 26, 52, 78].map((r) => (
                    <circle
                      key={r}
                      cx={Math.cos(rad) * r}
                      cy={-Math.sin(rad) * r}
                      r="1.9"
                      fill="#7dd3fc"
                    />
                  ))}
                </g>
              );
            })}

            {/* Highlighted active Θ slice P(Θ, ω) */}
            <line
              x1={-cosT * 88}
              y1={sinT * 88}
              x2={cosT * 88}
              y2={-sinT * 88}
              stroke="#fbbf24"
              strokeWidth="2.6"
            />
            <circle cx="0" cy="0" r="4" fill="#34d399" />
            <text x="90" y="-4" fill="#94a3b8" fontSize="9">u</text>
            <text x="4" y="-92" fill="#94a3b8" fontSize="9">v</text>
          </svg>
          <p className="text-[11px] text-slate-400">
            Green ring = dense low freqs; outer rim = sparse high freqs needing Cartesian interpolation for 2D IFFT [L2B s26].
          </p>
        </div>
      </div>
      </div>
    </SimFrame>
  );
}
