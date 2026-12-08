import { useMemo, useState } from 'react';
import { SimFrame } from '../study/SimFrame';

type TabMode = 'fourier' | 'midpoint';

export function FourierMidpointSim() {
  const [tab, setTab] = useState<TabMode>('fourier');

  // Tab 1: Fourier scaling for f(x) = e^{-a|x|} <-> 2a / (a^2 + (2*pi*nu)^2) [T1 p2]
  const [decayA, setDecayA] = useState(1.0);

  // Tab 2: Midpoint rule for integral_0^2 x^2 dx [T2 p3]
  const [nIntervals, setNIntervals] = useState(4);
  const [showColumnPicture, setShowColumnPicture] = useState(false);

  const fourierCurves = useMemo(() => {
    const xMin = -4;
    const xMax = 4;
    const nuMin = -2.5;
    const nuMax = 2.5;
    const w = 310;
    const h = 150;
    const padX = 24;
    const padY = 18;
    const plotW = w - padX * 2;
    const plotH = h - padY * 2;

    // Spatial curve f(x) = exp(-a*|x|), max = 1
    const spatialPts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const x = xMin + t * (xMax - xMin);
      const y = Math.exp(-decayA * Math.abs(x));
      const sx = padX + t * plotW;
      const sy = padY + (1 - y) * plotH;
      spatialPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }

    // Frequency curve f_tilde(nu) = 2a / (a^2 + (2*pi*nu)^2), peak at nu=0 is 2/a
    const peak = 2 / decayA;
    const yScaleMax = Math.max(4.2, peak);
    const freqPts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const nu = nuMin + t * (nuMax - nuMin);
      const val = (2 * decayA) / (decayA * decayA + Math.pow(2 * Math.PI * nu, 2));
      const sx = padX + t * plotW;
      const sy = padY + (1 - Math.min(val / yScaleMax, 1)) * plotH;
      freqPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }

    // Half-width at half-maximum (HWHM)
    const spatialHwhm = Math.LN2 / decayA;
    const freqHwhm = decayA / (2 * Math.PI);

    return {
      spatialPath: spatialPts.join(' '),
      freqPath: freqPts.join(' '),
      peak,
      spatialHwhm,
      freqHwhm,
    };
  }, [decayA]);

  const midpointData = useMemo(() => {
    const a = 0;
    const b = 2;
    const dx = (b - a) / nIntervals;
    const rects: { x0: number; x1: number; mid: number; val: number }[] = [];
    let sum = 0;
    for (let i = 1; i <= nIntervals; i++) {
      const x0 = a + (i - 1) * dx;
      const x1 = a + i * dx;
      const mid = a + (i - 0.5) * dx;
      const val = mid * mid;
      sum += val * dx;
      rects.push({ x0, x1, mid, val });
    }
    const exact = 8 / 3;
    const error = sum - exact;
    const relErrPct = (Math.abs(error) / exact) * 100;
    return { dx, rects, sum, exact, error, relErrPct };
  }, [nIntervals]);

  return (
    <SimFrame
      title="Fourier Scaling & Midpoint Discretization Sandbox"
      sourceTag="[T1 p2 · T2 p3–p4]"
      whatToNotice={
        tab === 'fourier'
          ? 'Drag the decay parameter a higher to narrow f(x) = e^{-a|x|} in space — immediately watch its Fourier spectrum f̃(ν) flatten and widen! When a doubles, spatial HWHM halves while frequency HWHM doubles: narrow features in space require high spatial frequencies.'
          : 'At n = 4 (exact Tutorial 2 exercise), Q₄ = 2.625 vs. exact 8/3 ≈ 2.6667 (only 1.56% error!) because each midpoint rectangle slightly overestimates on the left half and underestimates on the right half. Increasing n drives the error down quadratically (∝ 1/n²).'
      }
      examTakeaway="Two exam-ready takeaways: (1) Spatial compression widens the frequency spectrum (why sharp CT edges need high frequencies and why low-pass filters blur edges [T1 p2]); (2) Discretizing integrals with finite step Δx converts continuous CT physics into Au = f, whose rows are intersecting equations and whose columns combine to form the measurement vector [T2 p3–p4]."
      onReset={() => {
        setDecayA(1.0);
        setNIntervals(4);
        setShowColumnPicture(false);
      }}
    >
      <div className="space-y-5">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('fourier')}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                tab === 'fourier'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              1. Fourier Scaling Pair [T1 p2]
            </button>
            <button
              type="button"
              onClick={() => setTab('midpoint')}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                tab === 'midpoint'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              2. Midpoint Rule &amp; Row/Col Picture [T2 p3–p4]
            </button>
          </div>

          {tab === 'fourier' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                <label htmlFor="decay-a-slider">
                  Spatial decay / scaling parameter a in f(x) = e^(−a|x|)
                </label>
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                  a = {decayA.toFixed(2)}
                </span>
              </div>
              <input
                id="decay-a-slider"
                type="range"
                min={0.5}
                max={4.0}
                step={0.1}
                value={decayA}
                onChange={(e) => setDecayA(parseFloat(e.target.value))}
                className="w-full accent-sky-600"
              />
              <div className="flex flex-wrap gap-2">
                {[0.5, 1.0, 2.0, 4.0].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDecayA(preset)}
                    className="px-2.5 py-1 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    a = {preset}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex-1 min-w-[220px] space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <label htmlFor="midpoint-n-slider">
                    Subintervals n for ∫₀² x² dx (Tutorial 2 uses n = 4)
                  </label>
                  <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                    n = {nIntervals} (Δx = {midpointData.dx.toFixed(3)})
                  </span>
                </div>
                <input
                  id="midpoint-n-slider"
                  type="range"
                  min={2}
                  max={24}
                  step={1}
                  value={nIntervals}
                  onChange={(e) => setNIntervals(parseInt(e.target.value, 10))}
                  className="w-full accent-sky-600"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowColumnPicture((v) => !v)}
                className="min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {showColumnPicture ? 'Showing: Column Picture' : 'Showing: Row Picture'} (Toggle)
              </button>
            </div>
          )}
        </div>
      {tab === 'fourier' ? (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Spatial Domain */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span className="font-semibold">Spatial Domain: f(x) = e^(−a|x|)</span>
                <span className="font-mono text-sky-400">
                  HWHM = {fourierCurves.spatialHwhm.toFixed(2)}
                </span>
              </div>
              <svg viewBox="0 0 310 150" className="w-full h-auto">
                <line x1="24" y1="132" x2="286" y2="132" stroke="#475569" strokeWidth="1" />
                <line x1="155" y1="14" x2="155" y2="136" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                <path d={fourierCurves.spatialPath} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                <text x="155" y="146" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  x = 0 (−4 to +4)
                </text>
              </svg>
            </div>

            {/* Frequency Domain */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span className="font-semibold">Fourier Domain: f̃(ν) = 2a / (a² + (2πν)²)</span>
                <span className="font-mono text-violet-400">
                  HWHM = {fourierCurves.freqHwhm.toFixed(2)}
                </span>
              </div>
              <svg viewBox="0 0 310 150" className="w-full h-auto">
                <line x1="24" y1="132" x2="286" y2="132" stroke="#475569" strokeWidth="1" />
                <line x1="155" y1="14" x2="155" y2="136" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                <path d={fourierCurves.freqPath} fill="none" stroke="#a78bfa" strokeWidth="2.5" />
                <text x="155" y="146" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  ν = 0 (−2.5 to +2.5) · Peak 2/a = {fourierCurves.peak.toFixed(2)}
                </text>
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <div className="text-slate-500 dark:text-slate-400">Spatial Width (HWHM)</div>
              <div className="font-mono font-semibold text-sky-700 dark:text-sky-400 mt-0.5">
                {fourierCurves.spatialHwhm.toFixed(3)}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <div className="text-slate-500 dark:text-slate-400">Spectral Width (HWHM)</div>
              <div className="font-mono font-semibold text-violet-700 dark:text-violet-400 mt-0.5">
                {fourierCurves.freqHwhm.toFixed(3)}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <div className="text-slate-500 dark:text-slate-400">Width Product (Invariant!)</div>
              <div className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {(fourierCurves.spatialHwhm * fourierCurves.freqHwhm).toFixed(4)} (= ln2 / 2π)
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Left: Midpoint Rule plot */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold">Midpoint Rule: ∫₀² x² dx</span>
              <span className="font-mono text-emerald-400">
                Q_{nIntervals} = {midpointData.sum.toFixed(4)}
              </span>
            </div>
            <svg viewBox="0 0 320 185" className="w-full h-auto">
              {/* Axes */}
              <line x1="34" y1="160" x2="296" y2="160" stroke="#64748b" strokeWidth="1.2" />
              <line x1="34" y1="16" x2="34" y2="160" stroke="#64748b" strokeWidth="1.2" />

              {/* Rectangles */}
              {midpointData.rects.map((r, idx) => {
                const xPx = 34 + (r.x0 / 2) * 250;
                const wPx = ((r.x1 - r.x0) / 2) * 250;
                const hPx = (r.val / 4.2) * 136;
                const yPx = 160 - hPx;
                const midPx = 34 + (r.mid / 2) * 250;
                return (
                  <g key={idx}>
                    <rect
                      x={xPx}
                      y={yPx}
                      width={wPx}
                      height={hPx}
                      fill="#10b981"
                      fillOpacity="0.28"
                      stroke="#34d399"
                      strokeWidth="1"
                    />
                    <circle cx={midPx} cy={yPx} r="2.6" fill="#fbbf24" />
                  </g>
                );
              })}

              {/* Exact parabola y = x^2 */}
              <path
                d={Array.from({ length: 61 }, (_, i) => {
                  const x = (i / 60) * 2;
                  const y = x * x;
                  const sx = 34 + (x / 2) * 250;
                  const sy = 160 - (y / 4.2) * 136;
                  return `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
                }).join(' ')}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
              />
              <text x="284" y="175" textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                x = 2
              </text>
              <text x="28" y="26" textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                4
              </text>
            </svg>
            <div className="flex flex-wrap justify-between text-[11px] font-mono text-slate-300">
              <span>Exact: 8/3 = {midpointData.exact.toFixed(4)}</span>
              <span className="text-amber-400">
                Error: {midpointData.error.toFixed(4)} ({midpointData.relErrPct.toFixed(2)}%)
              </span>
            </div>
          </div>

          {/* Right: Strang's 2x2 Row vs Column Picture [T2 p3-p4] */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold">
                {showColumnPicture ? 'Column Picture [T2 p4]' : 'Row Picture [T2 p3]'}
              </span>
              <span className="font-mono text-sky-400">2x−y=1, 2x+y=7</span>
            </div>
            <svg viewBox="0 0 320 185" className="w-full h-auto">
              {/* Coordinate axes centered at (90, 150) */}
              <line x1="20" y1="150" x2="300" y2="150" stroke="#475569" strokeWidth="1" />
              <line x1="90" y1="15" x2="90" y2="175" stroke="#475569" strokeWidth="1" />

              {!showColumnPicture ? (
                <>
                  {/* Line 1: y = 2x - 1 -> at x=0, y=-1; x=4, y=7 */}
                  <line
                    x1={90 + 0 * 28}
                    y1={150 - -1 * 18}
                    x2={90 + 4.2 * 28}
                    y2={150 - (2 * 4.2 - 1) * 18}
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                  />
                  {/* Line 2: y = 7 - 2x -> at x=0, y=7; x=4, y=-1 */}
                  <line
                    x1={90 + 0 * 28}
                    y1={150 - 7 * 18}
                    x2={90 + 4 * 28}
                    y2={150 - -1 * 18}
                    stroke="#a78bfa"
                    strokeWidth="2.2"
                  />
                  {/* Intersection (2, 3) */}
                  <circle cx={90 + 2 * 28} cy={150 - 3 * 18} r="5" fill="#fbbf24" />
                  <text x={90 + 2 * 28 + 10} y={150 - 3 * 18 + 4} fill="#fbbf24" fontSize="10.5" fontWeight="700">
                    (x, y) = (2, 3)
                  </text>
                  <text x="195" y="34" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">
                    Row 1: 2x − y = 1
                  </text>
                  <text x="195" y="50" fill="#a78bfa" fontSize="9.5" fontFamily="monospace">
                    Row 2: 2x + y = 7
                  </text>
                </>
              ) : (
                <>
                  {/* Origin (110, 155), scale 18px per unit */}
                  {/* 2 * [2, 2] = [4, 4] */}
                  <line
                    x1="110"
                    y1="155"
                    x2={110 + 4 * 18}
                    y2={155 - 4 * 18}
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                  />
                  {/* + 3 * [-1, 1] = [-3, 3] -> lands at [1, 7] */}
                  <line
                    x1={110 + 4 * 18}
                    y1={155 - 4 * 18}
                    x2={110 + 1 * 18}
                    y2={155 - 7 * 18}
                    stroke="#a78bfa"
                    strokeWidth="2.5"
                  />
                  {/* Result vector b = [1, 7] */}
                  <line
                    x1="110"
                    y1="155"
                    x2={110 + 1 * 18}
                    y2={155 - 7 * 18}
                    stroke="#fbbf24"
                    strokeWidth="2.8"
                    strokeDasharray="5 3"
                  />
                  <circle cx={110 + 1 * 18} cy={155 - 7 * 18} r="4.5" fill="#fbbf24" />
                  <text x="190" y="50" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">
                    2·[2, 2]ᵀ
                  </text>
                  <text x="190" y="68" fill="#a78bfa" fontSize="9.5" fontFamily="monospace">
                    + 3·[−1, 1]ᵀ
                  </text>
                  <text x="190" y="86" fill="#fbbf24" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                    = [1, 7]ᵀ = b
                  </text>
                </>
              )}
            </svg>
            <p className="text-[11px] text-slate-400">
              {showColumnPicture
                ? 'Column picture: find weights (x,y)=(2,3) combining columns of A to reach measurement vector b.'
                : 'Row picture: each equation is a line; the solution (2,3) is where all rows intersect.'}
            </p>
          </div>
        </div>
      )}
      </div>
    </SimFrame>
  );
}
