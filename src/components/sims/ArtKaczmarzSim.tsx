import { useMemo, useState } from 'react';
import { SimFrame } from '../study/SimFrame';

type PhantomMode = '2x2' | '3x3';
type NormMode = 'squared' | 'linear';

interface RayDef {
  label: string;
  weights: number[]; // length N*N
  measured: number;
}

function buildScenario(mode: PhantomMode, useSqrt2Diag: boolean, addNoise: boolean) {
  const n = mode === '2x2' ? 2 : 3;
  // Exact Lecture 2 phantoms [L2A s13, s17]
  const truth =
    mode === '2x2'
      ? [5, 7, 6, 2]
      : [2, 9, 4, 4, 9, 2, 1, 5, 0];

  const diagW = useSqrt2Diag ? Math.SQRT2 : 1;
  const rays: RayDef[] = [];

  // Vertical rays (columns)
  for (let c = 0; c < n; c++) {
    const w = new Array(n * n).fill(0);
    for (let r = 0; r < n; r++) w[r * n + c] = 1;
    rays.push({ label: `Vert col ${c + 1}`, weights: w, measured: 0 });
  }
  // Horizontal rays (rows)
  for (let r = 0; r < n; r++) {
    const w = new Array(n * n).fill(0);
    for (let c = 0; c < n; c++) w[r * n + c] = 1;
    rays.push({ label: `Horiz row ${r + 1}`, weights: w, measured: 0 });
  }
  // Main diagonals (top-left to bottom-right)
  if (mode === '2x2') {
    rays.push({ label: 'Diag ↘', weights: [diagW, 0, 0, diagW], measured: 0 });
    rays.push({ label: 'Diag ↙', weights: [0, diagW, diagW, 0], measured: 0 });
  } else {
    // All 5 ↘ diagonals and 5 ↙ diagonals matching L2A s17
    for (let diff = -(n - 1); diff <= n - 1; diff++) {
      const w = new Array(n * n).fill(0);
      for (let r = 0; r < n; r++) {
        const c = r + diff;
        if (c >= 0 && c < n) w[r * n + c] = diagW;
      }
      rays.push({ label: `Diag ↘ (${diff >= 0 ? '+' : ''}${diff})`, weights: w, measured: 0 });
    }
    for (let sum = 0; sum <= 2 * (n - 1); sum++) {
      const w = new Array(n * n).fill(0);
      for (let r = 0; r < n; r++) {
        const c = sum - r;
        if (c >= 0 && c < n) w[r * n + c] = diagW;
      }
      rays.push({ label: `Diag ↙ (s=${sum})`, weights: w, measured: 0 });
    }
  }

  // Compute exact forward projection + optional deterministic measurement noise
  rays.forEach((ray, idx) => {
    const exact = ray.weights.reduce((acc, w, i) => acc + w * truth[i], 0);
    const noise = addNoise ? Math.sin(idx * 2.7 + 0.5) * 0.45 : 0;
    ray.measured = exact + noise;
  });

  return { n, truth, rays };
}

function calcRmse(est: number[], truth: number[]): number {
  const mse = est.reduce((acc, v, i) => acc + Math.pow(v - truth[i], 2), 0) / truth.length;
  return Math.sqrt(mse);
}

