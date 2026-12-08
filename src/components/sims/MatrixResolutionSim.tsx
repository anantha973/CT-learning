import { useEffect, useRef, useState } from 'react';
import { SimFrame } from '../study/SimFrame';

type MatrixPreset = 80 | 160 | 512;

interface MatrixResolutionSimProps {
  sourceTag?: string;
}

const MATRIX_OPTIONS: { size: MatrixPreset; label: string; era: string; relativeDose: string }[] = [
  { size: 80, label: '80 × 80', era: '1974 Early CT', relativeDose: 'Lower' },
  { size: 160, label: '160 × 160', era: 'Intermediate', relativeDose: 'Moderate' },
  { size: 512, label: '512 × 512', era: '2000 Spiral-CT', relativeDose: 'Higher (trade-off)' },
];

/**
 * Deterministic axial head/thorax phantom attenuation μ(x, y) in cm⁻¹
 * Coordinates normalized to [-1, 1] × [-1, 1].
 */
function samplePhantomMu(x: number, y: number, lesionX: number): number {
  const rx = x / 0.82;
  const ry = y / 0.90;
  const r2 = rx * rx + ry * ry;
  if (r2 > 1.0) return 0.0002; // Air [L1 s26]

  // Outer skull / cortical bone ring
  if (r2 > 0.82) return 0.40; // Bone [L1 s26]

  // Central anterior dense bone structure (e.g. spine / dense ossification) at x = 0, y = -0.32
  const boneDx = x - 0.0;
  const boneDy = y + 0.34;
  if (boneDx * boneDx / (0.14 * 0.14) + boneDy * boneDy / (0.12 * 0.12) <= 1.0) {
    return 0.40;
  }

  // Paired ventricles (fluid ~ water, slightly lower than brain tissue)
  const vLeft = ((x + 0.13) / 0.08) ** 2 + ((y - 0.02) / 0.20) ** 2;
  const vRight = ((x - 0.13) / 0.08) ** 2 + ((y - 0.02) / 0.20) ** 2;
  if (vLeft <= 1.0 || vRight <= 1.0) return 0.195;

  // Fine sulci / vessels to expose 80×80 vs 512×512 spatial resolution
  const vessel1 = ((x + 0.38) / 0.03) ** 2 + ((y + 0.18) / 0.03) ** 2;
  const vessel2 = ((x - 0.42) / 0.025) ** 2 + ((y - 0.26) / 0.025) ** 2;
  const vessel3 = ((x + 0.28) / 0.022) ** 2 + ((y - 0.44) / 0.022) ** 2;
  if (vessel1 <= 1.0 || vessel2 <= 1.0 || vessel3 <= 1.0) return 0.27;

  // Movable subtle soft-tissue lesion behind the anterior bone (y = +0.26)
  const lesDx = x - lesionX;
  const lesDy = y - 0.26;
  if (lesDx * lesDx + lesDy * lesDy <= 0.10 * 0.10) {
    return 0.245; // Subtle contrast over 0.210 brain parenchyma
  }

  // Brain parenchyma [L1 s26: 0.210 cm⁻¹]
  return 0.21;
}

