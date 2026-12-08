import { useEffect, useRef, useState } from 'react';
import { SimFrame } from '../study/SimFrame';

interface TissueRoi {
  id: string;
  en: string;
  de: string;
  hu: number;
  rangeLabel: string;
}

const PHANTOM_TISSUES: TissueRoi[] = [
  { id: 'air', en: 'Air', de: 'Luft', hu: -1000, rangeLabel: '−990 to −1000 HU' },
  { id: 'lung', en: 'Lung', de: 'Lunge', hu: -750, rangeLabel: '−550 to −950 HU' },
  { id: 'fat', en: 'Fat', de: 'Fett', hu: -90, rangeLabel: '−80 to −100 HU' },
  { id: 'water', en: 'Water', de: 'Wasser', hu: 0, rangeLabel: '−4 to +4 HU' },
  { id: 'kidney', en: 'Kidney', de: 'Niere', hu: 30, rangeLabel: '+20 to +40 HU' },
  { id: 'pancreas', en: 'Pancreas', de: 'Pankreas', hu: 40, rangeLabel: '+30 to +50 HU' },
  { id: 'blood', en: 'Blood', de: 'Blut', hu: 55, rangeLabel: '+50 to +60 HU' },
  { id: 'liver', en: 'Liver', de: 'Leber', hu: 62, rangeLabel: '+50 to +70 HU' },
  { id: 'spongy', en: 'Spongy Bone', de: 'spongiöser Knochen', hu: 140, rangeLabel: '+50 to +200 HU' },
  { id: 'compact', en: 'Compact Bone', de: 'kompakter Knochen', hu: 900, rangeLabel: '+250 to >+1000 HU' },
];

interface WindowPreset {
  id: string;
  label: string;
  center: number;
  width: number;
  note: string;
}

const WINDOW_PRESETS: WindowPreset[] = [
  {
    id: 'full',
    label: 'Full Scale (−1000..+1000)',
    center: 0,
    width: 2000,
    note: 'Displays all tissues simultaneously, but abdominal organs (20–70 HU) compress into flat mid-gray.',
  },
  {
    id: 'soft',
    label: 'L1 s29 Soft Tissue (0–80 HU)',
    center: 40,
    width: 80,
    note: 'Exact slide 29 zoom: spreads Kidney (30), Pancreas (40), Blood (55), and Liver (62) across full grayscale; Fat/Air clip black, Bone clips white.',
  },
  {
    id: 'lung',
    label: 'Lung Window (−1200..0 HU)',
    center: -600,
    width: 1200,
    note: 'Separates aerated lung parenchyma (−750 HU) from air (−1000 HU); all positive soft tissues saturate white.',
  },
  {
    id: 'bone',
    label: 'Bone Window (−400..+1200 HU)',
    center: 400,
    width: 1600,
    note: 'Distinguishes Spongy Bone (+140 HU) from dense Compact Bone (+900 HU) without clipping.',
  },
];

function mapHuToGray(hu: number, center: number, width: number): number {
  const low = center - width / 2;
  const high = center + width / 2;
  if (hu <= low) return 0;
  if (hu >= high) return 255;
  return Math.round(((hu - low) / width) * 255);
}

/**
 * Deterministic multi-organ axial CT torso phantom returning exact [L1 s28–s29] HU value & tissue ID.
 */
function sampleTorsoHu(x: number, y: number): { hu: number; id: string } {
  // Body outer contour (ellipse)
  const bodyR2 = (x / 0.86) ** 2 + (y / 0.72) ** 2;
  if (bodyR2 > 1.0) return { hu: -1000, id: 'air' };

  // Subcutaneous fat rim
  const innerR2 = (x / 0.76) ** 2 + (y / 0.62) ** 2;
  if (innerR2 > 1.0) return { hu: -90, id: 'fat' };

  // Posterior spine: compact bone outer cortex + spongy bone marrow center at (0, +0.36)
  const spineOuter = ((x - 0.0) / 0.14) ** 2 + ((y - 0.36) / 0.12) ** 2;
  const spineInner = ((x - 0.0) / 0.08) ** 2 + ((y - 0.36) / 0.065) ** 2;
  if (spineInner <= 1.0) return { hu: 140, id: 'spongy' };
  if (spineOuter <= 1.0) return { hu: 900, id: 'compact' };

  // Aorta (Blood, 55 HU) anterior to spine at (-0.06, +0.16)
  if ((x + 0.06) ** 2 + (y - 0.16) ** 2 <= 0.075 ** 2) return { hu: 55, id: 'blood' };

  // Liver (62 HU) right-anterior lobe (image left, x < 0)
  const liverR2 = ((x + 0.38) / 0.25) ** 2 + ((y + 0.12) / 0.28) ** 2;
  if (liverR2 <= 1.0) return { hu: 62, id: 'liver' };

  // Pancreas (40 HU) crossing midline anteriorly
  const pancR2 = ((x - 0.02) / 0.22) ** 2 + ((y + 0.10) / 0.085) ** 2;
  if (pancR2 <= 1.0) return { hu: 40, id: 'pancreas' };

  // Right & Left Kidneys (30 HU) flanking spine
  const kidLeft = ((x + 0.30) / 0.12) ** 2 + ((y - 0.25) / 0.14) ** 2;
  const kidRight = ((x - 0.30) / 0.12) ** 2 + ((y - 0.25) / 0.14) ** 2;
  if (kidLeft <= 1.0 || kidRight <= 1.0) return { hu: 30, id: 'kidney' };

  // Lung base recess (aerated lung, -750 HU) on image right-anterior
  const lungR2 = ((x - 0.42) / 0.18) ** 2 + ((y + 0.14) / 0.18) ** 2;
  if (lungR2 <= 1.0) return { hu: -750, id: 'lung' };

  // Fluid/water reference phantom insert (0 HU) at anterior midline
  if ((x - 0.14) ** 2 + (y + 0.36) ** 2 <= 0.085 ** 2) return { hu: 0, id: 'water' };

  // Background retroperitoneal fat (-90 HU)
  return { hu: -90, id: 'fat' };
}

