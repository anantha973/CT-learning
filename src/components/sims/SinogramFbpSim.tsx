import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SimFrame } from '../study/SimFrame';

type PhantomId = 'pin' | 'dual' | 'head';
type FilterMode = 'unfiltered' | 'ram-lak' | 'shepp-logan' | 'hamming';

const GRID_SIZE = 64;
const DETECTOR_BINS = 64;
const VIEW_OPTIONS = [4, 8, 16, 36, 72] as const;

function buildPhantom(preset: PhantomId): Float32Array {
  const n = GRID_SIZE;
  const img = new Float32Array(n * n);

  for (let iy = 0; iy < n; iy++) {
    const y = (iy / (n - 1)) * 2 - 1;
    for (let ix = 0; ix < n; ix++) {
      const x = (ix / (n - 1)) * 2 - 1;
      let val = 0;

      if (preset === 'pin') {
        if (x * x + y * y <= 0.82 * 0.82) val = 0.12;
        const dx = x - 0.42;
        const dy = y + 0.18;
        if (dx * dx + dy * dy <= 0.11 * 0.11) val = 1.0;
      } else if (preset === 'dual') {
        if ((x * x) / (0.82 * 0.82) + (y * y) / (0.68 * 0.68) <= 1) {
          val = 0.34;
        }
        // Dense bone insert
        const bx = x + 0.32;
        const by = y - 0.18;
        if (bx * bx + by * by <= 0.15 * 0.15) val = 1.0;
        // Air cavity
        const ax = x - 0.28;
        const ay = y + 0.16;
        if (ax * ax + ay * ay <= 0.17 * 0.17) val = 0.0;
      } else {
        // Simplified head phantom: skull ring, brain parenchyma, hyperdense & hypodense lesions
        const outer = (x * x) / (0.76 * 0.76) + (y * y) / (0.88 * 0.88);
        const inner = (x * x) / (0.66 * 0.66) + (y * y) / (0.78 * 0.78);
        if (outer <= 1 && inner > 1) {
          val = 0.95;
        } else if (inner <= 1) {
          val = 0.38;
          // Left ventricle-like hypodense ellipse
          if (((x + 0.14) * (x + 0.14)) / 0.012 + ((y + 0.05) * (y + 0.05)) / 0.05 <= 1) {
            val = 0.12;
          }
          // Right ventricle-like hypodense ellipse
          if (((x - 0.14) * (x - 0.14)) / 0.012 + ((y + 0.05) * (y + 0.05)) / 0.05 <= 1) {
            val = 0.12;
          }
          // Eccentric hyperdense bleed
          const hx = x - 0.32;
          const hy = y - 0.26;
          if (hx * hx + hy * hy <= 0.11 * 0.11) {
            val = 0.78;
          }
        }
      }

      img[iy * n + ix] = val;
    }
  }
  return img;
}

function sampleBilinear(img: Float32Array, x: number, y: number): number {
  const n = GRID_SIZE;
  const fx = ((x + 1) * 0.5) * (n - 1);
  const fy = ((y + 1) * 0.5) * (n - 1);
  if (fx < 0 || fy < 0 || fx >= n - 1 || fy >= n - 1) return 0;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const dx = fx - x0;
  const dy = fy - y0;
  const i00 = img[y0 * n + x0];
  const i10 = img[y0 * n + x0 + 1];
  const i01 = img[(y0 + 1) * n + x0];
  const i11 = img[(y0 + 1) * n + x0 + 1];
  return (
    i00 * (1 - dx) * (1 - dy) +
    i10 * dx * (1 - dy) +
    i01 * (1 - dx) * dy +
    i11 * dx * dy
  );
}

function computeSinogram(
  phantom: Float32Array,
  numAngles: number,
  noiseEnabled: boolean
): Float32Array {
  const bins = DETECTOR_BINS;
  const sino = new Float32Array(numAngles * bins);
  const steps = 68;
  const ds = 2.1 / steps;

  // Deterministic LCG for reproducible noise
  let seed = 133742;
  const nextNoise = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const u1 = Math.max(1e-6, seed / 4294967296);
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const u2 = seed / 4294967296;
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  for (let a = 0; a < numAngles; a++) {
    const theta = (a * Math.PI) / numAngles;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    for (let d = 0; d < bins; d++) {
      const s = (d / (bins - 1)) * 2.1 - 1.05;
      let sum = 0;
      for (let k = 0; k < steps; k++) {
        const t = (k / (steps - 1)) * 2.1 - 1.05;
        const x = s * cosT - t * sinT;
        const y = s * sinT + t * cosT;
        if (x >= -1 && x <= 1 && y >= -1 && y <= 1) {
          sum += sampleBilinear(phantom, x, y);
        }
      }
      let proj = sum * ds;
      if (noiseEnabled) {
        proj = Math.max(0, proj + nextNoise() * 0.045);
      }
      sino[a * bins + d] = proj;
    }
  }
  return sino;
}

