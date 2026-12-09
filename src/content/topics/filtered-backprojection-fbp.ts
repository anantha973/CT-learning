import type { TopicData } from '../../types/study';

export const topicFilteredBackprojectionFbp: TopicData = {
  meta: {
    id: 'filtered-backprojection-fbp',
    order: 8,
    title: 'Filtered Backprojection (FBP), Sampling & Reconstruction Kernels',
    shortTitle: 'Filtered Backprojection (FBP)',
    goal: 'Derive Filtered Backprojection analytically from the 2D inverse Fourier transform and Fourier-Slice Theorem, explain why unfiltered backprojection causes a $1/r$ blur, and evaluate sampling limits, aliasing, and Ram-Lak vs. Shepp-Logan vs. clinical smoothing kernels.',
    skimMinutes: 12,
    deepMinutes: 40,
    importance: 3,
    accent: 'rose',
    pipelineStage: 'quality',
    prerequisiteTopicIds: ['radon-sinogram-fourier', 'math-foundations-inverse'],
    sourceLectures: ['L2B', 'T4'],
    status: 'gold',
  },
  skimBox: {
    bullets: [
      {
        text: '**Filtered Backprojection (FBP)** evaluates the 2D inverse Fourier transform **analytically** in polar coordinates $(w, \\Theta)$, avoiding Direct Fourier interpolation artifacts and producing the exact Jacobian ramp factor **$|w|$**.',
        sourceTag: '[L2B s26–s31]',
      },
      {
        text: 'By the **Fourier-Slice** and **Convolution Theorems**, FBP runs two stages over $\\Theta \\in [0, \\pi]$: (1) 1D filter $\\tilde{p}_\\Theta(s) = \\mathcal{F}^{-1}[P_\\Theta(w)|w|] = (p_\\Theta * h)(s)$, then (2) backproject $\\tilde{p}_\\Theta(x\\cos\\Theta + y\\sin\\Theta)$.',
        sourceTag: '[L2B s31–s34 · T4 p3]',
      },
      {
        text: '**Unfiltered backprojection** $(\\mathcal{R}^*p)(x,y)$ smears every point into a **$1/r$ point image function (PBF)** blur; 1D filtering adds **negative side-lobes** that cancel out-of-object streaks.',
        sourceTag: '[L2B s40–s44 · T4 p3]',
      },
      {
        text: 'Digital FBP computes $f(x,y) = \\frac{\\pi}{M}\\sum_{i=1}^{M} \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)$ by tracing from each **pixel center** to the filtered projection axis and applying **linear interpolation**.',
        sourceTag: '[L2B s37–s38]',
      },
      {
        text: 'Ideal $h = \\mathcal{F}^{-1}(|w|)$ is a **distribution**, and detector spacing $\\Delta S$ caps frequency at **$w_{\\max} = \\frac{1}{2\\Delta S}$**; truncating $|w|$ there gives the **Ram-Lak** filter $|w|\\cdot\\operatorname{rect}(2aw)$.',
        sourceTag: '[L2B s45–s47, s50]',
      },
      {
        text: 'Because $|w|$ is a high-pass filter that amplifies noise and aliasing (Moiré), **Shepp–Logan** adds a sinc roll-off and clinical kernels span **soft** (low-pass) to **edge-accentuating** (high-pass).',
        sourceTag: '[L2B s47, s49–s52 · T4 p3]',
      },
    ],
    mustRemember: [
      {
        text: 'The $|w|$ ramp filter is NOT a heuristic: it comes from the polar Jacobian $du\\,dv = w\\,dw\\,d\\Theta$ after folding $\\Theta \\in [0, 2\\pi]$ into $[0, \\pi]$ with $w \\in (-\\infty, \\infty)$.',
        sourceTag: '[L2B s28–s30]',
      },
      {
        text: 'Unfiltered backprojection yields a **$1/r$ point image function (PBF)** blur; 1D filtering **before** backprojection adds negative side-lobes that cancel off-object smear.',
        sourceTag: '[L2B s40–s44 · T4 p3]',
      },
      {
        text: 'Kernel trade-off: **Ram-Lak** maximizes edge sharpness but boosts noise; **Shepp–Logan** and **soft (low-pass)** kernels suppress noise and aliasing with slight edge softening.',
        sourceTag: '[L2B s46–s52 · T4 p3]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-fbp-polar-jacobian',
      topicId: 'filtered-backprojection-fbp',
      name: 'Polar Coordinate Substitution & $|w|$ Ramp Factor',
      definition:
        'Substituting $u = w\\cos\\Theta, v = w\\sin\\Theta$ ($du\\,dv = w\\,dw\\,d\\Theta$) into the 2D inverse Fourier transform and folding $\\Theta \\in [\\pi, 2\\pi]$ into $w < 0$ produces the exact frequency weight $|w|$ over $\\Theta \\in [0, \\pi], w \\in (-\\infty, \\infty)$.',
      prerequisiteIds: ['c-fourier-slice-theorem'],
      sourceTags: ['[L2B s27–s31]'],
    },
    {
      id: 'c-filtered-projection',
      topicId: 'filtered-backprojection-fbp',
      name: 'Filtered Projection $\\tilde{p}_\\Theta(s)$ & Filter Kernel $h(s)$',
      germanTerm: 'Gefilterte Projektion & Faltungskern',
      definition:
        'A 1D projection modified prior to backprojection via Fourier multiplication $\\tilde{p}_\\Theta(s) = \\mathcal{F}^{-1}[P_\\Theta(w)|w|]$ or equivalently spatial convolution $\\tilde{p}_\\Theta(s) = \\int_{-\\infty}^{\\infty} p_\\Theta(s\')h(s - s\')\\,ds\'$.',
      prerequisiteIds: ['c-fbp-polar-jacobian', 'c-fourier-convolution'],
      sourceTags: ['[L2B s32–s33]'],
    },
    {
      id: 'c-backprojection-1-over-r',
      topicId: 'filtered-backprojection-fbp',
      name: 'Unfiltered Backprojection & $1/r$ Point Image Function (PBF)',
      germanTerm: 'Ungefilterte Rückprojektion & Punktbildfunktion',
      definition:
        'Directly smearing raw projections $p_\\Theta(s)$ back across the image plane creates a $1/r$ radial halo around every point, blurring contrast and obliterating fine structure.',
      prerequisiteIds: ['c-sinogram'],
      sourceTags: ['[L2B s40–s43]'],
    },
    {
      id: 'c-fbp-pixel-interpolation',
      topicId: 'filtered-backprojection-fbp',
      name: 'Discrete FBP & Pixel-Center Linear Interpolation',
      definition:
        'Numerical approximation $f(x,y) = \\frac{\\pi}{M}\\sum_{i=1}^M \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)$ evaluated by projecting each pixel center onto the detector axis $s$ and linearly interpolating between neighboring filtered samples.',
      prerequisiteIds: ['c-filtered-projection'],
      sourceTags: ['[L2B s34–s38]'],
    },
    {
      id: 'c-sampling-aliasing',
      topicId: 'filtered-backprojection-fbp',
      name: 'Sampling Theorem ($w_{\\max} = 1/(2\\Delta S)$) & Aliasing',
      germanTerm: 'Abtasttheorem & Aliasing',
      definition:
        'Discrete detector spacing $\\Delta S$ caps measurable spatial frequency at $w_{\\max} = 1/(2\\Delta S)$; frequencies above $w_{\\max}$ (from noise or anti-scattering-rasters) fold back as aliasing (high noise, Moiré shapes).',
      prerequisiteIds: ['c-filtered-projection'],
      sourceTags: ['[L2B s47]'],
    },
    {
      id: 'c-ram-lak-filter',
      topicId: 'filtered-backprojection-fbp',
      name: 'Ramachandran & Lakshminarayan (Ram-Lak) Filter',
      definition:
        'Band-limited ramp filter $H(|w|) = |w|\\cdot\\text{rect}(2aw)$ obtained by cutting off ideal $|w|$ at $f_{\\max} = 1/(2a)$ so its inverse Fourier transform $h(s)$ exists as a well-defined function; maximizes sharpness but boosts high-frequency noise.',
      prerequisiteIds: ['c-sampling-aliasing'],
      sourceTags: ['[L2B s46, s50]'],
    },
    {
      id: 'c-shepp-logan-filter',
      topicId: 'filtered-backprojection-fbp',
      name: 'Shepp–Logan Filter',
      definition:
        'Band-limited ramp filter multiplied by a sinc low-pass roll-off, $H(|w|) = |w|\\left|\\frac{\\sin(\\pi w a)}{\\pi w a}\\right|\\text{rect}(2aw)$, reducing high-frequency noise amplification compared to pure Ram-Lak.',
      prerequisiteIds: ['c-ram-lak-filter'],
      sourceTags: ['[L2B s49–s50]'],
    },
    {
      id: 'c-kernel-soft-sharp',
      topicId: 'filtered-backprojection-fbp',
      name: 'Clinical Convolution Kernels (Soft vs. Standard vs. Edge-Accentuating)',
      definition:
        'Choice of FBP convolution kernel $h(s)$ tunes the noise–resolution trade-off: **soft** (low-pass smoothing, lower noise, blurred edges), **standard** (balanced), and **edge-accentuating** (high-pass emphasis, sharp edges, visible noise).',
      prerequisiteIds: ['c-shepp-logan-filter'],
      sourceTags: ['[L2B s51–s52]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Why unfiltered backprojection turns every bright dot into a $1/r$ fog',
        sourceTag: '[L2B s40–s44 · T4 p3]',
        highlights: [
          {
            label: 'Unfiltered Blur',
            value: '1 / r PBF',
            note: 'Point image function halo [L2B s43]',
            tone: 'rose',
          },
          {
            label: 'Ramp Filter',
            value: '|w|',
            note: 'Exact polar Jacobian weight [L2B s30]',
            tone: 'accent',
          },
          {
            label: 'Nyquist Cutoff',
            value: '1 / (2ΔS)',
            note: 'Max measurable frequency [L2B s47]',
            tone: 'sky',
          },
          {
            label: 'Kernel Trade-Off',
            value: 'Noise vs. Edges',
            note: 'Soft low-pass ↔ sharp high-pass [L2B s52]',
            tone: 'amber',
          },
        ],
        paragraphs: [
          'Picture a single bright dot inside an empty circle. Each projection $p_\\Theta(s)$ shows one positive spike. Smearing raw positive spikes back across the plane paints brightness across empty space as well as the dot.',
          'Summing rays across $\\Theta \\in [0, \\pi]$ stacks brightness into a cone falling off as **$1/r$** — the **point image function (PBF)**. Overlapping $1/r$ halos blur edges and wash out soft-tissue contrast.',
          '**Filtered Backprojection** fixes this before smearing begins. Filtering each 1D profile adds **negative side-lobes** beside every peak, so neighboring angles cancel the positive streaks everywhere outside the true object.',
        ],
        formulas: [
          {
            label: 'Unfiltered Backprojection Operator (Not the Exact Inverse) [T4 p3 · L2B s40–s43]',
            latex:
              '(\\mathcal{R}^* p)(x, y) = \\int_{0}^{\\pi} p_{\\Theta}(x\\cos\\Theta + y\\sin\\Theta)\\,d\\Theta',
            caption: 'Adjoint smearing operator: superimposes raw positive projections without $|w|$ weighting, producing $f * (1/r)$ blur instead of $f(x,y)$.',
          },
        ],
        analogy: {
          title: 'Yellow Highlighters vs. Eraser-Bordered Brushstrokes',
          body: 'Unfiltered backprojection is like drawing star-shaped strokes with a yellow highlighter—where lines cross, the center glows brightest, but yellow streaks linger everywhere. FBP draws each stroke flanked by two white eraser bands that wipe away the streaks outside the intersection.',
        },
        memoryHook:
          'Filter first in 1D, backproject second in 2D. The negative side-lobes must already exist on each projection line before rays are summed, or the $1/r$ fog is baked into the image.',
        keyTerms: [
          {
            term: 'Point Image Function (PBF)',
            germanTerm: 'Punktbildfunktion',
            note: 'The $1/r$ radial halo produced around every point by unfiltered backprojection.',
          },
          {
            term: 'Unfiltered Backprojection',
            germanTerm: 'Ungefilterte Rückprojektion',
            note: 'Direct adjoint smearing $(\\mathcal{R}^*p)(x,y)$ without ramp filtering; unusable diagnostically.',
          },
          {
            term: 'Negative Side-Lobes',
            germanTerm: 'Negative Nebenkeulen',
            note: 'Negative troughs flanking each filtered projection peak that cancel off-object streaks.',
          },
        ],
        examFocus:
          'If asked why filtering is required (`[T4 p3]` Q2.1 & Q2.4), state both views: spatially it cancels the **$1/r$ PBF blur** via negative side-lobes, and in Fourier space $|w|$ compensates dense radial low-frequency oversampling near $(0,0)$.',
      },
      {
        heading: 'Analytical polar inversion & the clinical kernel trade-off',
        sourceTag: '[L2B s24–s27, s51–s52]',
        paragraphs: [
          'Radial Fourier-Slice spokes pack tightly near $(0,0)$ and spread far apart at high frequencies. Re-gridding sparse outer polar samples onto a Cartesian 2D FFT grid causes severe artifacts.',
          'FBP sidesteps 2D Fourier interpolation by evaluating the 2D inverse transform **analytically** in polar coordinates. Clinicians then shape the resulting $|w|$ ramp with selectable kernels to balance edge sharpness against noise.',
        ],
        clinicalPearl:
          'From a **single** patient scan (zero extra X-ray dose), a CT console reconstructs multiple series with different convolution kernels: a **soft (low-pass)** kernel to reveal subtle low-contrast brain/liver lesions, and an **edge-accentuating (high-pass)** kernel to sharpen lung fissures and fine bone fractures (`[L2B s51–s52]`).',
        keyTerms: [
          {
            term: 'Convolution Kernel',
            germanTerm: 'Faltungskern',
            note: 'Spatial filter impulse response $h(s)$ controlling the sharpness-vs.-noise balance.',
          },
          {
            term: 'Low-Pass Filtering (Soft)',
            germanTerm: 'Tiefpassfilterung',
            note: 'Attenuates high frequencies to reduce grainy noise at the cost of softer edges.',
          },
          {
            term: 'High-Pass Filtering (Edge-Accentuating)',
            germanTerm: 'Hochpassfilterung',
            note: 'Preserves or boosts high frequencies for crisp edges at the cost of higher visible noise.',
          },
        ],
      },
    ],
    technical: [
      {
        heading: 'Analytical Polar-Jacobian Derivation of the $|w|$ Ramp Filter',
        sourceTag: '[L2B s27–s31]',
        paragraphs: [
          'Start from the exact Cartesian 2D inverse Fourier transform and switch analytically to polar coordinates $(w, \\Theta)$ so the integral consumes Fourier-Slice data $P_\\Theta(w)$ directly:',
        ],
        steps: [
          '**Start with Cartesian 2D IFT**: write $f(x,y) = \\int_{-\\infty}^{\\infty}\\int_{-\\infty}^{\\infty} F(u,v)e^{2\\pi i(ux + vy)}\\,du\\,dv$ `[L2B s27]`.',
          '**Substitute polar coordinates**: set $u = w\\cos\\Theta$ and $v = w\\sin\\Theta$ with Jacobian $du\\,dv = w\\,dw\\,d\\Theta$ over $w \\in [0, \\infty)$ and $\\Theta \\in [0, 2\\pi]$ `[L2B s28]`.',
          '**Split the angular integral at $\\pi$**: write $\\int_0^{2\\pi} = \\int_0^\\pi + \\int_\\pi^{2\\pi}$, shift the second term by $\\Theta \\to \\Theta + \\pi$, and apply $\\cos(\\pi+t) = -\\cos t$, $\\sin(\\pi+t) = -\\sin t$ `[L2B s29]`.',
          '**Fold negative radii ($w = -w\'$)**: changing sign maps the second integral to $w\' \\in (-\\infty, 0]$ with weight $(-w\') = |w\'|$. Recombining yields $\\Theta \\in [0, \\pi]$, $w \\in (-\\infty, \\infty)$, and weight **$|w|$** `[L2B s30]`.',
          '**Apply Fourier-Slice Theorem**: replace $F(w\\cos\\Theta, w\\sin\\Theta)$ with $P_\\Theta(w)$ and set $s := x\\cos\\Theta + y\\sin\\Theta$. The inner integral becomes a **1D inverse Fourier transform** of $P_\\Theta(w)|w|$ `[L2B s31]`.',
        ],
        formulas: [
          {
            label: 'Polar Substitution & Angular Folding [L2B s28–s30]',
            latex:
              'f(x,y) = \\int_{0}^{\\pi} \\int_{-\\infty}^{\\infty} F(w\\cos\\Theta, w\\sin\\Theta)\\, e^{2\\pi i w (x\\cos\\Theta + y\\sin\\Theta)} |w|\\,dw\\,d\\Theta',
            caption: 'Folding $\\Theta \\in [\\pi, 2\\pi]$ onto negative frequencies $w < 0$ turns the polar area Jacobian $w$ into the symmetric ramp $|w|$.',
          },
          {
            label: 'Exact Analytical FBP Equation [L2B s31]',
            latex:
              'f(x,y) = \\int_{0}^{\\pi} \\left[ \\int_{-\\infty}^{\\infty} P_{\\Theta}(w)\\,|w|\\,e^{2\\pi i w s}\\,dw \\right] d\\Theta = \\int_{0}^{\\pi} \\mathcal{F}^{-1}\\!\\left[P_{\\Theta}(w)\\,|w|\\right] d\\Theta',
            caption: 'Evaluated at detector coordinate $s = x\\cos\\Theta + y\\sin\\Theta$ for every projection angle $\\Theta \\in [0, \\pi]$.',
          },
        ],
        keyTerms: [
          {
            term: 'Polar Jacobian',
            germanTerm: 'Funktionaldeterminante',
            note: 'Area element $du\\,dv = w\\,dw\\,d\\Theta$ accounting for widening radial sectors at larger radii.',
          },
          {
            term: 'Ramp Filter',
            germanTerm: 'Rampenfilter',
            note: 'The V-shaped frequency weight $|w|$ that linearly amplifies higher spatial frequencies.',
          },
        ],
        checkWithLecturer:
          'Slide [L2B s31] has two minor typos: "Fourier-Sclice-Theorem" and `ff(x,y)` on line 3. The derivation itself is exact.',
      },
      {
        heading: 'Fourier vs. Spatial Convolution & Pixel-Driven Computer FBP',
        sourceTag: '[L2B s32–s38 · T4 p3]',
        paragraphs: [
          'Define the filtered projection $\\tilde{p}_\\Theta(s) := \\mathcal{F}^{-1}[P_\\Theta(w)|w|]$. By the Convolution Theorem, multiplying $P_\\Theta(w)$ by $|w|$ in 1D Fourier space equals convolving $p_\\Theta(s)$ with $h(s) = \\mathcal{F}^{-1}(|w|)$ in space.',
          'On a discrete image grid, backprojected rays rarely pass through exact pixel centers. Practical computer FBP avoids path-length errors by looping over pixel centers and interpolating along the detector axis.',
        ],
        steps: [
          '**1D filter every projection**: compute $\\tilde{p}_{\\Theta_i}(s)$ via 1D FFT multiplication by $H(|w|)$ or discrete spatial convolution $(p_{\\Theta_i} * h)(s)$ `[L2B s32–s33]`.',
          '**Discretize the angular integral**: replace $\\int_0^\\pi d\\Theta$ with $\\frac{\\pi}{M}\\sum_{i=1}^{M}$ across all $M$ measured angles (`dΘ ≈ π/M`) `[L2B s36–s37]`.',
          '**Start at each pixel center $(x, y)$**: trace along the ray for angle $\\Theta_i$ to compute its exact detector coordinate $s_0 = x\\cos\\Theta_i + y\\sin\\Theta_i$ `[L2B s34–s35, s38]`.',
          '**Linearly interpolate & accumulate**: because $s_0$ falls between discrete detector bins, **linearly interpolate** the two neighboring values of $\\tilde{p}_{\\Theta_i}$ and add the result to $f(x,y)$ `[L2B s38]`.',
        ],
        formulas: [
          {
            label: 'Spatial Convolution Equivalence [L2B s32–s33]',
            latex:
              '\\tilde{p}_{\\Theta}(s) = \\mathcal{F}^{-1}\\!\\left[P_{\\Theta}(w)|w|\\right] = \\int_{-\\infty}^{\\infty} p_{\\Theta}(s\')\\,h(s - s\')\\,ds\', \\qquad f(x,y) = \\int_{0}^{\\pi} \\tilde{p}_{\\Theta}(s)\\,d\\Theta',
            caption: 'Spatial filter kernel $h(s) = \\mathcal{F}^{-1}(|w|)$ allows filtering directly on the 1D detector profile without 2D FFTs.',
          },
          {
            label: 'Discrete Pixel-Driven Computer FBP [L2B s37–s38]',
            latex:
              'f(x,y) = \\frac{\\pi}{M} \\sum_{i=1}^{M} \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)',
            caption: 'Each pixel center $(x,y)$ looks up $s_0 = x\\cos\\Theta_i + y\\sin\\Theta_i$ and linearly interpolates adjacent filtered detector samples.',
          },
        ],
        keyTerms: [
          {
            term: 'Filtered Projection',
            germanTerm: 'Gefilterte Projektion',
            note: '1D projection $\\tilde{p}_\\Theta(s)$ after ramp/window filtering, ready for backprojection.',
          },
          {
            term: 'Linear Interpolation',
            germanTerm: 'Lineare Interpolation',
            note: 'Weighted average of the two nearest filtered detector bins when $s_0$ lands between samples.',
          },
        ],
        checkWithLecturer:
          'Slides [L2B s34–s35] cite "(→ slide #57)", which does not exist in this 52-slide deck (and slide number 48 is skipped between s47 and s49).',
      },
      {
        heading: 'Sampling Theorem ($w_{\\max}$), Aliasing Sources & Anti-Aliasing',
        sourceTag: '[L2B s46–s47 · T4 p3]',
        paragraphs: [
          'Real CT detectors sample projections at discrete detector spacing $\\Delta S$ (also written $a$ on s50). By the **Sampling Theorem**, finite spacing strictly caps the maximum measurable spatial frequency:',
        ],
        formulas: [
          {
            label: 'Nyquist Maximum Measurable Frequency [L2B s47]',
            latex: 'w_{\\max} = \\frac{1}{2\\Delta S}',
            caption: 'Setting $H(|w|) = 0$ for $|w| > w_{\\max}$ matches detector resolution and turns the ideal $|w|$ distribution into a computable function.',
          },
        ],
        miniTable: {
          caption: 'Sampling Limit, Aliasing Sources & Remedies [L2B s46–s47]',
          headers: ['Aspect', 'Mechanism / Lecture Detail', 'Impact on CT Image'],
          rows: [
            [
              'Detector cutoff $w_{\\max}$',
              'Finite element spacing $\\Delta S \\implies w_{\\max} = \\frac{1}{2\\Delta S}$',
              'Highest unaliased spatial frequency the detector can resolve',
            ],
            [
              'Sources above $w_{\\max}$',
              'Measurement **noise** and **Anti-scattering-raster** `[L2B s47]`',
              'Inject high-frequency energy past the Nyquist boundary',
            ],
            [
              'Aliasing artifacts',
              'Frequencies $> w_{\\max}$ fold back (Fresnel zone plate `30 Abtastpunkte je Kante`)',
              '**Unexpected high noise** and false **Moiré shapes**',
            ],
            [
              'Anti-aliasing remedy',
              'Band-limit $|w|$ at $w_{\\max}$ and multiply by a low-pass roll-off window',
              'Suppresses high-frequency noise boost and Moiré fold-back',
            ],
          ],
        },
        keyTerms: [
          {
            term: 'Sampling Theorem',
            germanTerm: 'Abtasttheorem',
            note: 'Establishes $w_{\\max} = 1/(2\\Delta S)$ as the highest frequency captured without aliasing.',
          },
          {
            term: 'Aliasing & Moiré Shapes',
            germanTerm: 'Aliasing / Moiré-Muster',
            note: 'False low-frequency interference patterns and extra noise from undersampled high frequencies.',
          },
          {
            term: 'Anti-Scattering-Raster',
            germanTerm: 'Streustrahlenraster',
            note: 'Periodic grid structure cited on [L2B s47] alongside noise as a source of frequencies above $w_{\\max}$.',
          },
          {
            term: 'Anti-Aliasing Filter',
            germanTerm: 'Anti-Aliasing-Filter',
            note: 'Low-pass window folded with $|w|$ to damp noise and prevent spectral fold-back.',
          },
        ],
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Why ideal $h(s) = \\mathcal{F}^{-1}(|w|)$ is a distribution (not a function)',
        sourceTag: '[L2B s45]',
        paragraphs: [
          'Because $|w|$ grows unboundedly as $|w| \\to \\infty$, its ordinary inverse Fourier integral diverges. Slide `[L2B s45]` regularizes $|w|$ with exponential damping $e^{-\\varepsilon |w|}$ and takes $\\varepsilon \\to 0$:',
        ],
        formulas: [
          {
            label: 'Regularized Limit of the Ideal Ramp Kernel [L2B s45]',
            latex:
              '|w| \\to \\lim_{\\varepsilon \\to 0} |w|\\,e^{-\\varepsilon |w|}, \\qquad \\mathcal{F}^{-1}\\!\\left(|w|e^{-\\varepsilon |w|}\\right) = \\frac{\\varepsilon^2 - (2\\pi s)^2}{\\left(\\varepsilon^2 + (2\\pi s)^2\\right)^2}',
            caption: 'As $\\varepsilon \\to 0$: central peak $y_{\\max} = 1/\\varepsilon^2 \\to \\infty$, zero-crossing $s_0 = \\varepsilon/(2\\pi) \\to 0$, and wings remain negative for $s \\neq 0$ — proving $h$ is a **distribution**.',
          },
        ],
        checkWithLecturer:
          'Slide [L2B s45] prints the $\\varepsilon \\to 0$ ($s \\neq 0$) limit as `-1/2πs²`. Setting $\\varepsilon = 0$ in $\\frac{\\varepsilon^2 - (2\\pi s)^2}{(\\varepsilon^2 + (2\\pi s)^2)^2}$ gives $-\\frac{1}{4\\pi^2 s^2}$ (matching $\\pi^2$ in Ram-Lak on s50). Verify this factor with Prof. Rose.',
      },
      {
        heading: 'Exact Band-Limited Kernels: Ram-Lak vs. Shepp–Logan',
        sourceTag: '[L2B s46, s49–s50]',
        paragraphs: [
          'Truncating $|w|$ at $f_{\\max} = \\frac{1}{2a}$ yields **Ramachandran & Lakshminarayan (Ram-Lak)**, whose inverse FT is a valid function. Adding a sinc roll-off produces **Shepp–Logan** (`[L2B s50]` verbatim):',
        ],
        formulas: [
          {
            label: 'Ramachandran & Lakshminarayan (Ram-Lak) Continuous Form [L2B s50]',
            latex:
              'H_{\\text{RL}}(|w|) = |w|\\cdot\\operatorname{rect}(2aw), \\qquad h_{\\text{RL}}(s) = \\frac{1}{2a^2}\\left\\{\\frac{\\sin\\pi\\frac{s}{a}}{\\pi\\frac{s}{a}} + \\frac{\\cos\\pi\\frac{s}{a} - 1}{\\left(\\pi\\frac{s}{a}\\right)^2}\\right\\}',
            caption: 'Sharp rectangular cutoff at $|w| = 1/(2a)$ keeps maximum edge sharpness but leaves full ramp gain right up to Nyquist.',
          },
          {
            label: 'Ram-Lak Discrete Sampled Kernel h(k) [L2B s50]',
            latex:
              'h_{\\text{RL}}(k) = \\begin{cases} \\dfrac{1}{4a^2}, & k = 0 \\\\[6pt] 0, & k \\text{ even } (k \\neq 0) \\\\[6pt] -\\dfrac{1}{\\pi^2 a^2 k^2}, & k \\text{ odd} \\end{cases}',
            caption: 'Sharp positive center at $k=0$, exact zeros at every non-zero even index, and negative $-1/k^2$ side-lobes at odd indices.',
          },
          {
            label: 'Shepp–Logan Transfer Function & Discrete Kernel [L2B s50]',
            latex:
              'H_{\\text{SL}}(|w|) = |w|\\cdot\\left|\\frac{\\sin\\pi w a}{\\pi w a}\\right|\\operatorname{rect}(2aw), \\qquad h_{\\text{SL}}(k) = -\\frac{2}{\\pi^2 a^2}\\frac{1}{4k^2 - 1}',
            caption: 'Continuous form [L2B s50]: $h_{\\text{SL}}(s) = -\\frac{2}{\\pi^2 a^2}\\frac{1 - 2\\frac{s}{a}\\sin(\\pi\\frac{s}{a})}{4(\\frac{s}{a})^2 - 1}$. Note $h_{\\text{SL}}(0) = +\\frac{2}{\\pi^2 a^2} > 0$ and all $k \\neq 0$ are strictly negative.',
          },
        ],
        memoryHook:
          '**Ram-Lak** = exact **zeros on even $k \\neq 0$** (sharpest V-ramp). **Shepp–Logan** = **all $k \\neq 0$ strictly negative** via $1/(4k^2 - 1)$ (sinc-damped V-ramp).',
        examFocus:
          'You rarely derive closed-form $h(s)$ integrals in a theory exam, but you MUST know: (1) why cutting off at $w_{\\max} = 1/(2\\Delta S)$ turns the distribution into a function, (2) the shape of $H(|w|)$ (Ram-Lak vs. Shepp–Logan), and (3) how negative lobes cancel $1/r$ blur.',
      },
      {
        heading: 'Reconstruction Filters & Apodizing Windows: Unfiltered through Hann',
        sourceTag: '[L2B s43, s46, s49–s52 · T4 p3]',
        beyondSlides: true,
        beyondSlidesNote:
          'Lecture 2B explicitly presents Unfiltered Backprojection, Ram-Lak, Shepp–Logan, and clinical soft/standard/edge-accentuating kernels. Cosine, Hamming, and Hann are standard FBP roll-off windows added to answer Tutorial 4 Q2.4 ("name commonly used reconstruction filters or filter windows").',
        paragraphs: [
          'Practical FBP writes $H(|w|) = |w|\\cdot W(w)\\cdot\\operatorname{rect}(2aw)$, where window $W(w)$ tapers high frequencies smoothly toward $w_{\\max} = 1/(2a)$ to control noise and ringing:',
        ],
        miniTable: {
          caption: 'FBP Filters & Commonly Used Apodizing Windows [L2B s43–s52 · T4 p3]',
          headers: ['Filter / Window', 'Window $W(w)$ for $|w| \\le w_{\\max}$', 'Edges vs. Noise', 'Clinical / Exam Role'],
          rows: [
            [
              'Unfiltered (none)',
              'No $|w|$ factor ($H = 1$)',
              'Severe $1/r$ blur; low noise',
              'Diagnostic failure baseline `[L2B s43 · T4 p3]`',
            ],
            [
              'Ram-Lak (Boxcar)',
              '$1$',
              'Sharpest edges; highest noise & Gibbs ringing',
              'Pure band-limited ramp `[L2B s46, s50]`',
            ],
            [
              'Shepp–Logan (Sinc)',
              '$\\left|\\frac{\\sin(\\pi w a)}{\\pi w a}\\right|$',
              'High sharpness; moderate noise damping',
              'Standard lecture low-pass ramp `[L2B s49–s50]`',
            ],
            [
              'Cosine window*',
              '$\\cos(\\pi w a)$',
              'Balanced sharpness; zero at $w_{\\max}$',
              'Smooth roll-off reducing ringing `[T4 p3]`',
            ],
            [
              'Hamming window*',
              '$0.54 + 0.46\\cos(2\\pi w a)$',
              'Strong noise damping; small non-zero edge ($0.08$)',
              'Soft-tissue low-contrast review `[T4 p3]`',
            ],
            [
              'Hann (Hanning)*',
              '$0.5\\bigl(1 + \\cos(2\\pi w a)\\bigr)$',
              'Smoothest / lowest noise; softest edges',
              'Matches clinical "soft" smoothing `[L2B s52 · T4 p3]`',
            ],
          ],
        },
      },
    ],
  },
  compareTables: [
    {
      title: 'Analytical & Backprojection Reconstruction Methods Compared',
      caption: 'Key exam distinctions across the three reconstruction paths in Lecture 2 Part 2 [L2B s24–s44].',
      columns: [
        'Direct Fourier Reconstruction',
        'Unfiltered Backprojection',
        'Filtered Backprojection (FBP)',
      ],
      rows: [
        {
          criterion: 'Core pipeline',
          sourceTag: '[L2B s24, s33, s40]',
          values: [
            '1D FT of projections $\\to$ place radially into 2D $F(u,v)$ $\\to$ polar-to-Cartesian interpolation $\\to$ 2D IFFT',
            'Smear raw projections $p_\\Theta(s)$ directly back across $(x,y)$ for all $\\Theta \\in [0, \\pi]$',
            'Convolve each $p_\\Theta(s)$ with $h(s)$ (or multiply $P_\\Theta(w)$ by $H(|w|)$) $\\to$ backproject $\\tilde{p}_\\Theta(s)$',
          ],
        },
        {
          criterion: 'Point response / Image quality',
          sourceTag: '[L2B s26, s43–s44]',
          values: [
            'Strong interpolation artifacts (high frequencies poorly sampled in polar grid)',
            'Severe $1/r$ point image function (PBF) blur; contrast and fine structure lost',
            'Sharp reconstruction; negative filter side-lobes cancel off-object $1/r$ blur',
          ],
        },
        {
          criterion: 'Dominant limitation',
          sourceTag: '[L2B s26, s47]',
          values: [
            'Requires polar $\\to$ Cartesian conversion (unless specialized Linogram method is used)',
            'Unusable diagnostically due to low-frequency oversampling haze',
            'High-pass $|w|$ amplifies projection noise; requires band-limiting and low-pass windowing',
          ],
        },
      ],
    },
    {
      title: 'FBP Filter Kernels: Ideal vs. Ram-Lak vs. Shepp–Logan vs. Soft Kernel',
      caption: 'Trade-off between spatial edge sharpness and high-frequency noise suppression [L2B s45–s52].',
      columns: [
        'Ideal $|w|$',
        'Ram-Lak',
        'Shepp–Logan',
        'Soft (Low-Pass)',
      ],
      rows: [
        {
          criterion: 'Frequency response $H(|w|)$',
          sourceTag: '[L2B s45–s50]',
          values: [
            '$|w|$ for all $w \\in (-\\infty, \\infty)$ (unbounded)',
            '$|w|\\cdot\\operatorname{rect}(2aw)$ (sharp cutoff at $w_{\\max}=\\frac{1}{2a}$)',
            '$|w|\\cdot\\left|\\frac{\\sin\\pi w a}{\\pi w a}\\right|\\operatorname{rect}(2aw)$ (sinc roll-off)',
            '$|w|$ multiplied by strong low-pass window',
          ],
        },
        {
          criterion: 'Spatial kernel $h(s)$ existence',
          sourceTag: '[L2B s45–s46]',
          values: [
            'Distribution only (not an ordinary function)',
            'Well-defined function; discrete $h(k)=0$ for even $k \\neq 0$',
            'Well-defined function; strictly negative for all $k \\neq 0$',
            'Wider central peak, gentler negative lobes',
          ],
        },
        {
          criterion: 'Edge sharpness vs. Noise',
          sourceTag: '[L2B s47–s52]',
          values: [
            'Theoretical only (infinite noise gain)',
            'Highest edge sharpness; strongest high-frequency noise amplification',
            'Good sharpness with moderated noise amplification',
            'Lowest noise (smooth); softens fine edges & small structures',
          ],
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'ex-fbp-derivation',
      question:
        'Explain step by step where the $|w|$ ramp filter factor in Filtered Backprojection comes from mathematically.',
      sourceTag: '[L2B s27–s31]',
      oneSentence:
        'The $|w|$ factor arises from the polar-coordinate Jacobian $du\\,dv = w\\,dw\\,d\\Theta$ when rewriting the 2D inverse Fourier transform analytically and folding $\\Theta \\in [0, 2\\pi]$ with $w \\ge 0$ into $\\Theta \\in [0, \\pi]$ with $w \\in (-\\infty, \\infty)$.',
      fiveLines:
        '1. Begin with the 2D inverse Fourier transform $f(x,y) = \\iint F(u,v)e^{2\\pi i(ux+vy)}\\,du\\,dv$.\n2. Substitute polar coordinates $u = w\\cos\\Theta, v = w\\sin\\Theta$, whose Jacobian introduces $du\\,dv = w\\,dw\\,d\\Theta$ for $w \\in [0, \\infty), \\Theta \\in [0, 2\\pi]$.\n3. Split $\\Theta$ into $[0, \\pi]$ and $[\\pi, 2\\pi]$, apply $\\cos(\\pi+\\Theta) = -\\cos\\Theta$ and $\\sin(\\pi+\\Theta) = -\\sin\\Theta$, then substitute $w = -w\'$ in the second half.\n4. Recombining the two halves merges the $w$-limits into $(-\\infty, \\infty)$ over $\\Theta \\in [0, \\pi]$ while converting $w$ into $|w|$.\n5. Applying the Fourier-Slice Theorem $F(w\\cos\\Theta, w\\sin\\Theta) = P_\\Theta(w)$ and $s = x\\cos\\Theta + y\\sin\\Theta$ yields $f(x,y) = \\int_0^\\pi \\mathcal{F}^{-1}[P_\\Theta(w)|w|]\\,d\\Theta$.',
      fullParagraph:
        'To avoid the polar-to-Cartesian interpolation artifacts of Direct Fourier Reconstruction, we invert the 2D Fourier transform $f(x,y) = \\iint_{-\\infty}^{\\infty} F(u,v)e^{2\\pi i(ux+vy)}\\,du\\,dv$ analytically. Changing to polar coordinates $u = w\\cos\\Theta$ and $v = w\\sin\\Theta$ brings in the area Jacobian $du\\,dv = w\\,dw\\,d\\Theta$ over $w \\in [0, \\infty)$ and $\\Theta \\in [0, 2\\pi]$. Because projections are acquired for $\\Theta \\in [0, \\pi]$ and signed frequencies $w \\in (-\\infty, \\infty)$, we split the angular integral at $\\pi$, shift the $[\\pi, 2\\pi]$ term using $\\cos(\\pi+\\Theta)=-\\cos\\Theta$ and $\\sin(\\pi+\\Theta)=-\\sin\\Theta$, and substitute $w = -w\'$. This maps the second integral to $w\' \\in (-\\infty, 0]$ with weight $-w\' = |w\'|$. Combining both integrals gives $\\int_0^\\pi \\int_{-\\infty}^{\\infty} F(w\\cos\\Theta, w\\sin\\Theta)e^{2\\pi i w(x\\cos\\Theta + y\\sin\\Theta)}|w|\\,dw\\,d\\Theta$. Finally, substituting the Fourier-Slice Theorem $P_\\Theta(w) = F(w\\cos\\Theta, w\\sin\\Theta)$ and $s = x\\cos\\Theta + y\\sin\\Theta$ leaves a 1D inverse Fourier transform of $P_\\Theta(w)|w|$ integrated over $\\Theta \\in [0, \\pi]$ — showing that the $|w|$ ramp filter is an exact mathematical consequence of the polar Jacobian.',
      keyTerms: [
        'polar coordinates',
        'Jacobian',
        'Fourier-Slice Theorem',
        '|w|',
        '1D inverse Fourier',
      ],
    },
    {
      id: 'ex-fbp-why-filter',
      question:
        'Why is simple (unfiltered) backprojection unusable for diagnostic CT, and how does filtering solve the problem in both spatial and Fourier interpretations?',
      sourceTag: '[L2B s26, s40–s44]',
      oneSentence:
        'Unfiltered backprojection smears every point into a $1/r$ point image function (PBF) blur because low spatial frequencies are oversampled near the Fourier origin; 1D $|w|$ filtering adds negative side-lobes that cancel off-object smear and re-weights frequencies accurately.',
      fiveLines:
        '1. In unfiltered backprojection, strictly positive attenuation values from each projection are smeared evenly along every ray across the entire image.\n2. Summing over all angles produces a $1/r$ point image function (PBF) halo around every point, blurring edges and hiding low-contrast and fine structures.\n3. In the Fourier domain, radial projection spokes crowd densely near $(0,0)$ and thin out at high radii, meaning low frequencies are heavily over-represented relative to high frequencies.\n4. Filtering each 1D projection with $|w|$ (equivalently convolving with $h(s)$) linearly boosts higher frequencies and creates negative side-lobes beside each projection peak.\n5. During backprojection, those negative side-lobes destructively cancel the positive streaks outside the true object, restoring sharp edges and accurate contrast.',
      fullParagraph:
        'Simple (unfiltered) backprojection takes each raw 1D projection $p_\\Theta(s)$ and distributes its positive attenuation values uniformly back along the corresponding rays. Because rays from every angle intersect at the true object and pass through surrounding empty space, a single point reconstructs as a radial cone decaying as $1/r$ — the point image function (PBF). Superimposing $1/r$ halos across a complex patient creates severe blurring that obscures both contrast differences and fine anatomical details. Viewed in 2D Fourier space, this happens because radial slices densely oversample low frequencies near the origin while under-sampling high frequencies in the outer plane. Filtered Backprojection corrects this prior to smearing: multiplying each 1D projection spectrum $P_\\Theta(w)$ by $|w|$ (or convolving $p_\\Theta(s)$ with $h(s) = \\mathcal{F}^{-1}(|w|)$) compensates the radial sampling density and produces negative side-lobes flanking positive projection features. When backprojected over all angles $\\Theta \\in [0, \\pi]$, these negative lobes cancel the out-of-object $1/r$ streaks while preserving the true interior signal.',
      keyTerms: [
        '1/r',
        'point image function',
        'blurring',
        'negative',
        'low frequencies',
      ],
    },
    {
      id: 'ex-fbp-kernels-sampling',
      question:
        'Why can the ideal $|w|$ filter not be used directly in a CT scanner, and how do the Ram-Lak, Shepp–Logan, and clinical smoothing kernels resolve this?',
      sourceTag: '[L2B s45–s52]',
      oneSentence:
        'The ideal $|w|$ filter is unbounded (its inverse FT is only a distribution and amplifies infinite noise), so finite detector spacing $\\Delta S$ caps frequency at $w_{\\max} = 1/(2\\Delta S)$ (Ram-Lak), and additional low-pass roll-offs (Shepp–Logan, soft kernels) trade slight edge sharpness for lower noise and aliasing.',
      fiveLines:
        '1. Ideal $|w|$ grows without bound as $|w| \\to \\infty$, so $h = \\mathcal{F}^{-1}(|w|)$ is only a distribution (not a regular function) and would infinitely amplify high-frequency noise.\n2. Discrete detector spacing $\\Delta S$ imposes a Nyquist limit $w_{\\max} = 1/(2\\Delta S)$ (Sampling Theorem); higher frequencies from noise or anti-scattering-rasters cause aliasing (high noise, Moiré patterns).\n3. Cutting off $|w|$ to zero above $w_{\\max}$ defines the **Ramachandran & Lakshminarayan (Ram-Lak)** filter $H(|w|) = |w|\\cdot\\text{rect}(2aw)$, whose spatial kernel $h(s)$ is a well-defined function.\n4. Because Ram-Lak still amplifies noise near $w_{\\max}$, the **Shepp–Logan** filter multiplies $|w|$ by an additional sinc low-pass roll-off $|\\sin(\\pi w a)/(\\pi w a)|$.\n5. Clinically, radiologists select **soft** (low-pass smoothing, low noise), **standard**, or **edge-accentuating** (high-pass, sharp edges, higher noise) kernels depending on the diagnostic task.',
      fullParagraph:
        'In theory, exact FBP requires multiplying each 1D projection spectrum by the unbounded ramp $|w|$. However, $|w|$ does not decay at infinity, so its inverse Fourier transform $h(s)$ is only a mathematical distribution rather than an ordinary computable function, and multiplying by $|w|$ severely amplifies high-frequency measurement noise. In any real CT scanner, discrete detector pixels spaced by $\\Delta S$ band-limit the measurable spatial frequency to $w_{\\max} = 1/(2\\Delta S)$ according to the Sampling Theorem; frequencies beyond $w_{\\max}$ (caused mainly by noise and anti-scattering-rasters) create aliasing artifacts such as unexpected high noise and Moiré patterns. Setting $|w| = 0$ beyond $w_{\\max}$ produces the Ramachandran & Lakshminarayan (Ram-Lak) filter $H(|w|) = |w|\\cdot\\text{rect}(2aw)$, which yields a well-defined spatial convolution kernel and maximum edge sharpness but remains sensitive to noise near cutoff. To suppress that high-frequency noise, the Shepp–Logan filter integrates an additional sinc low-pass roll-off, $H(|w|) = |w|\\cdot|\\sin(\\pi w a)/(\\pi w a)|\\cdot\\text{rect}(2aw)$. More generally, clinical CT scanners offer selectable convolution kernels ranging from soft (low-pass smoothing for low-noise soft-tissue contrast) through standard to edge-accentuating (high-pass emphasis for fine structures at the cost of higher image noise).',
      keyTerms: [
        'distribution',
        'Sampling Theorem',
        'Ram-Lak',
        'Shepp-Logan',
        'noise',
        'aliasing',
      ],
    },
    {
      id: 'ex-fbp-computer-impl',
      question:
        'Describe how Filtered Backprojection is implemented numerically on a digital computer, including how discrete pixel grids avoid path-length errors.',
      sourceTag: '[L2B s34–s38]',
      oneSentence:
        'Digital FBP approximates the angular integral as $f(x,y) = \\frac{\\pi}{M}\\sum_{i=1}^M \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)$ and avoids ray-miss errors by tracing from each pixel center to the filtered projection and linearly interpolating between neighboring detector samples.',
      fiveLines:
        '1. For each of the $M$ acquired projection angles $\\Theta_i \\in [0, \\pi]$, filter the 1D projection $p_{\\Theta_i}(s)$ into $\\tilde{p}_{\\Theta_i}(s)$ via discrete convolution with $h(k)$ or 1D FFT multiplication.\n2. Approximate the continuous backprojection integral $\\int_0^\\pi \\tilde{p}_\\Theta(s)\\,d\\Theta$ by the finite sum $f(x,y) = \\frac{\\pi}{M}\\sum_{i=1}^M \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)$, where $\\pi/M \\approx d\\Theta$.\n3. Directly tracing discrete detector rays forward into the pixel grid is inaccurate because a backprojection beam rarely passes through the exact center of a pixel.\n4. Instead (pixel-driven backprojection), start from the **center of each pixel $(x, y)$** and move along the ray direction to compute its exact coordinate $s_0 = x\\cos\\Theta_i + y\\sin\\Theta_i$ on the filtered projection axis.\n5. Because $s_0$ usually falls between two discrete detector bins, apply **linear interpolation** between the two neighboring values of $\\tilde{p}_{\\Theta_i}$ and add the interpolated value to pixel $(x, y)$.',
      fullParagraph:
        'On a digital computer, Filtered Backprojection replaces the continuous Radon backprojection integral $\\int_0^\\pi \\tilde{p}_\\Theta(s)\\,d\\Theta$ with a finite summation over $M$ discrete projection angles: $f(x,y) = \\frac{\\pi}{M}\\sum_{i=1}^M \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)$, where $\\frac{\\pi}{M}$ approximates $d\\Theta$. Each raw projection is first filtered into $\\tilde{p}_{\\Theta_i}$ (via spatial convolution or 1D FFT filtering). A naive ray-driven implementation that smears discrete detector rays onto the pixel grid runs into geometric inaccuracies because backprojected beams do not consistently hit pixel centers and cross voxels with varying path lengths. The preferred pixel-driven implementation reverses the lookup: for every pixel center $(x, y)$ and angle $\\Theta_i$, it computes the exact detector position $s_0 = x\\cos\\Theta_i + y\\sin\\Theta_i$ where the ray through that pixel center strikes the filtered projection curve. Since $s_0$ generally lies between two discrete detector samples, linear interpolation between the two neighboring values of $\\tilde{p}_{\\Theta_i}$ supplies an accurate contribution to the pixel sum.',
      keyTerms: [
        'M',
        'pixel',
        'center',
        'linear interpolation',
        'x cos',
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-fbp-1',
      misconception:
        'Thinking you can backproject first and apply a 1D $|w|$ filter afterward interchangeably without changing the math.',
      correction:
        'In FBP, **1D** filtering is applied to each 1D projection $p_\\Theta(s)$ **before** backprojection (`[L2B s33]`). Filtering after backprojection would require a **2D** spatial/Fourier deconvolution of the $1/r$ blur (a different operation, often called backprojection-filtering).',
      sourceTag: '[L2B s33, s40–s44]',
    },
    {
      id: 'cm-fbp-2',
      misconception:
        'Claiming the $|w|$ ramp filter is added only to "sharpen edges artificially" like a photo filter.',
      correction:
        'The $|w|$ ramp filter is a mandatory mathematical factor coming directly from the **polar coordinate Jacobian** $du\\,dv = w\\,dw\\,d\\Theta$ in the exact analytical inversion of the 2D Fourier transform; without it, the reconstruction is mathematically wrong ($1/r$ blur).',
      sourceTag: '[L2B s28–s31, s43]',
    },
    {
      id: 'cm-fbp-3',
      misconception:
        'Assuming Ram-Lak is always better than Shepp–Logan or a soft kernel because it stays closer to ideal $|w|$.',
      correction:
        'Because $|w|$ is a high-pass filter, keeping full gain up to $w_{\\max}$ strongly magnifies high-frequency projection noise. Real clinical images often require Shepp–Logan or soft low-pass kernels to keep soft-tissue noise acceptable.',
      sourceTag: '[L2B s47–s52]',
    },
    {
      id: 'cm-fbp-4',
      misconception:
        'Forgetting that discrete detector spacing $\\Delta S$ caps frequency at $w_{\\max} = 1/(2\\Delta S)$ (Nyquist), not $1/\\Delta S$.',
      correction:
        'By the Sampling Theorem (`[L2B s47]`), the factor of $2$ in the denominator is essential: $w_{\\max} = \\frac{1}{2\\Delta S}$. Frequencies above $w_{\\max}$ cause aliasing (high noise and Moiré patterns).',
      sourceTag: '[L2B s47]',
    },
    {
      id: 'cm-fbp-5',
      misconception:
        'Confusing the discrete Ram-Lak and Shepp–Logan kernel zero-pattern at even indices $k \\neq 0$.',
      correction:
        'In the discrete Ram-Lak kernel $h_{\\text{RL}}(k)$, all non-zero **even** samples vanish ($0$), whereas in Shepp–Logan $h_{\\text{SL}}(k) = -\\frac{2}{\\pi^2 a^2 (4k^2-1)}$, every $k \\neq 0$ (both odd and even) is non-zero and negative.',
      sourceTag: '[L2B s50]',
    },
  ],
  quiz: [
    {
      id: 'q-fbp-1',
      topicId: 'filtered-backprojection-fbp',
      type: 'mcq',
      prompt:
        'In the analytical derivation of Filtered Backprojection, what mathematical step introduces the $|w|$ ramp factor?',
      options: [
        'Changing the 2D inverse Fourier integral from Cartesian $(u,v)$ to polar $(w,\\Theta)$ coordinates ($du\\,dv = w\\,dw\\,d\\Theta$) and folding $\\Theta \\in [0, 2\\pi]$ into $[0, \\pi]$',
        'Taking the logarithm of Lambert-Beer’s attenuation law',
        'Discretizing the object into $512 \\times 512$ square voxels',
        'Applying a mechanical Anti-Scatter Grid in front of the detector',
      ],
      correctIndex: 0,
      explanation:
        'Slides [L2B s28–s30] show that substituting $u = w\\cos\\Theta, v = w\\sin\\Theta$ brings in the Jacobian $w\\,dw\\,d\\Theta$, and folding $[\\pi, 2\\pi]$ to $w < 0$ turns $w$ into $|w|$.',
      sourceTag: '[L2B s28–s30]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-fbp-2',
      topicId: 'filtered-backprojection-fbp',
      type: 'fill-term',
      prompt:
        'What radial fall-off function characterizes the point image function (PBF) produced by simple unfiltered backprojection?',
      acceptedAnswers: ['1/r', '1 / r', 'one over r'],
      hint: 'Shown with a cone diagram on Lecture 2 Part 2 slide 43',
      explanation:
        'Slide [L2B s43] explicitly states: "Through simple back projection develops a point image function (PBF) in the form of $1/r$ → Blurring."',
      sourceTag: '[L2B s43]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-fbp-3',
      topicId: 'filtered-backprojection-fbp',
      type: 'true-false',
      prompt:
        'True or False: In FBP, filtering a projection in the Fourier domain via $P_\\Theta(w)|w|$ and convolving the spatial projection $p_\\Theta(s)$ with $h(s) = \\mathcal{F}^{-1}(|w|)$ are mathematically equivalent.',
      correctAnswer: true,
      justificationKey:
        'By the Convolution Theorem, multiplication in Fourier space $P_\\Theta(w) \\cdot \\mathcal{F}[h](w)$ equals spatial convolution $\\int p_\\Theta(s\')h(s-s\')\\,ds\'$.',
      explanation:
        'True. Slide [L2B s32] explicitly writes both equivalent expressions for the filtered projection $\\tilde{p}_\\Theta(s)$.',
      sourceTag: '[L2B s32–s33 · T1 p2]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-fbp-4',
      topicId: 'filtered-backprojection-fbp',
      type: 'order-steps',
      prompt:
        'Order the analytical derivation and execution stages of Filtered Backprojection from start to reconstructed image.',
      correctOrder: [
        'Start with Cartesian 2D inverse Fourier transform of F(u, v)',
        'Substitute polar coordinates (w, Θ) with Jacobian w dw dΘ and fold [0, 2π] to [0, π] yielding |w|',
        'Replace F(w cos Θ, w sin Θ) with 1D projection spectrum P_Θ(w) via Fourier-Slice Theorem',
        'Filter each 1D projection p_Θ(s) into p̃_Θ(s) using kernel h(s) (or |w| in 1D Fourier space)',
        'Backproject and sum p̃_Θ(x cos Θ + y sin Θ) over all angles Θ ∈ [0, π]',
      ],
      explanation:
        'This follows the exact lecture progression on slides [L2B s27–s34].',
      sourceTag: '[L2B s27–s34]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-fbp-5',
      topicId: 'filtered-backprojection-fbp',
      type: 'mcq',
      prompt:
        'Why does digital FBP start from each pixel center $(x,y)$, project onto the filtered projection axis $s$, and apply linear interpolation?',
      options: [
        'Because discrete backprojection rays rarely hit pixel centers exactly, and $s = x\\cos\\Theta_i + y\\sin\\Theta_i$ typically falls between sampled detector bins',
        'Because linear interpolation eliminates the need for the $|w|$ ramp filter',
        'Because pixel centers always have zero attenuation unless interpolated',
        'Because CT detectors only measure angles between $0^\\circ$ and $45^\\circ$',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L2B s38] ("Dealing with the path lenghtes") explains that starting at the pixel center, moving along the ray to the filtered projection plot, and linearly interpolating neighboring values solves ray-miss geometry.',
      sourceTag: '[L2B s37–s38]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-fbp-6',
      topicId: 'filtered-backprojection-fbp',
      type: 'mcq',
      prompt:
        'According to the Sampling Theorem on slide [L2B s47], what is the maximum measurable spatial frequency $w_{\\max}$ for detector pixel spacing $\\Delta S$?',
      options: [
        '$w_{\\max} = \\frac{1}{2\\Delta S}$',
        '$w_{\\max} = \\frac{1}{\\Delta S}$',
        '$w_{\\max} = 2\\Delta S$',
        '$w_{\\max} = \\frac{\\pi}{\\Delta S}$',
      ],
      correctIndex: 0,
      explanation:
        'Discrete detector spacing $\\Delta S$ restricts measurable frequencies to $w_{\\max} = 1/(2\\Delta S)$; higher frequencies fold back as aliasing.',
      sourceTag: '[L2B s47]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-fbp-7',
      topicId: 'filtered-backprojection-fbp',
      type: 'mcq',
      prompt:
        'Which two sources of high spatial frequencies above $w_{\\max}$ are explicitly cited in Lecture 2 as causes of aliasing (unexpected high noise and Moiré shapes)?',
      options: [
        'Measurement noise and the anti-scattering-raster',
        'Water attenuation and Hounsfield windowing',
        'Kaczmarz iterations and voxel cubicity',
        'Pair production and virtual colonoscopy',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L2B s47] explicitly lists "noise" and "Anti-scattering-raster" as the primary sources of frequencies above $w_{\\max} = 1/(2\\Delta S)$.',
      sourceTag: '[L2B s47]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-fbp-8',
      topicId: 'filtered-backprojection-fbp',
      type: 'true-false',
      prompt:
        'True or False: The ideal unbounded $|w|$ filter has a well-behaved ordinary spatial function $h(s) = \\mathcal{F}^{-1}(|w|)$ that can be implemented directly without frequency cutoff.',
      correctAnswer: false,
      justificationKey:
        'Slide [L2B s45] demonstrates via $\\lim_{\\varepsilon \\to 0} |w|e^{-\\varepsilon|w|}$ that $h = \\mathcal{F}^{-1}(|w|)$ is a distribution (not an ordinary function); cutting off $|w|$ at $f_{\\max}$ (Ram-Lak) is needed so $h$ exists as a well-defined function.',
      explanation:
        'False. Without band-limiting to $f_{\\max}$, $h = \\mathcal{F}^{-1}(|w|)$ is only a distribution with an infinitely tall, thin peak at $s = 0$.',
      sourceTag: '[L2B s45–s46]',
      bloomLevel: 'Analyze',
    },
    {
      id: 'q-fbp-9',
      topicId: 'filtered-backprojection-fbp',
      type: 'match-pairs',
      prompt:
        'Match each FBP filter or kernel from Lecture 2 Part 2 to its defining frequency or image property.',
      pairs: [
        { left: 'Ramachandran & Lakshminarayan', right: '|w|·rect(2aw); sharp cut-off at f_max, discrete h(k) = 0 for even k ≠ 0' },
        { left: 'Shepp–Logan filter', right: '|w|·|sin(πwa)/(πwa)|·rect(2aw); integrates sinc low-pass roll-off' },
        { left: 'Soft clinical kernel', right: 'Strong low-pass smoothing; lower noise, softer edges' },
        { left: 'Edge-accentuating kernel', right: 'High-pass emphasis; crisp fine edges, higher visible noise' },
      ],
      explanation:
        'Slides [L2B s46, s49–s52] define the mathematical forms of Ram-Lak and Shepp–Logan and demonstrate soft, standard, and edge-accentuating clinical reconstructions.',
      sourceTag: '[L2B s46, s49–s52]',
      bloomLevel: 'Analyze',
    },
    {
      id: 'q-fbp-10',
      topicId: 'filtered-backprojection-fbp',
      type: 'mcq',
      prompt:
        'A radiologist inspects a noisy brain CT scan where subtle low-contrast soft-tissue lesions are hard to see against background graininess. Which change of FBP convolution kernel $h(s)$ best addresses this?',
      options: [
        'Switch from an edge-accentuating (high-pass) kernel toward a soft (low-pass smoothing) kernel, accepting slightly softer edges for substantially lower noise',
        'Remove the frequency cutoff $f_{\\max}$ so $|w|$ extends to infinity',
        'Switch to unfiltered backprojection to eliminate all high-frequency noise',
        'Decrease the number of projection angles $M$ by a factor of 4',
      ],
      correctIndex: 0,
      explanation:
        'Slides [L2B s51–s52] demonstrate that low-pass smoothing ("soft" kernel) suppresses high-frequency noise amplified by $|w|$, improving low-contrast soft-tissue visibility at a modest trade-off in edge sharpness.',
      sourceTag: '[L2B s51–s52]',
      bloomLevel: 'Evaluate',
    },
  ],
  explainBack: [
    {
      id: 'eb-fbp-1',
      prompt:
        'Without looking at your notes, explain to a classmate how Filtered Backprojection solves BOTH the interpolation problem of Direct Fourier Reconstruction AND the $1/r$ blur of simple backprojection.',
      sourceTag: '[L2B s24–s33, s40–s44]',
      modelAnswer:
        'Direct Fourier Reconstruction fails with simple interpolation because radial polar lines in 2D Fourier space are sparse at high frequencies, causing artifacts when re-gridded to Cartesian coordinates for a 2D FFT. FBP avoids 2D Fourier interpolation by evaluating the 2D inverse Fourier transform analytically in polar coordinates $(w, \\Theta)$, which introduces the exact Jacobian factor $|w|$. By the Fourier-Slice and Convolution Theorems, multiplying each 1D projection spectrum by $|w|$ (or convolving $p_\\Theta(s)$ with $h(s)$) before backprojecting creates negative side-lobes that cancel the $1/r$ point image function (PBF) haze produced by simple unfiltered backprojection.',
      rubricPoints: [
        'Names polar-to-Cartesian interpolation artifacts (sparse high frequencies) as the flaw in Direct Fourier Reconstruction',
        'Explains that analytical polar substitution introduces the Jacobian weight $|w|$',
        'Links the Fourier-Slice Theorem and Convolution Theorem to 1D filtering before backprojection',
        'Explains that unfiltered backprojection causes a $1/r$ PBF blur, which negative filter side-lobes cancel',
      ],
    },
    {
      id: 'eb-fbp-2',
      prompt:
        'Walk through the chain from detector pixel spacing $\\Delta S$ to clinical kernel choice (Ram-Lak, Shepp–Logan, soft vs. edge-accentuating), highlighting the noise–resolution trade-off.',
      sourceTag: '[L2B s45–s52]',
      modelAnswer:
        'Ideal $|w|$ is unbounded so its inverse FT is only a distribution and would amplify high-frequency noise infinitely. Because detector pixels have finite spacing $\\Delta S$, the Sampling Theorem limits measurable frequencies to $w_{\\max} = 1/(2\\Delta S)$, while higher frequencies from noise or anti-scattering-rasters cause aliasing (high noise and Moiré patterns). Cutting off $|w|$ at $w_{\\max}$ yields the well-defined Ram-Lak filter ($|w|\\cdot\\text{rect}(2aw)$), which gives sharp edges but still boosts noise near cutoff. Multiplying by a sinc low-pass roll-off yields the Shepp–Logan filter, and more generally clinical soft (low-pass) vs. edge-accentuating (high-pass) kernels let the clinician trade spatial sharpness against noise suppression.',
      rubricPoints: [
        'States why ideal $\\mathcal{F}^{-1}(|w|)$ is a distribution requiring band-limiting',
        'Cites $w_{\\max} = 1/(2\\Delta S)$ and identifies noise + anti-scattering-raster as aliasing sources (Moiré)',
        'Contrasts Ram-Lak ($|w|\\cdot\\text{rect}$) vs. Shepp–Logan ($|w|\\cdot|\\text{sinc}|\\cdot\\text{rect}$)',
        'States the clinical soft (smoothing, low noise) vs. edge-accentuating (sharp, higher noise) trade-off',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L2B s45]',
      issue:
        'Slide prints the $\\varepsilon \\to 0$ ($s \\neq 0$) limit of $\\frac{\\varepsilon^2 - (2\\pi s)^2}{(\\varepsilon^2 + (2\\pi s)^2)^2}$ as `-1/2πs²`, whereas algebraically setting $\\varepsilon = 0$ yields $-\\frac{1}{4\\pi^2 s^2}$ (matching the $\\pi^2$ denominator in Ram-Lak on s50). Verify with lecturer.',
    },
    {
      sourceTag: '[L2B s34–s35]',
      issue:
        'Slide cross-reference reads "(→ slide #57)", which does not exist in this 52-slide deck (and slide number 48 is skipped between s47 and s49).',
    },
    {
      sourceTag: '[L2B s31–s32, s49, s51–s52]',
      issue:
        'Minor typographical slips on slides: "Fourier-Sclice-Theorem" & `ff(x,y)` (s31), `F[h(w)]` for `F[h](w)` (s32), "Shepp-Logan Filer" (s49), and "edges accentend" (s51–s52).',
    },
  ],
};