export function MatrixResolutionSim({
  sourceTag = '[L1 s8–s9, s17 · N1 p1 · T3 p1]',
}: MatrixResolutionSimProps) {
  const [lesionX, setLesionX] = useState<number>(0); // 0 = directly hidden behind bone along vertical rays
  const [matrixSize, setMatrixSize] = useState<MatrixPreset>(512);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleReset = () => {
    setLesionX(0);
    setMatrixSize(512);
  };

  // Compute 1D vertical projection profile (simulating a single-angle 2D radiograph along y)
  const numBins = 96;
  const profileWithLesion: number[] = [];
  const profileWithoutLesion: number[] = [];
  const stepY = 2.0 / 90;
  for (let i = 0; i < numBins; i++) {
    const x = -0.95 + (1.9 * i) / (numBins - 1);
    let sumWith = 0;
    let sumWithout = 0;
    for (let j = 0; j < 90; j++) {
      const y = -0.98 + j * stepY;
      sumWith += samplePhantomMu(x, y, lesionX) * stepY * 10; // scale to ~20 cm head diameter
      sumWithout += samplePhantomMu(x, y, 5.0) * stepY * 10; // lesion moved outside phantom
    }
    profileWithLesion.push(sumWith);
    profileWithoutLesion.push(sumWithout);
  }

  // Compute contrast metrics at lesion's x column
  const lesionBin = Math.min(
    numBins - 1,
    Math.max(0, Math.round(((lesionX + 0.95) / 1.9) * (numBins - 1)))
  );
  const projTotal = profileWithLesion[lesionBin];
  const projBase = profileWithoutLesion[lesionBin];
  const projDeltaPct = projBase > 0 ? ((projTotal - projBase) / projBase) * 100 : 0;
  const isOverlappingBone = Math.abs(lesionX) < 0.20;

  // Render pixelated/high-res axial CT slice onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const displayPx = 240;
    const sampleGrid = matrixSize === 512 ? 240 : matrixSize;
    const offscreen = document.createElement('canvas');
    offscreen.width = sampleGrid;
    offscreen.height = sampleGrid;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    const img = offCtx.createImageData(sampleGrid, sampleGrid);
    // Soft-tissue/head display range to make bone white, brain mid-gray, lesion clearly visible
    const muMin = 0.175;
    const muMax = 0.30;

    for (let py = 0; py < sampleGrid; py++) {
      const y = -1.0 + (2.0 * (py + 0.5)) / sampleGrid;
      for (let px = 0; px < sampleGrid; px++) {
        const x = -1.0 + (2.0 * (px + 0.5)) / sampleGrid;
        const mu = samplePhantomMu(x, y, lesionX);
        let gray: number;
        if (mu < 0.01) {
          gray = 10;
        } else if (mu >= 0.38) {
          gray = 248;
        } else {
          const norm = Math.max(0, Math.min(1, (mu - muMin) / (muMax - muMin)));
          gray = Math.round(32 + norm * 198);
        }
        const idx = (py * sampleGrid + px) * 4;
        img.data[idx] = gray;
        img.data[idx + 1] = gray;
        img.data[idx + 2] = gray;
        img.data[idx + 3] = 255;
      }
    }
    offCtx.putImageData(img, 0, 0);

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, displayPx, displayPx);
    ctx.drawImage(offscreen, 0, 0, displayPx, displayPx);

    // Subtle crosshair marker around the lesion center in CT slice so learner tracks its position
    const cx = ((lesionX + 1.0) / 2.0) * displayPx;
    const cy = ((0.26 + 1.0) / 2.0) * displayPx;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }, [lesionX, matrixSize]);

  // SVG path helper for 1D radiograph intensity I/I0 = exp(-sum)
  const buildTransmissionPath = (sums: number[]) => {
    const w = 260;
    const h = 92;
    return sums
      .map((eps, i) => {
        const px = 22 + (i / (sums.length - 1)) * w;
        // Display normalized attenuation integral ε on y-axis (higher = denser shadow)
        const clamped = Math.min(6.2, Math.max(0, eps));
        const py = h - (clamped / 6.2) * (h - 14);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');
  };

  const activePreset = MATRIX_OPTIONS.find((m) => m.size === matrixSize) ?? MATRIX_OPTIONS[2];

  return (
    <SimFrame
      title="Interactive Lab: 2D Radiography Superposition vs. CT Matrix Evolution"
      sourceTag={sourceTag}
      onReset={handleReset}
      whatToNotice="Move the lesion slider to x = 0.00 (directly behind the dense bone structure): in the single-angle 2D projection profile on the left, the lesion's small attenuation bump is buried inside the huge bone shadow. In the CT slice on the right, the lesion stays completely separated in depth. Next, switch the matrix from 512 × 512 (2000 Spiral-CT) down to 80 × 80 (1974) to see small vessels and ventricular borders turn blocky."
      examTakeaway="Tutorial 3 Exercise 1c explicitly asks for the fundamental differences between standard X-ray radiography and CT across imaging technique, dimensionality, resolution, and depth information—remember that 2D projection loses depth via ray summation, while higher CT matrix resolution improves anatomical detail at the cost of higher radiation dose [L1 s8–s9 · N1 p1 · T3 p1]."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: 2D Projection Superposition View */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                1. Single-Angle 2D Projection (Radiography)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Vertical X-rays sum all tissues along each column
              </p>
            </div>
            <span
              className={`text-xs font-mono font-medium px-2 py-0.5 rounded border ${
                isOverlappingBone
                  ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
                  : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {isOverlappingBone ? 'Masked by bone' : 'Clear of bone'}
            </span>
          </div>

          <svg
            viewBox="0 0 300 220"
            className="w-full h-auto rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
            role="img"
            aria-label="2D vertical X-ray projection geometry and resulting summed attenuation profile"
          >
            {/* Top rays */}
            {[-0.6, -0.3, 0, 0.3, 0.6].map((rx) => {
              const sx = 150 + rx * 115;
              return (
                <line
                  key={rx}
                  x1={sx}
                  y1="10"
                  x2={sx}
                  y2="112"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                  className="stroke-sky-500/60 dark:stroke-sky-400/50"
                />
              );
            })}
            <text x="10" y="18" className="fill-sky-700 dark:fill-sky-400 text-[9px] font-mono">
              X-ray beam ↓
            </text>

            {/* Cross-section schematic */}
            <ellipse
              cx="150"
              cy="60"
              rx="86"
              ry="38"
              className="fill-slate-200/80 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-500"
              strokeWidth="4"
            />
            {/* Anterior dense bone block */}
            <ellipse cx="150" cy="46" rx="16" ry="10" className="fill-slate-800 dark:fill-slate-100" />
            <text x="170" y="49" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-mono">
              Bone (0.40)
            </text>

            {/* Movable soft-tissue lesion */}
            <circle
              cx={150 + lesionX * 92}
              cy="73"
              r="9"
              className="fill-amber-500 dark:fill-amber-400 stroke-amber-800 dark:stroke-amber-200"
              strokeWidth="1.2"
            />

            {/* Ray passing specifically through lesion */}
            <line
              x1={150 + lesionX * 92}
              y1="10"
              x2={150 + lesionX * 92}
              y2="112"
              strokeWidth="1.5"
              className="stroke-amber-600 dark:stroke-amber-400"
            />

            {/* Detector line */}
            <line
              x1="20"
              y1="112"
              x2="282"
              y2="112"
              strokeWidth="2.5"
              className="stroke-slate-700 dark:stroke-slate-300"
            />

            {/* 1D Projection Profile Plot */}
            <g transform="translate(0, 118)">
              <line x1="22" y1="92" x2="282" y2="92" className="stroke-slate-300 dark:stroke-slate-700" />
              <line x1="22" y1="10" x2="22" y2="92" className="stroke-slate-300 dark:stroke-slate-700" />
              {/* Baseline without lesion */}
              <path
                d={buildTransmissionPath(profileWithoutLesion)}
                fill="none"
                strokeWidth="1.4"
                strokeDasharray="3 2"
                className="stroke-slate-400 dark:stroke-slate-500"
              />
              {/* Measured projection with lesion */}
              <path
                d={buildTransmissionPath(profileWithLesion)}
                fill="none"
                strokeWidth="2.2"
                className="stroke-sky-700 dark:stroke-sky-400"
              />
              <text x="26" y="18" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
                Summed extinction ε(x) = ∫ μ dy
              </text>
              <text x="195" y="18" className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono">
                dash: no lesion
              </text>
            </g>
          </svg>

          {/* Lesion lateral position slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="lesion-x-slider"
                className="font-medium text-slate-700 dark:text-slate-300"
              >
                Lesion lateral position (x)
              </label>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                x = {lesionX >= 0 ? '+' : ''}
                {lesionX.toFixed(2)}
              </span>
            </div>
            <input
              id="lesion-x-slider"
              type="range"
              min={-0.48}
              max={0.48}
              step={0.02}
              value={lesionX}
              onChange={(e) => setLesionX(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLesionX(0)}
                className="px-2.5 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Align behind bone (x = 0)
              </button>
              <button
                type="button"
                onClick={() => setLesionX(0.36)}
                className="px-2.5 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Shift clear of bone (x = +0.36)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">2D Ray Extinction at Lesion</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                ε = {projTotal.toFixed(2)}
              </p>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Relative Lesion Signal</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                +{projDeltaPct.toFixed(1)}% over column
              </p>
            </div>
          </div>
        </div>

        {/* Right: Axial CT Slice & Matrix Resolution Evolution */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                2. Axial CT Slice &amp; Matrix Evolution
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Superposition-free local μ(x, y) · {activePreset.era}
              </p>
            </div>
            <span className="text-xs font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-400">
              {activePreset.label} px
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="shrink-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950 p-1.5">
              <canvas
                ref={canvasRef}
                width={240}
                height={240}
                className="w-[210px] h-[210px] sm:w-[220px] sm:h-[220px] rounded block"
                aria-label={`Simulated axial CT slice rendered at ${activePreset.label} matrix resolution`}
              />
            </div>

            <div className="flex-1 w-full space-y-3 text-xs">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Select CT Reconstruction Matrix
                </p>
                <div className="grid gap-1.5">
                  {MATRIX_OPTIONS.map((opt) => {
                    const selected = matrixSize === opt.size;
                    return (
                      <button
                        key={opt.size}
                        type="button"
                        onClick={() => setMatrixSize(opt.size)}
                        className={`w-full text-left px-3 py-2 rounded-lg border transition-colors ${
                          selected
                            ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100'
                            : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono font-semibold">
                          <span>{opt.label}</span>
                          <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            {opt.era}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Pixels per slice</span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {(matrixSize * matrixSize).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">CT Lesion Contrast</span>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                    +16.7% (depth resolved)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Radiation Dose</span>
                  <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                    {activePreset.relativeDose}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Dashed amber circle marks the soft-tissue lesion. Even at x = 0 (directly posterior to bone), the axial CT slice resolves the lesion cleanly, while increasing matrix size from 80 × 80 to 512 × 512 sharpens tiny vessels and sulci at the cost of increased X-ray dose <span className="font-mono">[L1 s9 · N1 p1]</span>.
          </p>
        </div>
      </div>
    </SimFrame>
  );
}