function filterSinogram(
  sino: Float32Array,
  numAngles: number,
  mode: FilterMode
): Float32Array {
  if (mode === 'unfiltered') return sino;

  const m = DETECTOR_BINS;
  const out = new Float32Array(numAngles * m);
  const half = m / 2;

  // Precompute DFT trig table & 1D frequency weights
  const cosTbl = new Float32Array(m * m);
  const sinTbl = new Float32Array(m * m);
  const weights = new Float32Array(m);

  for (let k = 0; k < m; k++) {
    const freq = k <= half ? k : m - k;
    const normFreq = freq / half; // 0..1
    let w = normFreq;
    if (mode === 'shepp-logan' && normFreq > 0) {
      const arg = (Math.PI * normFreq) / 2;
      w = normFreq * Math.abs(Math.sin(arg) / arg);
    } else if (mode === 'hamming') {
      w = normFreq * (0.54 + 0.46 * Math.cos(Math.PI * normFreq));
    }
    weights[k] = w;

    for (let n = 0; n < m; n++) {
      const angle = (2 * Math.PI * k * n) / m;
      cosTbl[k * m + n] = Math.cos(angle);
      sinTbl[k * m + n] = Math.sin(angle);
    }
  }

  const re = new Float32Array(m);
  const im = new Float32Array(m);

  for (let a = 0; a < numAngles; a++) {
    const base = a * m;
    // Forward DFT
    for (let k = 0; k < m; k++) {
      let r = 0;
      let imSum = 0;
      const row = k * m;
      for (let n = 0; n < m; n++) {
        const val = sino[base + n];
        r += val * cosTbl[row + n];
        imSum -= val * sinTbl[row + n];
      }
      re[k] = r * weights[k];
      im[k] = imSum * weights[k];
    }
    // Inverse DFT
    for (let n = 0; n < m; n++) {
      let acc = 0;
      for (let k = 0; k < m; k++) {
        const row = k * m;
        acc += re[k] * cosTbl[row + n] - im[k] * sinTbl[row + n];
      }
      out[base + n] = acc / m;
    }
  }

  return out;
}

function reconstructBackprojection(
  filteredSino: Float32Array,
  numAngles: number
): Float32Array {
  const n = GRID_SIZE;
  const bins = DETECTOR_BINS;
  const recon = new Float32Array(n * n);
  const scale = Math.PI / numAngles;

  const cosArr = new Float32Array(numAngles);
  const sinArr = new Float32Array(numAngles);
  for (let a = 0; a < numAngles; a++) {
    const theta = (a * Math.PI) / numAngles;
    cosArr[a] = Math.cos(theta);
    sinArr[a] = Math.sin(theta);
  }

  for (let iy = 0; iy < n; iy++) {
    const y = (iy / (n - 1)) * 2 - 1;
    for (let ix = 0; ix < n; ix++) {
      const x = (ix / (n - 1)) * 2 - 1;
      if (x * x + y * y > 0.96) {
        recon[iy * n + ix] = 0;
        continue;
      }
      let sum = 0;
      for (let a = 0; a < numAngles; a++) {
        const s = x * cosArr[a] + y * sinArr[a];
        const binF = ((s + 1.05) / 2.1) * (bins - 1);
        if (binF >= 0 && binF < bins - 1) {
          const b0 = Math.floor(binF);
          const frac = binF - b0;
          const row = a * bins;
          sum +=
            filteredSino[row + b0] * (1 - frac) +
            filteredSino[row + b0 + 1] * frac;
        }
      }
      recon[iy * n + ix] = sum * scale;
    }
  }

  return recon;
}

function normalizeForDisplay(data: Float32Array): Float32Array {
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < data.length; i++) {
    if (data[i] < min) min = data[i];
    if (data[i] > max) max = data[i];
  }
  const range = Math.max(1e-6, max - min);
  const out = new Float32Array(data.length);
  for (let i = 0; i < data.length; i++) {
    out[i] = Math.min(1, Math.max(0, (data[i] - min) / range));
  }
  return out;
}

