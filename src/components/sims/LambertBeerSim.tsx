import { useState } from 'react';
import { SimFrame } from '../study/SimFrame';

interface TissueOption {
  id: string;
  label: string;
  mu: number; // cm⁻¹ at 60 keV [L1 s26]
  colorClass: string;
}

const TISSUES_60KEV: TissueOption[] = [
  { id: 'bone', label: 'Bone (0.4000 cm⁻¹)', mu: 0.4, colorClass: 'fill-slate-300 dark:fill-slate-200' },
  { id: 'blood', label: 'Blood (0.2150 cm⁻¹)', mu: 0.215, colorClass: 'fill-rose-400/70 dark:fill-rose-500/60' },
  { id: 'brain', label: 'Brain tissue (0.2100 cm⁻¹)', mu: 0.21, colorClass: 'fill-teal-400/60 dark:fill-teal-500/50' },
  { id: 'water', label: 'Water (0.2030 cm⁻¹)', mu: 0.203, colorClass: 'fill-sky-400/60 dark:fill-sky-500/50' },
  { id: 'fat', label: 'Fat (0.1850 cm⁻¹)', mu: 0.185, colorClass: 'fill-amber-300/70 dark:fill-amber-500/50' },
  { id: 'air', label: 'Air (0.0002 cm⁻¹)', mu: 0.0002, colorClass: 'fill-slate-100 dark:fill-slate-800' },
];

// Exact 3x3 pixel grid from Tutorial 3 [T3 p2], 1 cm × 1 cm pixels, I0 = 2
const T3_GRID = [
  [0.2, 1.0, 0.5],
  [0.4, 0.6, 1.1],
  [0.7, 0.5, 0.9],
];

type RayId = 'horizontal' | 'vertical' | 'diagonal';

const T3_RAYS: Record<
  RayId,
  {
    label: string;
    cells: [number, number][];
    stepLen: number;
    stepLenLabel: string;
    formulaLatex: string;
  }
> = {
  horizontal: {
    label: 'Ray 1 · Top Row (→)',
    cells: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
    stepLen: 1,
    stepLenLabel: '1.000 cm',
    formulaLatex: 'ε₁ = 1·(0.2 + 1.0 + 0.5) = 1.700',
  },
  vertical: {
    label: 'Ray 2 · Center Column (↓)',
    cells: [
      [0, 1],
      [1, 1],
      [2, 1],
    ],
    stepLen: 1,
    stepLenLabel: '1.000 cm',
    formulaLatex: 'ε₂ = 1·(1.0 + 0.6 + 0.5) = 2.100',
  },
  diagonal: {
    label: 'Ray 3 · Diagonal (↗)',
    cells: [
      [2, 0],
      [1, 1],
      [0, 2],
    ],
    stepLen: Math.SQRT2,
    stepLenLabel: '√2 ≈ 1.414 cm',
    formulaLatex: 'ε₃ = √2·(0.7 + 0.6 + 0.5) = 1.8√2 ≈ 2.546',
  },
};

interface LambertBeerSimProps {
  sourceTag?: string;
}