interface HounsfieldWindowingSimProps {
  sourceTag?: string;
}

export function HounsfieldWindowingSim({
  sourceTag = '[L1 s27–s29 · T3 p3]',
}: HounsfieldWindowingSimProps) {
  const [center, setCenter] = useState<number>(40);
  const [width, setWidth] = useState<number>(80);
  const [selectedTissueId, setSelectedTissueId] = useState<string>('liver');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleReset = () => {
    setCenter(40);
    setWidth(80);
    setSelectedTissueId('liver');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 240;
    const img = ctx.createImageData(size, size);

    for (let py = 0; py < size; py++) {
      const y = -1.0 + (2.0 * (py + 0.5)) / size;
      for (let px = 0; px < size; px++) {
        const x = -1.0 + (2.0 * (px + 0.5)) / size;
        const { hu, id } = sampleTorsoHu(x, y);
        const g = mapHuToGray(hu, center, width);
        const idx = (py * size + px) * 4;
        if (id === selectedTissueId) {
          // Subtle emerald highlight tint on selected organ while keeping brightness faithful
          img.data[idx] = Math.round(g * 0.85);
          img.data[idx + 1] = Math.min(255, Math.round(g * 0.88 + 38));
          img.data[idx + 2] = Math.round(g * 0.88 + 16);
        } else {
          img.data[idx] = g;
          img.data[idx + 1] = g;
          img.data[idx + 2] = g;
        }
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [center, width, selectedTissueId]);

  const lowHu = center - width / 2;
  const highHu = center + width / 2;
  const selectedTissue =
    PHANTOM_TISSUES.find((t) => t.id === selectedTissueId) ?? PHANTOM_TISSUES[7];
  const selectedGray = mapHuToGray(selectedTissue.hu, center, width);

  // Build SVG coordinates for transfer curve (-1100 to +1100 HU mapped onto x = 26..286)
  const huToX = (hu: number) => {
    const clamped = Math.max(-1100, Math.min(1100, hu));
    return 26 + ((clamped + 1100) / 2200) * 260;
  };
  const grayToY = (gray: number) => 112 - (gray / 255) * 92;

  const rampPoints = [
    `${huToX(-1100).toFixed(1)},${grayToY(mapHuToGray(-1100, center, width)).toFixed(1)}`,
    `${huToX(Math.max(-1100, Math.min(1100, lowHu))).toFixed(1)},${grayToY(
      mapHuToGray(Math.max(-1100, Math.min(1100, lowHu)), center, width)
    ).toFixed(1)}`,
    `${huToX(Math.max(-1100, Math.min(1100, highHu))).toFixed(1)},${grayToY(
      mapHuToGray(Math.max(-1100, Math.min(1100, highHu)), center, width)
    ).toFixed(1)}`,
    `${huToX(1100).toFixed(1)},${grayToY(mapHuToGray(1100, center, width)).toFixed(1)}`,
  ].join(' ');

  return (
    <SimFrame
      title="Interactive Lab: Hounsfield Scale & Live CT Windowing (C / W)"
      sourceTag={sourceTag}
      onReset={handleReset}
      whatToNotice="Click 'Full Scale (−1000..+1000)' first: the lung and bone stand out, yet Liver (62 HU), Blood (55 HU), Pancreas (40 HU), and Kidney (30 HU) all blend into flat mid-gray. Now click 'L1 s29 Soft Tissue (0–80 HU)': the steepened transfer ramp spreads those four abdominal organs across the full 0–255 grayscale—while clipping Fat (−90 HU) to pure black and Bone (+900 HU) to pure white."
      examTakeaway="Always link Hounsfield Units (anchored to Water = 0 HU, Air = −1000 HU) to Windowing: narrowing Window Width W increases contrast inside [C − W/2, C + W/2] at the cost of clipping tissues outside the window to pure black or pure white [L1 s27–s29]."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Live Windowed Axial CT Phantom + Organ Inspector */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                1. Windowed Axial CT Phantom
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Display range: [{Math.round(lowHu)} HU, {Math.round(highHu)} HU]
              </p>
            </div>
            <span className="text-xs font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
              C = {center} · W = {width}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="shrink-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950 p-1.5">
              <canvas
                ref={canvasRef}
                width={240}
                height={240}
                className="w-[216px] h-[216px] rounded block"
                aria-label={`Simulated axial CT torso phantom displayed with window center ${center} HU and window width ${width} HU`}
              />
            </div>

            <div className="flex-1 w-full space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Inspect Organ ROI (EN / DE)
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PHANTOM_TISSUES.map((t) => {
                  const active = t.id === selectedTissueId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTissueId(t.id)}
                      className={`text-left px-2 py-1.5 rounded border text-[11px] transition-colors ${
                        active
                          ? 'border-emerald-600 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 font-semibold'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="block truncate">{t.en}</span>
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                        {t.hu > 0 ? `+${t.hu}` : t.hu} HU
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected ROI Telemetry Strip */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 grid grid-cols-3 gap-2 text-xs">
            <div>
              <p className="text-slate-500 dark:text-slate-400">Tissue (DE)</p>
              <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                {selectedTissue.en} ({selectedTissue.de})
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">Slide Range</p>
              <p className="mt-0.5 font-mono font-medium tabular-nums text-slate-800 dark:text-slate-200">
                {selectedTissue.rangeLabel}
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">Display Gray</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {selectedGray} / 255{' '}
                {selectedGray === 0 ? '(Black clip)' : selectedGray === 255 ? '(White clip)' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Clinical Presets, C/W Sliders & Transfer Ramp */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              2. Window Presets &amp; Gray-Scale Transfer Ramp
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {WINDOW_PRESETS.map((p) => {
                const isActive = center === p.center && width === p.width;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setCenter(p.center);
                      setWidth(p.width);
                    }}
                    className={`text-left px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-emerald-600 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transfer Function Ramp SVG */}
          <svg
            viewBox="0 0 306 138"
            className="w-full h-auto rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
            role="img"
            aria-label="Piecewise linear transfer function mapping Hounsfield Units to 0 to 255 display grayscale"
          >
            {/* Shaded active window band */}
            <rect
              x={huToX(lowHu)}
              y="20"
              width={Math.max(2, huToX(highHu) - huToX(lowHu))}
              height="92"
              className="fill-emerald-500/15"
            />
            <line x1="26" y1="112" x2="286" y2="112" className="stroke-slate-400 dark:stroke-slate-600" />
            <line x1="26" y1="20" x2="26" y2="112" className="stroke-slate-400 dark:stroke-slate-600" />
            {/* Water 0 HU vertical guide */}
            <line
              x1={huToX(0)}
              y1="20"
              x2={huToX(0)}
              y2="112"
              strokeDasharray="3 2"
              className="stroke-sky-500/60"
            />
            {/* Transfer ramp */}
            <polyline
              points={rampPoints}
              fill="none"
              strokeWidth="2.4"
              className="stroke-emerald-600 dark:stroke-emerald-400"
            />
            {/* Highlight dot for currently selected tissue */}
            <circle
              cx={huToX(selectedTissue.hu)}
              cy={grayToY(selectedGray)}
              r="4.5"
              className="fill-amber-500 stroke-slate-900 dark:stroke-white"
              strokeWidth="1.2"
            />
            <text x="30" y="16" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
              Display Gray (0–255)
            </text>
            <text x={huToX(0) + 3} y="30" className="fill-sky-700 dark:fill-sky-400 text-[9px] font-mono">
              0 HU
            </text>
            <text x="26" y="128" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
              −1000
            </text>
            <text x="144" y="128" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
              0 HU
            </text>
            <text x="256" y="128" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
              +1000
            </text>
          </svg>

          {/* Sliders */}
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <label htmlFor="hu-center-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Window Center (Level C)
                </label>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {center > 0 ? `+${center}` : center} HU
                </span>
              </div>
              <input
                id="hu-center-slider"
                type="range"
                min={-800}
                max={800}
                step={10}
                value={center}
                onChange={(e) => setCenter(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <label htmlFor="hu-width-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Window Width (W)
                </label>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {width} HU
                </span>
              </div>
              <input
                id="hu-width-slider"
                type="range"
                min={40}
                max={2400}
                step={20}
                value={width}
                onChange={(e) => setWidth(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {WINDOW_PRESETS.find((p) => p.center === center && p.width === width)?.note ??
              `Custom window [${Math.round(lowHu)}, ${Math.round(highHu)}] HU: narrower width W increases contrast for tissues near C = ${center} HU while clipping values outside the band.`}
          </p>
        </div>
      </div>
    </SimFrame>
  );
}