function computeNormalizedRmse(truth: Float32Array, recon: Float32Array): number {
  const normR = normalizeForDisplay(recon);
  let sumSq = 0;
  let count = 0;
  const n = GRID_SIZE;
  for (let iy = 0; iy < n; iy++) {
    const y = (iy / (n - 1)) * 2 - 1;
    for (let ix = 0; ix < n; ix++) {
      const x = (ix / (n - 1)) * 2 - 1;
      if (x * x + y * y <= 0.9) {
        const d = truth[iy * n + ix] - normR[iy * n + ix];
        sumSq += d * d;
        count++;
      }
    }
  }
  return Math.sqrt(sumSq / Math.max(1, count));
}

function drawGrayscaleCanvas(
  canvas: HTMLCanvasElement | null,
  values: Float32Array,
  width: number,
  height: number,
  overlayFn?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const octx = offscreen.getContext('2d');
  if (!octx) return;

  const imgData = octx.createImageData(width, height);
  for (let i = 0; i < width * height; i++) {
    const v = Math.round(Math.min(1, Math.max(0, values[i])) * 255);
    const p = i * 4;
    imgData.data[p] = v;
    imgData.data[p + 1] = v;
    imgData.data[p + 2] = v;
    imgData.data[p + 3] = 255;
  }
  octx.putImageData(imgData, 0, 0);

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(offscreen, 0, 0, canvas.width, canvas.height);

  if (overlayFn) {
    overlayFn(ctx, canvas.width, canvas.height);
  }
}

interface SinogramFbpSimProps {
  sourceTag?: string;
}