export function LambertBeerSim({
  sourceTag = '[L1 s21–s26 · T3 p2–p3]',
}: LambertBeerSimProps) {
  const [activeTab, setActiveTab] = useState<'slab' | 'grid'>('slab');
  const [mat1, setMat1] = useState<string>('bone');
  const [mat2, setMat2] = useState<string>('brain');
  const [d1, setD1] = useState<number>(2.5);
  const [d2, setD2] = useState<number>(5.0);
  const [i0, setI0] = useState<number>(2.0);
  const [selectedRay, setSelectedRay] = useState<RayId>('diagonal');

  const handleReset = () => {
    setMat1('bone');
    setMat2('brain');
    setD1(2.5);
    setD2(5.0);
    setI0(2.0);
    setSelectedRay('diagonal');
  };

  const t1 = TISSUES_60KEV.find((t) => t.id === mat1) ?? TISSUES_60KEV[0];
  const t2 = TISSUES_60KEV.find((t) => t.id === mat2) ?? TISSUES_60KEV[2];
  const totalD = Math.max(0.1, d1 + d2);
  const totalExtinction = t1.mu * d1 + t2.mu * d2;
  const transmission = Math.exp(-totalExtinction);
  const absorptance = 1 - transmission;
  const outputI = i0 * transmission;

  // Build SVG paths for Slab Intensity I(x)/I0 and cumulative Extinction ε(x)
  const plotW = 264;
  const plotH = 104;
  const maxExtAxis = Math.max(4.0, totalExtinction * 1.15);
  const steps = 60;
  const intensityPath = Array.from({ length: steps + 1 }, (_, k) => {
    const x = (k / steps) * totalD;
    const eps = x <= d1 ? t1.mu * x : t1.mu * d1 + t2.mu * (x - d1);
    const ratio = Math.exp(-eps);
    const px = 26 + (x / totalD) * plotW;
    const py = 114 - ratio * plotH;
    return `${k === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(' ');

  const extinctionPath = Array.from({ length: steps + 1 }, (_, k) => {
    const x = (k / steps) * totalD;
    const eps = x <= d1 ? t1.mu * x : t1.mu * d1 + t2.mu * (x - d1);
    const px = 26 + (x / totalD) * plotW;
    const py = 114 - (eps / maxExtAxis) * plotH;
    return `${k === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(' ');

  const boundaryPx = 26 + (d1 / totalD) * plotW;

  // Tutorial 3 ray computation
  const ray = T3_RAYS[selectedRay];
  const rayMuSum = ray.cells.reduce((acc, [r, c]) => acc + T3_GRID[r][c], 0);
  const rayExtinction = rayMuSum * ray.stepLen;
  const rayI0 = 2.0;
  const rayOutputI = rayI0 * Math.exp(-rayExtinction);

  return (
    <SimFrame
      title="Interactive Lab: Multi-Tissue Lambert-Beer Decay & Tutorial 3 3×3 Grid"
      sourceTag={sourceTag}
      onReset={handleReset}
      whatToNotice="In Tab 1, compare the curving blue exponential I(x)/I₀ against the piecewise-straight teal extinction ε(x): doubling thickness doubles ε linearly while multiplying transmission exponentially. Try comparing Blood (0.215), Brain (0.210), and Water (0.203 cm⁻¹) to see how nearly identical their attenuation curves are at 60 keV. Then switch to Tab 2 (Tutorial 3 Grid) and click Ray 3 (Diagonal ↗) to see why each diagonal pixel contributes path length √2 cm rather than 1 cm."
      examTakeaway="Always take ε = −ln(I/I₀) to linearize Lambert-Beer into an additive sum Σ μᵢ wᵢ—and on any exam pixel-grid problem (like Tutorial 3), multiply oblique or diagonal pixels by their true geometric chord length (√2 w for a 45° diagonal) [L1 s21–s22 · T3 p2–p3]."
    >
      <div className="space-y-4">
        {/* Clean 2-tab switcher */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('slab')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              activeTab === 'slab'
                ? 'border-teal-600 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            Tab 1 · Multi-Tissue 60 keV Slab [L1 s21–s22, s26]
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('grid')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              activeTab === 'grid'
                ? 'border-teal-600 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            Tab 2 · Tutorial 3 Exact 3×3 Pixel Grid [T3 p2–p3]
          </button>
        </div>

        {activeTab === 'slab' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Controls */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="lb-mat-1" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Layer 1 Tissue (60 keV)
                  </label>
                  <select
                    id="lb-mat-1"
                    value={mat1}
                    onChange={(e) => setMat1(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {TISSUES_60KEV.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label htmlFor="lb-mat-2" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Layer 2 Tissue (60 keV)
                  </label>
                  <select
                    id="lb-mat-2"
                    value={mat2}
                    onChange={(e) => setMat2(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {TISSUES_60KEV.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="lb-d1" className="font-medium text-slate-700 dark:text-slate-300">
                      Layer 1 thickness D₁
                    </label>
                    <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {d1.toFixed(1)} cm
                    </span>
                  </div>
                  <input
                    id="lb-d1"
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={d1}
                    onChange={(e) => setD1(parseFloat(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="lb-d2" className="font-medium text-slate-700 dark:text-slate-300">
                      Layer 2 thickness D₂
                    </label>
                    <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {d2.toFixed(1)} cm
                    </span>
                  </div>
                  <input
                    id="lb-d2"
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={d2}
                    onChange={(e) => setD2(parseFloat(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="lb-i0" className="font-medium text-slate-700 dark:text-slate-300">
                      Initial Intensity I₀
                    </label>
                    <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {i0.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="lb-i0"
                    type="range"
                    min={1}
                    max={10}
                    step={0.5}
                    value={i0}
                    onChange={(e) => setI0(parseFloat(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
              </div>

              {/* 4 key numeric readouts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
                  <p className="text-slate-500 dark:text-slate-400">Output I</p>
                  <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {outputI.toFixed(3)}
                  </p>
                </div>
                <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
                  <p className="text-slate-500 dark:text-slate-400">Transm. τ</p>
                  <p className="mt-0.5 font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-400">
                    {(transmission * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
                  <p className="text-slate-500 dark:text-slate-400">Absorpt. α</p>
                  <p className="mt-0.5 font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                    {(absorptance * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
                  <p className="text-slate-500 dark:text-slate-400">Extinction ε</p>
                  <p className="mt-0.5 font-mono font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                    {totalExtinction.toFixed(3)}
                  </p>
                </div>
              </div>
            </div>

            {/* Dual Curve Visualization */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Exponential Decay I(x)/I₀ vs. Linear Extinction ε(x)
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  Total D = {(d1 + d2).toFixed(1)} cm
                </span>
              </div>

              <svg
                viewBox="0 0 306 146"
                className="w-full h-auto rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                role="img"
                aria-label="Plot of normalized transmitted intensity I over I0 and linear cumulative extinction epsilon across two tissue layers"
              >
                {/* Layer background bands */}
                <rect
                  x="26"
                  y="10"
                  width={Math.max(0, boundaryPx - 26)}
                  height="104"
                  className={t1.colorClass}
                  opacity="0.22"
                />
                <rect
                  x={boundaryPx}
                  y="10"
                  width={Math.max(0, 290 - boundaryPx)}
                  height="104"
                  className={t2.colorClass}
                  opacity="0.22"
                />
                {/* Boundary line */}
                {d1 > 0 && d2 > 0 && (
                  <line
                    x1={boundaryPx}
                    y1="10"
                    x2={boundaryPx}
                    y2="114"
                    strokeDasharray="3 2"
                    className="stroke-slate-500 dark:stroke-slate-400"
                  />
                )}
                {/* Axes */}
                <line x1="26" y1="114" x2="290" y2="114" className="stroke-slate-400 dark:stroke-slate-600" />
                <line x1="26" y1="10" x2="26" y2="114" className="stroke-slate-400 dark:stroke-slate-600" />

                {/* Curves */}
                <path d={intensityPath} fill="none" strokeWidth="2.4" className="stroke-sky-600 dark:stroke-sky-400" />
                <path
                  d={extinctionPath}
                  fill="none"
                  strokeWidth="2.2"
                  strokeDasharray="5 3"
                  className="stroke-teal-600 dark:stroke-teal-400"
                />

                <text x="32" y="22" className="fill-sky-700 dark:fill-sky-400 text-[9px] font-mono">
                  Solid: τ(x) = I(x)/I₀ (exponential)
                </text>
                <text x="32" y="34" className="fill-teal-700 dark:fill-teal-400 text-[9px] font-mono">
                  Dash: ε(x) = ∫ μ dx (piecewise linear)
                </text>
                <text x="26" y="130" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
                  x = 0 cm
                </text>
                <text x="236" y="130" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
                  x = {(d1 + d2).toFixed(1)} cm
                </text>
              </svg>

              <p className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-800 px-3 py-2">
                ε = μ₁D₁ + μ₂D₂ = ({t1.mu.toFixed(4)})({d1.toFixed(1)}) + ({t2.mu.toFixed(4)})({d2.toFixed(1)}) = {totalExtinction.toFixed(3)}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2 items-center">
            {/* Interactive 3x3 Tutorial 3 Grid SVG */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col items-center space-y-3">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Tutorial 3 Exact Attenuation Grid (pixel size 1 cm × 1 cm, I₀ = 2)
              </p>
              <svg
                viewBox="0 0 260 240"
                className="w-full max-w-[260px] h-auto"
                role="img"
                aria-label="Tutorial 3 3 by 3 pixel grid with selectable horizontal, vertical, and diagonal X-ray paths"
              >
                {T3_GRID.map((row, r) =>
                  row.map((val, c) => {
                    const isHit = ray.cells.some(([hr, hc]) => hr === r && hc === c);
                    const x = 40 + c * 60;
                    const y = 30 + r * 60;
                    return (
                      <g key={`${r}-${c}`}>
                        <rect
                          x={x}
                          y={y}
                          width="60"
                          height="60"
                          strokeWidth={isHit ? 2.2 : 1.2}
                          className={
                            isHit
                              ? 'fill-teal-100 dark:fill-teal-900/60 stroke-teal-600 dark:stroke-teal-400'
                              : 'fill-slate-100 dark:fill-slate-800/80 stroke-slate-400 dark:stroke-slate-600'
                          }
                        />
                        <text
                          x={x + 30}
                          y={y + 35}
                          textAnchor="middle"
                          className={`text-sm font-mono font-semibold ${
                            isHit
                              ? 'fill-teal-900 dark:fill-teal-100'
                              : 'fill-slate-700 dark:fill-slate-300'
                          }`}
                        >
                          {val.toFixed(1)}
                        </text>
                      </g>
                    );
                  })
                )}

                {/* Active Ray Arrow */}
                {selectedRay === 'horizontal' && (
                  <line
                    x1="16"
                    y1="60"
                    x2="244"
                    y2="60"
                    strokeWidth="3"
                    strokeDasharray="6 3"
                    className="stroke-sky-600 dark:stroke-sky-400"
                  />
                )}
                {selectedRay === 'vertical' && (
                  <line
                    x1="130"
                    y1="10"
                    x2="130"
                    y2="230"
                    strokeWidth="3"
                    strokeDasharray="6 3"
                    className="stroke-sky-600 dark:stroke-sky-400"
                  />
                )}
                {selectedRay === 'diagonal' && (
                  <line
                    x1="28"
                    y1="222"
                    x2="232"
                    y2="18"
                    strokeWidth="3"
                    strokeDasharray="6 3"
                    className="stroke-amber-600 dark:stroke-amber-400"
                  />
                )}
                <text x="40" y="226" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
                  Units: μ in cm⁻¹ · cell width = 1 cm
                </text>
              </svg>
            </div>

            {/* Ray Selector & Exact Stepwise Solution */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Choose Tutorial 3 Ray Path
                </p>
                <div className="grid gap-2">
                  {(['horizontal', 'vertical', 'diagonal'] as RayId[]).map((id) => {
                    const active = selectedRay === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSelectedRay(id)}
                        className={`w-full text-left px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors ${
                          active
                            ? 'border-teal-600 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100'
                            : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {T3_RAYS[id].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Path length per pixel w</span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {ray.stepLenLabel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Linear Extinction ε</span>
                  <span className="font-mono font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                    {rayExtinction.toFixed(3)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Transmitted I = 2·exp(−ε)</span>
                  <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-400">
                    {rayOutputI.toFixed(3)}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                  {ray.formulaLatex}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimFrame>
  );
}