export function ArtKaczmarzSim() {
  const [phantom, setPhantom] = useState<PhantomMode>('3x3');
  const [useSqrt2Diag, setUseSqrt2Diag] = useState(true);
  const [normMode, setNormMode] = useState<NormMode>('squared');
  const [addNoise, setAddNoise] = useState(false);

  const scenario = useMemo(
    () => buildScenario(phantom, useSqrt2Diag, addNoise),
    [phantom, useSqrt2Diag, addNoise]
  );

  const [estimate, setEstimate] = useState<number[]>(() => new Array(9).fill(0));
  const [rayCursor, setRayCursor] = useState(0);
  const [iterations, setIterations] = useState(0);
  const [rmseHistory, setRmseHistory] = useState<number[]>(() => [
    calcRmse(new Array(9).fill(0), [2, 9, 4, 4, 9, 2, 1, 5, 0]),
  ]);

  const resetState = (nextPhantom = phantom, nextSqrt2 = useSqrt2Diag, nextNoise = addNoise) => {
    const sc = buildScenario(nextPhantom, nextSqrt2, nextNoise);
    const zeros = new Array(sc.n * sc.n).fill(0);
    setEstimate(zeros);
    setRayCursor(0);
    setIterations(0);
    setRmseHistory([calcRmse(zeros, sc.truth)]);
  };

  const applyRay = (curr: number[], ray: RayDef, mode: NormMode): number[] => {
    const pred = ray.weights.reduce((acc, w, i) => acc + w * curr[i], 0);
    const delta = ray.measured - pred;
    const denom =
      mode === 'squared'
        ? ray.weights.reduce((acc, w) => acc + w * w, 0)
        : ray.weights.reduce((acc, w) => acc + w, 0);
    if (denom < 1e-9) return curr;
    return curr.map((v, i) => v + (delta / denom) * ray.weights[i]);
  };

  const stepOneRay = () => {
    const ray = scenario.rays[rayCursor];
    const nextEst = applyRay(estimate, ray, normMode);
    const nextCursor = (rayCursor + 1) % scenario.rays.length;
    setEstimate(nextEst);
    setRayCursor(nextCursor);
    if (nextCursor === 0) {
      setIterations((it) => it + 1);
      setRmseHistory((h) => [...h.slice(-29), calcRmse(nextEst, scenario.truth)]);
    }
  };

  const runIterations = (count: number) => {
    let curr = [...estimate];
    const hist = [...rmseHistory];
    for (let k = 0; k < count; k++) {
      for (const ray of scenario.rays) {
        curr = applyRay(curr, ray, normMode);
      }
      hist.push(calcRmse(curr, scenario.truth));
    }
    setEstimate(curr);
    setRayCursor(0);
    setIterations((it) => it + count);
    setRmseHistory(hist.slice(-30));
  };

  const currentRmse = calcRmse(estimate, scenario.truth);
  const activeRay = scenario.rays[rayCursor];

  return (
    <SimFrame
      title="Interactive ART / Kaczmarz Solver (Lecture 2 Phantoms)"
      sourceTag="[L2A s12–s25]"
      whatToNotice={
        normMode === 'linear' && useSqrt2Diag
          ? 'Watch what happens when d_diag = √2 and you switch to the WRONG linear denominator Σ d_kj: each diagonal ray over-corrects by a factor of √2 (since Σ d_ki · δ_ki = δ_k · (Σ d_ki² / Σ d_ki) ≠ δ_k), causing oscillatory or slower convergence compared to the exact squared-norm denominator Σ d_kj²!'
          : 'On the 2×2 grid, 1–2 cycles already snap near the exact truth [[5,7],[6,2]]. On the 3×3 grid, 1 iteration gets close (just like Slide 21), and running 10 iterations drives the RMSE near zero — unless measurement noise is toggled on, in which case RMSE plateaus because Au = ε becomes inconsistent.'
      }
      examTakeaway="This proves Slide 23–24 directly: normalizing by d_k² = Σ d_kj² guarantees exact satisfaction of ray k after every update step, even when diagonal or oblique rays have d_ki ≠ 1. With noisy overdetermined data, ART converges toward a least-squares neighborhood instead of zero residual."
      onReset={() => resetState()}
    >
      <div className="space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setPhantom('2x2');
                resetState('2x2', useSqrt2Diag, addNoise);
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                phantom === '2x2'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              Lecture 2x2 Grid [L2A s13]
            </button>
            <button
              type="button"
              onClick={() => {
                setPhantom('3x3');
                resetState('3x3', useSqrt2Diag, addNoise);
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                phantom === '3x3'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              Lecture 3x3 Grid [L2A s17]
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !useSqrt2Diag;
                setUseSqrt2Diag(next);
                resetState(phantom, next, addNoise);
              }}
              className="min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              Diag length: {useSqrt2Diag ? '√2 ≈ 1.414 (physical)' : '1.0 (simplified)'}
            </button>

            <button
              type="button"
              onClick={() => setNormMode((m) => (m === 'squared' ? 'linear' : 'squared'))}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                normMode === 'squared'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-rose-700 text-white border-rose-700'
              }`}
            >
              Denom: {normMode === 'squared' ? 'Correct Σ d_kj²' : 'Wrong Σ d_kj'}
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !addNoise;
                setAddNoise(next);
                resetState(phantom, useSqrt2Diag, next);
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border ${
                addNoise
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              Noise: {addNoise ? 'ON (±0.45)' : 'OFF'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={stepOneRay}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
            >
              Step 1 Ray ({activeRay.label})
            </button>
            <button
              type="button"
              onClick={() => runIterations(1)}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800"
            >
              Run 1 Full Iteration
            </button>
            <button
              type="button"
              onClick={() => runIterations(10)}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-sky-600 text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40"
            >
              Run +10 Iterations
            </button>
            <span className="ml-auto font-mono text-xs text-slate-600 dark:text-slate-400">
              Iter: <strong>{iterations}</strong> · RMSE: <strong>{currentRmse.toFixed(3)}</strong>
            </span>
          </div>
        </div>
      <div className="grid gap-4 md:grid-cols-3">
        {/* True Phantom */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            True Phantom μ_true
          </div>
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${scenario.n}, minmax(0, 1fr))` }}
          >
            {scenario.truth.map((val, idx) => {
              const active = activeRay.weights[idx] > 0;
              return (
                <div
                  key={idx}
                  className={`aspect-square rounded-md flex flex-col items-center justify-center font-mono text-sm font-bold border transition-colors ${
                    active
                      ? 'border-amber-500 ring-2 ring-amber-400/50 bg-sky-900 text-white'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-800 text-slate-100'
                  }`}
                >
                  <span>{val}</span>
                  {active && (
                    <span className="text-[10px] font-normal text-amber-300">
                      w={activeRay.weights[idx].toFixed(2)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Highlighted cells are crossed by next ray: <span className="font-mono">{activeRay.label}</span>
          </p>
        </div>

        {/* ART Estimate */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            ART Estimate μ⁽ⁱ⁾
          </div>
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${scenario.n}, minmax(0, 1fr))` }}
          >
            {estimate.map((val, idx) => {
              const err = Math.abs(val - scenario.truth[idx]);
              const isClose = err < 0.2;
              return (
                <div
                  key={idx}
                  className={`aspect-square rounded-md flex flex-col items-center justify-center font-mono text-xs sm:text-sm font-bold border ${
                    isClose
                      ? 'border-emerald-500 bg-emerald-950/70 text-emerald-200'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-900 text-sky-200'
                  }`}
                >
                  <span>{val.toFixed(2)}</span>
                  <span className="text-[10px] font-normal text-slate-400">
                    Δ{(val - scenario.truth[idx]).toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Green cells are within ±0.20 of ground truth.
          </p>
        </div>

        {/* Convergence Curve */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold">RMSE vs. Iteration</span>
            <span className="font-mono text-sky-400">{currentRmse.toFixed(3)}</span>
          </div>
          <svg viewBox="0 0 220 130" className="w-full h-auto">
            <line x1="24" y1="112" x2="208" y2="112" stroke="#475569" strokeWidth="1" />
            <line x1="24" y1="12" x2="24" y2="112" stroke="#475569" strokeWidth="1" />
            {rmseHistory.length > 1 && (
              <path
                d={rmseHistory
                  .map((v, i) => {
                    const maxV = Math.max(rmseHistory[0] || 5, 1);
                    const x = 24 + (i / Math.max(rmseHistory.length - 1, 1)) * 182;
                    const y = 112 - Math.min(v / maxV, 1) * 96;
                    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  })
                  .join(' ')}
                fill="none"
                stroke={normMode === 'squared' ? '#34d399' : '#fb7185'}
                strokeWidth="2.5"
              />
            )}
            <text x="116" y="126" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              Iterations ({iterations})
            </text>
          </svg>
          <p className="text-[11px] text-slate-400">
            {normMode === 'squared'
              ? 'Squared-norm Kaczmarz update guarantees each ray projection hits its target hyperplane.'
              : 'Linear Σ d_kj mis-scales oblique rays (d ≠ 1) and degrades convergence.'}
          </p>
        </div>
      </div>
      </div>
    </SimFrame>
  );
}
