import { useState } from 'react';
import { SimFrame } from '../study/SimFrame';

type AsgMode = 'none' | '1d' | '2d';

interface XraySpectrumAsgSimProps {
  sourceTag?: string;
}

const ASG_SPECS: Record<
  AsgMode,
  {
    label: string;
    scatterReject: number; // fraction of scatter blocked
    primaryTransmit: number; // fraction of primary transmitted
    summary: string;
  }
> = {
  none: {
    label: 'No ASG',
    scatterReject: 0,
    primaryTransmit: 1.0,
    summary: 'All primary and scattered photons reach the detector → severe contrast loss ("film fog").',
  },
  '1d': {
    label: '1D Linear ASG',
    scatterReject: 0.72,
    primaryTransmit: 0.76,
    summary: 'Parallel lamellae oriented to the tube block scatter in one axis (~70% rejected).',
  },
  '2d': {
    label: '2D Crossed ASG',
    scatterReject: 0.82,
    primaryTransmit: 0.64,
    summary: 'Crossed cellular grid removes scatter in both axes (~80% rejected), but intercepts more primary rays and demands stricter alignment.',
  },
};

export function XraySpectrumAsgSim({
  sourceTag = '[L1 s16–s20 · N1 p1–p2]',
}: XraySpectrumAsgSimProps) {
  const [energyKeV, setEnergyKeV] = useState<number>(75); // 75 keV matches pelvis slide [L1 s18]
  const [asgMode, setAsgMode] = useState<AsgMode>('1d');
  const [scatterRatio, setScatterRatio] = useState<number>(1.2); // Scatter-to-primary ratio S/P before grid

  const handleReset = () => {
    setEnergyKeV(75);
    setAsgMode('1d');
    setScatterRatio(1.2);
  };

  // Exact constants from [L1 s16]:
  // h = 4.136e-21 MeV·s, 1 eV = 1.602e-19 J, c = 2.998e8 m/s
  const energyMeV = energyKeV / 1000;
  const freqHz = energyMeV / 4.136e-21;
  const freqGHz = freqHz / 1e9;
  const wavelengthM = 2.998e8 / freqHz;
  const wavelengthPm = wavelengthM * 1e12;
  const energyJ = energyKeV * 1000 * 1.602e-19;
  const isSoft = energyKeV < 60;

  // Deterministic detector intensity profiles (matching [L1 s17] clean vs. scatter-degraded profile)
  const spec = ASG_SPECS[asgMode];
  const nPts = 64;
  // Primary baseline I_p(x): 1.0 outside object, drops to 0.35 in soft tissue, 0.14 behind dense bone core
  const primaryAt = (u: number): number => {
    const body = Math.exp(-Math.pow((u - 0.5) / 0.28, 6));
    const bone = Math.exp(-Math.pow((u - 0.5) / 0.085, 4));
    return 1.0 - 0.52 * body - 0.32 * bone;
  };

  // Broad, smooth scattered radiation background S(x) peaking broadly across object center
  const rawScatterAt = (u: number): number => {
    return scatterRatio * 0.38 * Math.exp(-Math.pow((u - 0.5) / 0.36, 2));
  };

  const buildCurve = (fn: (u: number) => number) => {
    const w = 264;
    const h = 88;
    const maxVal = 1.65;
    return Array.from({ length: nPts }, (_, i) => {
      const u = i / (nPts - 1);
      const val = Math.min(maxVal, Math.max(0, fn(u)));
      const px = 20 + u * w;
      const py = 96 - (val / maxVal) * h;
      return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }).join(' ');
  };

  // Compute Michelson-style local contrast between soft tissue (u=0.33) and bone shadow (u=0.50)
  const pTissue = primaryAt(0.33) * spec.primaryTransmit;
  const pBone = primaryAt(0.5) * spec.primaryTransmit;
  const sTissue = rawScatterAt(0.33) * (1 - spec.scatterReject);
  const sBone = rawScatterAt(0.5) * (1 - spec.scatterReject);

  const idealContrast = ((primaryAt(0.33) - primaryAt(0.5)) / (primaryAt(0.33) + primaryAt(0.5))) * 100;
  const detectedContrast =
    ((pTissue + sTissue - (pBone + sBone)) / (pTissue + sTissue + pBone + sBone)) * 100;
  const relativeDoseFactor = 1 / spec.primaryTransmit;

  // Dynamic sine wave path for photon energy visualization
  const waveCycles = Math.max(3, Math.round(energyKeV / 11));
  const wavePath = Array.from({ length: 120 }, (_, i) => {
    const t = i / 119;
    const px = 14 + t * 256;
    const py = 26 + Math.sin(t * waveCycles * Math.PI * 2) * 12;
    return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(' ');

  return (
    <SimFrame
      title="Interactive Lab: X-Ray Photon Energy & Anti-Scatter Grid (ASG) Contrast"
      sourceTag={sourceTag}
      onReset={handleReset}
      whatToNotice="Sweep photon energy from 15 keV to 150 keV to watch wavelength λ shrink as frequency f and photon energy E rise across the Soft (15–60 keV) and Hard (60–150 keV) bands. Then toggle No ASG → 1D Linear ASG → 2D Crossed ASG: notice how oblique red scattered rays raise and flatten the detector shadow dip without a grid, while adding an ASG restores bone contrast at the cost of intercepting some primary photons."
      examTakeaway="Be ready to state the medical X-ray range (20–150 keV), link E = hf and c = λf, explain why Compton scatter causes film fog and dose burden, and weigh 1D vs. 2D ASG scatter rejection (~70–80%) against primary beam attenuation and alignment [L1 s16–s20 · N1 p1–p2]."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Panel: X-Ray Wave-Particle & Soft/Hard Explorer */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                1. Photon Energy, Frequency &amp; Wavelength
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                c = λ·f · E = h·f (diagnostic window: 20–150 keV)
              </p>
            </div>
            <span
              className={`text-xs font-mono font-medium px-2 py-0.5 rounded border ${
                isSoft
                  ? 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                  : 'border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300'
              }`}
            >
              {isSoft ? 'Soft X-Ray (~15–60 keV)' : 'Hard X-Ray (~60–150 keV)'}
            </span>
          </div>

          <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2">
            <svg viewBox="0 0 284 52" className="w-full h-12" role="img" aria-label="Electromagnetic wave visualization whose wavelength shortens with photon energy">
              <line x1="12" y1="26" x2="272" y2="26" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" />
              <path
                d={wavePath}
                fill="none"
                strokeWidth="2.2"
                className={isSoft ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-sky-600 dark:stroke-sky-400'}
              />
            </svg>
            {/* Spectrum bar 15 - 150 keV */}
            <div className="relative h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-amber-400/70 dark:bg-amber-500/60"
                style={{ width: `${((60 - 15) / (150 - 15)) * 100}%` }}
              />
              <div
                className="absolute inset-y-0 right-0 bg-sky-500/70 dark:bg-sky-400/60"
                style={{ width: `${((150 - 60) / (150 - 15)) * 100}%` }}
              />
              <div
                className="absolute top-0 bottom-0 w-1 bg-slate-950 dark:bg-white"
                style={{ left: `calc(${((energyKeV - 15) / (150 - 15)) * 100}% - 2px)` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
              <span>15 keV (Soft)</span>
              <span>60 keV boundary</span>
              <span>150 keV (Hard)</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="xray-energy-slider" className="font-medium text-slate-700 dark:text-slate-300">
                Photon Energy (E)
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {energyKeV} keV
              </span>
            </div>
            <input
              id="xray-energy-slider"
              type="range"
              min={15}
              max={150}
              step={1}
              value={energyKeV}
              onChange={(e) => setEnergyKeV(parseInt(e.target.value, 10))}
              className="w-full accent-amber-600"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Frequency f</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {(freqGHz / 1e9).toFixed(2)}×10⁹ GHz
              </p>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Wavelength λ</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {wavelengthPm.toFixed(1)} pm
              </p>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Energy (SI)</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {(energyJ * 1e15).toFixed(2)}×10⁻¹⁵ J
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {isSoft
              ? 'Soft X-rays (~15–60 keV) have longer wavelengths and are absorbed much more strongly near the surface—in standard CT they are mostly filtered out at the tube to reduce patient harm, whereas mammography uses predominantly soft radiation [L1 s16 · N1 p2].'
              : 'Hard X-rays (~60–150 keV) have shorter wavelengths and penetrate deeply through thick bone and torso anatomy to reach the detector [L1 s16 · N1 p2].'}
          </p>
        </div>

        {/* Right Panel: Scattered Radiation & Anti-Scatter Grid Lab */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                2. Scatter Rejection &amp; Contrast Recovery
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Compare No ASG, 1D Linear, and 2D Crossed grids
              </p>
            </div>
            <span className="text-xs font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-400">
              Contrast {detectedContrast.toFixed(0)}%
            </span>
          </div>

          {/* Mode selector buttons */}
          <div className="grid grid-cols-3 gap-2">
            {(['none', '1d', '2d'] as AsgMode[]).map((mode) => {
              const active = asgMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setAsgMode(mode)}
                  className={`px-2.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    active
                      ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {ASG_SPECS[mode].label}
                </button>
              );
            })}
          </div>

          {/* Live detector intensity profile comparing primary vs primary+residual scatter */}
          <svg
            viewBox="0 0 304 114"
            className="w-full h-auto rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
            role="img"
            aria-label="Detector intensity profile comparing ideal primary shadow with scatter-degraded signal after selected anti-scatter grid"
          >
            <line x1="20" y1="96" x2="284" y2="96" className="stroke-slate-300 dark:stroke-slate-700" />
            <line x1="20" y1="10" x2="20" y2="96" className="stroke-slate-300 dark:stroke-slate-700" />
            {/* Ideal primary intensity (scaled by primaryTransmit) */}
            <path
              d={buildCurve((u) => primaryAt(u) * spec.primaryTransmit)}
              fill="none"
              strokeWidth="1.6"
              strokeDasharray="4 2"
              className="stroke-sky-600 dark:stroke-sky-400"
            />
            {/* Measured detector signal = Primary + residual scatter */}
            <path
              d={buildCurve(
                (u) => primaryAt(u) * spec.primaryTransmit + rawScatterAt(u) * (1 - spec.scatterReject)
              )}
              fill="none"
              strokeWidth="2.4"
              className="stroke-rose-600 dark:stroke-rose-400"
            />
            <text x="26" y="18" className="fill-rose-700 dark:fill-rose-400 text-[9px] font-mono">
              Solid: Detected (Primary + residual scatter)
            </text>
            <text x="26" y="30" className="fill-sky-700 dark:fill-sky-400 text-[9px] font-mono">
              Dash: Primary signal only
            </text>
            <text x="128" y="109" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
              Bone shadow center
            </text>
          </svg>

          {/* Scatter-to-primary slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="spr-slider" className="font-medium text-slate-700 dark:text-slate-300">
                Patient Scatter-to-Primary Ratio (before ASG)
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                S/P = {scatterRatio.toFixed(1)}
              </span>
            </div>
            <input
              id="spr-slider"
              type="range"
              min={0}
              max={2.2}
              step={0.1}
              value={scatterRatio}
              onChange={(e) => setScatterRatio(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Scatter Blocked</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {Math.round(spec.scatterReject * 100)}%
              </p>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Detected / Ideal</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {detectedContrast.toFixed(0)}% / {idealContrast.toFixed(0)}%
              </p>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5">
              <p className="text-slate-500 dark:text-slate-400">Dose Factor</p>
              <p className="mt-0.5 font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                {relativeDoseFactor.toFixed(2)}×
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {spec.summary}
          </p>
        </div>
      </div>
    </SimFrame>
  );
}