export function SinogramFbpSim({
  sourceTag = '[L2B s10–s16, s33–s52]',
}: SinogramFbpSimProps) {
  const [phantomPreset, setPhantomPreset] = useState<PhantomId>('pin');
  const [numAngles, setNumAngles] = useState<(typeof VIEW_OPTIONS)[number]>(36);
  const [filterMode, setFilterMode] = useState<FilterMode>('ram-lak');
  const [noiseEnabled, setNoiseEnabled] = useState(false);
  const [probeDeg, setProbeDeg] = useState(35);
  const [sweeping, setSweeping] = useState(false);

  const phantomCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sinoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const reconCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sweep probe angle when user clicks Play
  useEffect(() => {
    if (!sweeping) return;
    const id = window.setInterval(() => {
      setProbeDeg((deg) => (deg + 4) % 180);
    }, 90);
    return () => window.clearInterval(id);
  }, [sweeping]);

  const { phantom, sinogram, sinoNorm, reconNorm, rmse } = useMemo(() => {
    const p = buildPhantom(phantomPreset);
    const s = computeSinogram(p, numAngles, noiseEnabled);
    const f = filterSinogram(s, numAngles, filterMode);
    const r = reconstructBackprojection(f, numAngles);
    return {
      phantom: p,
      sinogram: s,
      sinoNorm: normalizeForDisplay(s),
      reconNorm: normalizeForDisplay(r),
      rmse: computeNormalizedRmse(p, r),
    };
  }, [phantomPreset, numAngles, filterMode, noiseEnabled]);

  const probeAngleIdx = Math.min(
    numAngles - 1,
    Math.floor((probeDeg / 180) * numAngles)
  );

  // Draw the three canvases whenever state updates
  useEffect(() => {
    const theta = (probeDeg * Math.PI) / 180;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    drawGrayscaleCanvas(
      phantomCanvasRef.current,
      phantom,
      GRID_SIZE,
      GRID_SIZE,
      (ctx, w, h) => {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.lineWidth = 1.2;
        const cx = w / 2;
        const cy = h / 2;
        const radius = w * 0.48;
        for (const sFrac of [-0.65, -0.325, 0, 0.325, 0.65]) {
          const sx = sFrac * radius * cosT;
          const sy = sFrac * radius * sinT;
          ctx.beginPath();
          ctx.moveTo(cx + sx - radius * sinT, cy + sy + radius * cosT);
          ctx.lineTo(cx + sx + radius * sinT, cy + sy - radius * cosT);
          ctx.stroke();
        }
        ctx.restore();
      }
    );

    drawGrayscaleCanvas(
      sinoCanvasRef.current,
      sinoNorm,
      DETECTOR_BINS,
      numAngles,
      (ctx, w, h) => {
        const y = ((probeAngleIdx + 0.5) / numAngles) * h;
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
        ctx.restore();
      }
    );

    drawGrayscaleCanvas(
      reconCanvasRef.current,
      reconNorm,
      GRID_SIZE,
      GRID_SIZE
    );
  }, [phantom, sinoNorm, reconNorm, numAngles, probeDeg, probeAngleIdx]);

  // Extract 1D projection profile at probeAngleIdx
  const profilePoints = useMemo(() => {
    const row = probeAngleIdx * DETECTOR_BINS;
    let maxVal = 0.001;
    for (let d = 0; d < DETECTOR_BINS; d++) {
      if (sinogram[row + d] > maxVal) maxVal = sinogram[row + d];
    }
    const pts: string[] = [];
    for (let d = 0; d < DETECTOR_BINS; d++) {
      const x = (d / (DETECTOR_BINS - 1)) * 240;
      const y = 52 - (sinogram[row + d] / maxVal) * 44;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [sinogram, probeAngleIdx]);

  const handleReset = () => {
    setSweeping(false);
    setPhantomPreset('pin');
    setNumAngles(36);
    setFilterMode('ram-lak');
    setNoiseEnabled(false);
    setProbeDeg(35);
  };

  // Dynamic "what to notice" caption based on current parameters
  const whatToNotice = (() => {
    if (filterMode === 'unfiltered') {
      return 'Unfiltered backprojection smears attenuation values across all angles without negative side-lobes, leaving a bright 1/r halo and star blur around dense structures.';
    }
    if (numAngles <= 8) {
      return `With only ${numAngles} projection angles (Δθ = ${(180 / numAngles).toFixed(
        1
      )}°), severe view-undersampling streaks radiate outward even with ramp filtering.`;
    }
    if (noiseEnabled && filterMode === 'ram-lak') {
      return 'Pure Ram-Lak |w|·rect(2aw) gives sharp edges but amplifies high-frequency noise [L2B s46–s47]; switch to Shepp-Logan or Soft Low-Pass to observe noise suppression.';
    }
    if (noiseEnabled && filterMode === 'shepp-logan') {
      return 'Shepp-Logan multiplies |w| by |sinc(πwa)| [L2B s49–s50], moderating high-frequency noise amplification while preserving sharp anatomical boundaries.';
    }
    if (noiseEnabled && filterMode === 'hamming') {
      return 'Strong low-pass smoothing (like a soft CT kernel [L2B s51–s52]) visibly lowers noise at the cost of softer edges compared to Ram-Lak.';
    }
    if (phantomPreset === 'pin') {
      return 'Drag the Probe Angle Θ slider: the off-center ball shifts along detector axis s, tracing one clean half-period sinusoid across the sinogram [L2B s14].';
    }
    return 'Compare crisp boundaries in FBP against Unfiltered Backprojection—filtering with h(s) before smearing eliminates the 1/r point image function (PBF) blur [L2B s40–s44].';
  })();

  const examTakeaway =
    'For written theory answers: (1) define a sinogram as stacked 1D projections p_Θ(s) for Θ ∈ [0°, 180°] where an off-center ball traces a sinusoid [L2B s10, s14]; (2) explain that unfiltered backprojection produces a 1/r PBF blur [L2B s43]; (3) explain why |w| filtering restores contrast but boosts high-frequency noise, motivating Shepp-Logan and soft vs edge-enhancing kernels [L2B s46–s52].';

  return (
    <SimFrame
      title="Interactive MicroSim: Projection → Sinogram → Filtered Backprojection"
      sourceTag={sourceTag}
      whatToNotice={whatToNotice}
      examTakeaway={examTakeaway}
      onReset={handleReset}
    >
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left ~65% Interactive Visual Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <figure className="space-y-1.5">
              <canvas
                ref={phantomCanvasRef}
                width={192}
                height={192}
                aria-label="True object attenuation phantom with active parallel projection rays"
                className="w-full aspect-square rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950"
              />
              <figcaption className="text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  1. Object μ(x, y)
                </span>
                <span className="block font-mono text-[11px] tabular-nums">
                  Rays at θ = {probeDeg}°
                </span>
              </figcaption>
            </figure>

            <figure className="space-y-1.5">
              <canvas
                ref={sinoCanvasRef}
                width={192}
                height={192}
                aria-label="2D Sinogram showing detector position s horizontally and projection angle theta vertically"
                className="w-full aspect-square rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950"
              />
              <figcaption className="text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  2. Sinogram p(s, θ)
                </span>
                <span className="block font-mono text-[11px] tabular-nums">
                  x: s · y: θ (0°–180°)
                </span>
              </figcaption>
            </figure>

            <figure className="space-y-1.5">
              <canvas
                ref={reconCanvasRef}
                width={192}
                height={192}
                aria-label="Reconstructed cross-section slice"
                className="w-full aspect-square rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950"
              />
              <figcaption className="text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  3. Reconstructed μ̂(x, y)
                </span>
                <span className="block font-mono text-[11px] tabular-nums">
                  {filterMode === 'unfiltered'
                    ? 'Unfiltered BP (1/r PBF)'
                    : filterMode === 'ram-lak'
                      ? 'FBP · Ram-Lak'
                      : filterMode === 'shepp-logan'
                        ? 'FBP · Shepp-Logan'
                        : 'FBP · Soft Low-Pass'}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Live 1D Projection Profile at probe angle */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Active 1D Projection Profile p(s, θ = {probeDeg}°)
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                Row {probeAngleIdx + 1}/{numAngles}
              </span>
            </div>
            <svg
              viewBox="0 0 240 58"
              role="img"
              aria-label="1D projection attenuation curve at the selected probe angle"
              className="w-full h-14"
            >
              <line
                x1="0"
                y1="52"
                x2="240"
                y2="52"
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <polyline
                points={profilePoints}
                fill="none"
                strokeWidth="2"
                className="stroke-sky-600 dark:stroke-sky-400"
              />
            </svg>
          </div>
        </div>

        {/* Right ~35% Parameter Control Deck */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-5">
          {/* Phantom Selector */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Phantom Geometry
            </p>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950">
              {(
                [
                  ['pin', 'Point Pin'],
                  ['dual', 'Bone/Air'],
                  ['head', 'Head'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPhantomPreset(id)}
                  className={`min-h-[36px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    phantomPreset === id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Reconstruction Filter */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Reconstruction Filter
            </p>
            <div className="space-y-1.5">
              {(
                [
                  ['unfiltered', 'Unfiltered Backprojection (1/r PBF blur)'],
                  ['ram-lak', 'Ram-Lak |w|·rect(2aw) (sharp / edge-accentuating)'],
                  ['shepp-logan', 'Shepp-Logan |w|·|sinc(πwa)| (balanced)'],
                  ['hamming', 'Soft Low-Pass Window (smoothing, less noise)'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilterMode(mode)}
                  className={`w-full min-h-[38px] text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    filterMode === mode
                      ? 'border-sky-600 dark:border-sky-400 bg-sky-50/70 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Projection Angles N_theta */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Projection Views (N_θ)
              </span>
              <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                Δθ = {(180 / numAngles).toFixed(1)}°
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950">
              {VIEW_OPTIONS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setNumAngles(v)}
                  className={`min-h-[36px] text-xs font-mono font-medium rounded-md transition-colors tabular-nums ${
                    numAngles === v
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Probe Angle Slider + Sweep */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="fbp-probe-angle"
                className="font-semibold text-slate-700 dark:text-slate-300"
              >
                Probe Angle θ
              </label>
              <span className="font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                {probeDeg}°
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <input
                id="fbp-probe-angle"
                type="range"
                min={0}
                max={179}
                value={probeDeg}
                onChange={(e) => {
                  setSweeping(false);
                  setProbeDeg(Number(e.target.value));
                }}
                className="flex-1 accent-sky-700 dark:accent-sky-400"
              />
              <button
                type="button"
                onClick={() => setSweeping((s) => !s)}
                aria-label={sweeping ? 'Pause angle sweep' : 'Play angle sweep'}
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {sweeping ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Quantum Noise Toggle */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Projection Noise
            </span>
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-950">
              {(
                [
                  [false, 'Clean'],
                  [true, 'Noisy'],
                ] as const
              ).map(([enabled, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setNoiseEnabled(enabled)}
                  className={`min-h-[32px] px-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    noiseEnabled === enabled
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Quantitative Readout */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-baseline justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Normalized Reconstruction Error (RMSE)
            </span>
            <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {rmse.toFixed(3)}
            </span>
          </div>
        </div>
      </div>
    </SimFrame>
  );
}
