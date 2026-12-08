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
    sourceLectures: ['L2B'],
    status: 'gold',
  },
  skimBox: {
    bullets: [
      {
        text: 'To avoid polar-to-Cartesian interpolation artifacts in Direct Fourier Reconstruction, **Filtered Backprojection (FBP)** evaluates the 2D inverse Fourier transform **analytically** in polar coordinates $(w, \\Theta)$, producing the Jacobian factor **$|w|$** (the ramp filter).',
        sourceTag: '[L2B s26–s31]',
      },
      {
        text: 'By the **Fourier-Slice Theorem** and **Convolution Theorem**, FBP consists of two steps for every angle $\\Theta \\in [0, \\pi]$: (1) filter each 1D projection $p_\\Theta(s)$ into $\\tilde{p}_\\Theta(s) = \\mathcal{F}^{-1}[P_\\Theta(w)|w|] = (p_\\Theta * h)(s)$, and (2) **backproject** $\\tilde{p}_\\Theta(x\\cos\\Theta + y\\sin\\Theta)$ across all angles.',
        sourceTag: '[L2B s31–s34]',
      },
      {
        text: 'Skipping filtering (**unfiltered backprojection**) smears every point object into a **$1/r$ point image function (PBF)**, causing severe blurring that destroys contrast and fine detail; filtering creates **negative side-lobes** that cancel out-of-object smear.',
        sourceTag: '[L2B s40–s44]',
      },
      {
        text: 'On a digital computer, the angular integral becomes $f(x,y) = \\frac{\\pi}{M}\\sum_{i=1}^{M} \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)$; because rays miss pixel centers, practical code traces from each **pixel center** along the ray to the filtered projection and uses **linear interpolation**.',
        sourceTag: '[L2B s37–s38]',
      },
      {
        text: 'Because ideal $h = \\mathcal{F}^{-1}(|w|)$ is a **distribution** (not a standard function) and detector spacing $\\Delta S$ limits frequency to **$w_{\\max} = \\frac{1}{2\\Delta S}$** (Sampling Theorem), real filters cut off $|w|$ at $w_{\\max}$ — yielding **Ramachandran & Lakshminarayan (Ram-Lak)** ($|w|\\cdot\\text{rect}(2aw)$).',
        sourceTag: '[L2B s45–s47, s50]',
      },
      {
        text: 'Because $|w|$ acts as a **high-pass filter**, it amplifies high-frequency noise (and aliasing/Moiré from noise or anti-scattering-rasters); combining $|w|$ with an additional low-pass roll-off yields **Shepp–Logan** ($|w|\\cdot\\left|\\frac{\\sin\\pi w a}{\\pi w a}\\right|\\text{rect}(2aw)$) and tunable clinical kernels (**soft** smoothing vs. **standard** vs. **edge-accentuating**).',
        sourceTag: '[L2B s47, s49–s52]',
      },
    ],
    mustRemember: [
      {
        text: 'The $|w|$ ramp filter is NOT an arbitrary heuristic: it arises mathematically from the polar Jacobian $du\\,dv = w\\,dw\\,d\\Theta$ after folding $\\Theta \\in [0, 2\\pi]$ into $\\Theta \\in [0, \\pi]$ with $w \\in (-\\infty, \\infty)$.',
        sourceTag: '[L2B s28–s30]',
      },
      {
        text: 'Unfiltered backprojection yields a **$1/r$ point image function (PBF)** blur; 1D filtering **before** backprojection adds negative side-lobes that cancel the blur outside the true object.',
        sourceTag: '[L2B s40–s44]',
      },
      {
        text: 'Kernel trade-off: **Ram-Lak** preserves sharpest edges but amplifies high-frequency noise; **Shepp–Logan** and **soft (low-pass)** kernels suppress noise and aliasing at the cost of slight edge softening.',
        sourceTag: '[L2B s46–s52]',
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
        heading: 'Why simple backprojection turns every bright dot into a $1/r$ fog',
        sourceTag: '[L2B s40–s44]',
        paragraphs: [
          'Imagine reconstructing a single bright point inside an otherwise empty circle. Each projection $p_\\Theta(s)$ contains one sharp positive spike at the position where the ray hits the dot. If you simply smear (backproject) each positive spike back along its ray without filtering, every ray deposits positive brightness not only at the true dot, but also across the empty space in front of and behind it.',
          'When you add rays from all angles $\\Theta \\in [0^\\circ, 180^\\circ]$, they pile up tallest at the center and fade gradually outward like a cone falling off as **$1/r$** — what the lecture calls the **point image function (PBF)** in the form of $1/r$. Because every point in a real organ carries this $1/r$ halo, overlapping halos blur edges and wash out soft-tissue contrast.',
          '**Filtered Backprojection** solves this before smearing even begins: filtering each 1D projection $p_\\Theta(s)$ with the $|w|$ ramp kernel turns a positive bump into a sharp central peak flanked by **negative troughs (side-lobes)**. When those filtered profiles are backprojected across all angles, the negative lobes from neighboring angles cancel the positive streaks everywhere outside the true object, leaving a crisp reconstruction.',
        ],
        keyTerms: [
          {
            term: 'Point Image Function (PBF)',
            germanTerm: 'Punktbildfunktion',
            note: 'The $1/r$ blurred impulse response created by unfiltered backprojection.',
          },
          {
            term: 'Negative Side-Lobes',
            note: 'Negative dips flanking each filtered projection peak that cancel out-of-object streaks during backprojection.',
          },
        ],
        examFocus:
          'If asked "Why do we need filtering in FBP?", always state BOTH cause and mechanism: (1) unfiltered backprojection yields a $1/r$ PBF blur that destroys contrast and fine structure, and (2) filtering introduces negative lobes (equivalently compensating radial low-frequency oversampling in Fourier space) so off-object smear cancels out.',
      },
      {
        heading: 'Why we solve the inverse 2D Fourier transform analytically instead of numerically',
        sourceTag: '[L2B s24, s26–s27]',
        paragraphs: [
          'By the Fourier-Slice Theorem, our measured projections fill 2D Fourier space along **radial spokes** (polar coordinates). Because all spokes pass through the origin $(u,v) = (0,0)$, low frequencies near the center are packed very tightly, while high frequencies far from the center are widely spaced.',
          'A standard 2D inverse FFT requires a square **Cartesian** grid. Converting sparse outer polar points onto a Cartesian grid using simple interpolation creates **strong reconstruction artifacts**. Rather than interpolating in 2D Fourier space, FBP rewrites the 2D inverse Fourier integral **analytically** in polar coordinates — and that exact change of variables automatically yields the clean, fast 1D-filter + backproject algorithm.',
        ],
      },
      {
        heading: 'Clinical intuition: Soft vs. Standard vs. Edge-Accentuating kernels',
        sourceTag: '[L2B s51–s52]',
        paragraphs: [
          'In clinical CT scanners, radiologists do not use a single fixed convolution kernel $h(s)$ for every organ. Because the ideal ramp filter $|w|$ boosts high spatial frequencies linearly, it sharpens anatomical boundaries **and** magnifies high-frequency measurement noise at the same time.',
        ],
        bullets: [
          '**Soft kernel (smoothing / low-pass filtering)**: Suppresses high spatial frequencies, producing low-noise, smooth images ideal for low-contrast soft tissues — at the expense of softer edges and reduced fine-detail separation.',
          '**Standard kernel**: Balances moderate edge sharpness against controlled noise for general diagnostic review.',
          '**Edge-accentuating kernel (high-pass filtering)**: Retains or boosts high frequencies so tiny holes, cortical bone, and fine edges stand out sharply — at the cost of visibly increased grainy noise in homogeneous regions.',
        ],
      },
    ],
    technical: [
      {
        heading: 'Step-by-step analytical derivation of Filtered Backprojection',
        sourceTag: '[L2B s27–s31]',
        paragraphs: [
          'Start from the exact 2D inverse Fourier transform in Cartesian frequency coordinates $(u, v)$ and transform it analytically so it consumes our radial Fourier-Slice data $P_\\Theta(w)$ directly:',
        ],
        steps: [
          '**Start with Cartesian 2D IFT**: $f(x,y) = \\int_{-\\infty}^{\\infty}\\int_{-\\infty}^{\\infty} F(u,v)e^{2\\pi i(ux + vy)}\\,du\\,dv$ `[L2B s27]`.',
          '**Substitute polar coordinates**: set $u = w\\cos\\Theta$ and $v = w\\sin\\Theta$ with area element (Jacobian) $du\\,dv = w\\,dw\\,d\\Theta$, where standard polar limits are $w \\in [0, \\infty)$ and $\\Theta \\in [0, 2\\pi]$ `[L2B s28]`.',
          '**Split the angular integral at $\\pi$**: divide $\\int_0^{2\\pi}$ into $\\int_0^\\pi + \\int_\\pi^{2\\pi}$. Shift the second integral by $\\Theta \\to \\Theta + \\pi$ and apply $\\cos(\\pi + t) = -\\cos t$ and $\\sin(\\pi + t) = -\\sin t$, which flips the signs of $(w\\cos\\Theta, w\\sin\\Theta)$ and the exponent `[L2B s29]`.',
          '**Change sign of radius ($w = -w\'$)**: substituting $w = -w\'$ transforms the second integral’s limits from $[0, \\infty)$ to $(-\\infty, 0]$ with weight $(-w\') = |w\'|$. Recombining both halves yields a single integral over $\\Theta \\in [0, \\pi]$ and $w \\in (-\\infty, \\infty)$ weighted by **$|w|$** `[L2B s30]`.',
          '**Substitute the Fourier-Slice Theorem and $s$**: replace $F(w\\cos\\Theta, w\\sin\\Theta)$ with $P_\\Theta(w)$ and define $s := x\\cos\\Theta + y\\sin\\Theta$. The inner $w$-integral becomes a **1D inverse Fourier transform** of $P_\\Theta(w)|w|$ evaluated at $s$ `[L2B s31]`.',
        ],
        formulas: [
          {
            label: 'Polar Substitution & Limit Folding [L2B s28–s30]',
            latex:
              'f(x,y) = \\int_{0}^{\\pi} \\int_{-\\infty}^{\\infty} F(w\\cos\\Theta, w\\sin\\Theta)\\, e^{2\\pi i w (x\\cos\\Theta + y\\sin\\Theta)} |w|\\,dw\\,d\\Theta',
          },
          {
            label: 'Exact FBP Formula via Fourier-Slice Theorem [L2B s31]',
            latex:
              'f(x,y) = \\int_{0}^{\\pi} \\left[ \\int_{-\\infty}^{\\infty} P_{\\Theta}(w)\\,|w|\\,e^{2\\pi i w s}\\,dw \\right] d\\Theta = \\int_{0}^{\\pi} \\mathcal{F}^{-1}\\!\\left[P_{\\Theta}(w)\\,|w|\\right] d\\Theta',
            caption: 'Evaluated at detector coordinate $s = x\\cos\\Theta + y\\sin\\Theta$ for each projection angle $\\Theta \\in [0, \\pi]$.',
          },
        ],
        checkWithLecturer:
          'Slide [L2B s31] contains two minor typographical slips: "Fourier-Sclice-Theorem" and `ff(x,y)` on line 3. The mathematics itself is exact.',
      },
      {
        heading: 'Equivalence of Fourier-domain filtering and spatial-domain convolution',
        sourceTag: '[L2B s32–s33]',
        paragraphs: [
          'Define the **filtered projection** $\\tilde{p}_\\Theta(s) := \\mathcal{F}^{-1}[P_\\Theta(w)|w|]$. By the Convolution Theorem from Tutorial 1, multiplying the 1D spectrum $P_\\Theta(w)$ by the transfer function $|w| = \\mathcal{F}[h](w)$ in Fourier space is mathematically identical to **convolving** the measured spatial projection $p_\\Theta(s)$ with the spatial filter kernel $h(s) = \\mathcal{F}^{-1}(|w|)$.',
        ],
        formulas: [
          {
            label: 'Spatial Convolution & Backprojection [L2B s32–s33]',
            latex:
              '\\tilde{p}_{\\Theta}(s) = \\mathcal{F}^{-1}\\!\\left[P_{\\Theta}(w)|w|\\right] = \\int_{-\\infty}^{\\infty} p_{\\Theta}(s\')\\,h(s - s\')\\,ds\', \\qquad f(x,y) = \\int_{0}^{\\pi} \\tilde{p}_{\\Theta}(s)\\,d\\Theta',
            caption: 'Where $h = \\mathcal{F}^{-1}(|w|) = \\int_{-\\infty}^{\\infty} |w| e^{2\\pi i w s}\\,dw$ is the filter kernel (transfer function inverse).',
          },
        ],
        bullets: [
          'Step 1 (Filtering): For every projection angle $\\Theta$, convolve $p_\\Theta(s)$ with kernel $h(s)$ (or multiply $P_\\Theta(w)$ by $H(w)$ in 1D FFT space and inverse-transform).',
          'Step 2 (Backprojection): Backproject the filtered projection $\\tilde{p}_\\Theta(s)$ along the parallel rays back into the $(x, y)$ image matrix.',
        ],
      },
      {
        heading: 'Practical & Computer Implementation: Ray Traversal and Linear Interpolation',
        sourceTag: '[L2B s34–s38]',
        paragraphs: [
          'Geometrically, finding the contribution of angle $\\Theta$ to image point $(x, y)$ means locating the unique parallel ray intersecting $(x, y)$, whose detector coordinate is $s_0 = x\\cos\\Theta + y\\sin\\Theta$, and adding $\\tilde{p}_\\Theta(s_0)$ into $f(x, y)$.',
          'In practice, two implementation details make digital FBP fast and accurate:',
        ],
        steps: [
          '**Projection-by-projection vs. Pixel-driven traversal**: Rather than recalculating geometry from scratch carelessly, we loop cleanly over all $M$ discrete projection angles $\\Theta_i$ (`dΘ ≈ π/M`), accumulating contributions across the image grid `[L2B s36–s37]`.',
          '**Discrete angular sum**: Replace the continuous integral $\\int_0^\\pi d\\Theta$ with the finite Riemann sum over $M$ measured projections `[L2B s37]`.',
          '**Dealing with path lengths via Pixel-Center Linear Interpolation**: A backprojected ray rarely hits the exact center of a discrete pixel. Therefore, digital FBP starts at the **center of each pixel $(x, y)$**, projects along the ray direction to hit coordinate $s = x\\cos\\Theta_i + y\\sin\\Theta_i$ on the discrete filtered projection plot, and **linearly interpolates** between the two neighboring sampled values of $\\tilde{p}_{\\Theta_i}$ `[L2B s38]`.',
        ],
        formulas: [
          {
            label: 'Discrete Computer Implementation of FBP [L2B s37]',
            latex:
              'f(x,y) = \\frac{\\pi}{M} \\sum_{i=1}^{M} \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)',
            caption: '$M$ = number of projections, $\\frac{\\pi}{M} \\approx d\\Theta$, with linear interpolation applied to evaluate $\\tilde{p}_{\\Theta_i}$ at non-integer detector positions.',
          },
        ],
        checkWithLecturer:
          'Slides [L2B s34–s35] contain a cross-reference "(→ slide #57)", which does not exist in this 52-slide deck (and slide number 48 is skipped between s47 and s49). Confirm with the lecturer whether an extra geometry slide was moved.',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Why ideal $h(s) = \\mathcal{F}^{-1}(|w|)$ is a distribution (not an ordinary function)',
        sourceTag: '[L2B s45]',
        paragraphs: [
          'Because $|w|$ grows unboundedly as $|w| \\to \\infty$, it is not absolutely integrable and its ordinary inverse Fourier integral diverges. To inspect its behavior, the lecture introduces an exponential damping factor $e^{-\\varepsilon |w|}$ and takes the limit $\\varepsilon \\to 0$:',
        ],
        formulas: [
          {
            label: 'Regularized Limit of the Ideal Ramp Kernel [L2B s45]',
            latex:
              '|w| \\to \\lim_{\\varepsilon \\to 0} |w|\\,e^{-\\varepsilon |w|}, \\qquad \\mathcal{F}^{-1}\\!\\left(|w|e^{-\\varepsilon |w|}\\right) = \\frac{\\varepsilon^2 - (2\\pi s)^2}{\\left(\\varepsilon^2 + (2\\pi s)^2\\right)^2}',
            caption: 'As $\\varepsilon \\to 0$: the central peak at $s = 0$ ($y_{\\max} = 1/\\varepsilon^2$) grows infinitely tall and thin while the zero-crossing $s_0 = \\varepsilon/(2\\pi) \\to 0$ and the wings stay negative for $s \\neq 0$ — proving $h$ is a **distribution**, not a regular function.',
          },
        ],
        checkWithLecturer:
          'Slide [L2B s45] prints the $\\varepsilon \\to 0$ ($s \\neq 0$) limit as `-1/2πs²`. Algebraically, setting $\\varepsilon = 0$ in $\\frac{\\varepsilon^2 - (2\\pi s)^2}{(\\varepsilon^2 + (2\\pi s)^2)^2}$ gives $\\frac{-(2\\pi s)^2}{(2\\pi s)^4} = -\\frac{1}{4\\pi^2 s^2}$ (which matches the $\\pi^2$ denominator in the Ram-Lak kernel on slide [L2B s50]). Check this factor with Prof. Rose before memorizing.',
      },
      {
        heading: 'Sampling Theorem, Aliasing (Moiré), and Noise Amplification',
        sourceTag: '[L2B s46–s47]',
        paragraphs: [
          'Real CT detectors sample projections $p_\\Theta(s)$ at discrete pixel positions separated by detector spacing $\\Delta S$ (also denoted $a$ in the kernel table on s50). By the **Sampling Theorem**, the maximum measurable spatial frequency is strictly band-limited to:',
        ],
        formulas: [
          {
            label: 'Nyquist / Maximum Measurable Frequency [L2B s47]',
            latex: 'w_{\\max} = \\frac{1}{2\\Delta S}',
            caption: '$\\Delta S$ = detector element spacing. Setting $|w| = 0$ for $|w| > w_{\\max}$ makes the inverse Fourier transform $h(s)$ exist as a well-defined function.',
          },
        ],
        bullets: [
          '**Sources of frequencies above $w_{\\max}$**: primarily **measurement noise** and the **anti-scattering-raster** `[L2B s47]`.',
          '**Aliasing effects**: unattenuated high frequencies fold back into the reconstructed spectrum as **unexpected high noise** and **Moiré shapes** (illustrated on s47 using a quantized cosine ring Fresnel zone plate).',
          '**Why anti-aliasing / low-pass windowing is needed**: multiplying by $|w|$ amplifies high-frequency noise linearly; folding $|w|$ with a low-pass roll-off suppresses both noise and aliasing.',
        ],
      },
      {
        heading: 'Exact Band-Limited Filter Kernels: Ram-Lak vs. Shepp–Logan',
        sourceTag: '[L2B s46, s49–s50]',
        paragraphs: [
          'Cutting off $|w|$ cleanly at $f_{\\max} = \\frac{1}{2a}$ yields the **Ramachandran & Lakshminarayan (Ram-Lak)** filter. Multiplying Ram-Lak by an additional low-pass sinc roll-off produces the **Shepp–Logan** filter. Below are the exact transfer functions $H(|w|)$, continuous spatial kernels $h(s)$, and discrete sampled kernels $h(k)$ copied verbatim from `[L2B s50]`:',
        ],
        formulas: [
          {
            label: 'Ramachandran & Lakshminarayan (Ram-Lak) Filter [L2B s50]',
            latex:
              'H_{\\text{RL}}(|w|) = |w|\\cdot\\operatorname{rect}(2aw), \\qquad h_{\\text{RL}}(s) = \\frac{1}{2a^2}\\left\\{\\frac{\\sin\\pi\\frac{s}{a}}{\\pi\\frac{s}{a}} + \\frac{\\cos\\pi\\frac{s}{a} - 1}{\\left(\\pi\\frac{s}{a}\\right)^2}\\right\\}',
          },
          {
            label: 'Ram-Lak Discrete Kernel h(k) [L2B s50]',
            latex:
              'h_{\\text{RL}}(k) = \\begin{cases} \\dfrac{1}{4a^2}, & k = 0 \\\\[6pt] 0, & k \\text{ even } (k \\neq 0) \\\\[6pt] -\\dfrac{1}{\\pi^2 a^2 k^2}, & k \\text{ odd} \\end{cases}',
            caption: 'Notice the sharp positive center at $k=0$, exact zeros at all non-zero even indices, and negative $1/k^2$ side-lobes at odd indices.',
          },
          {
            label: 'Shepp–Logan Filter & Discrete Kernel [L2B s50]',
            latex:
              'H_{\\text{SL}}(|w|) = |w|\\cdot\\left|\\frac{\\sin\\pi w a}{\\pi w a}\\right|\\operatorname{rect}(2aw), \\qquad h_{\\text{SL}}(k) = -\\frac{2}{\\pi^2 a^2}\\frac{1}{4k^2 - 1}',
            caption: 'Continuous spatial form on [L2B s50]: $h_{\\text{SL}}(s) = -\\frac{2}{\\pi^2 a^2}\\frac{1 - 2\\frac{s}{a}\\sin\\left(\\pi\\frac{s}{a}\\right)}{4\\left(\\frac{s}{a}\\right)^2 - 1}$. Note $h_{\\text{SL}}(0) = +\\frac{2}{\\pi^2 a^2} > 0$ and all $k \\neq 0$ are strictly negative.',
          },
        ],
        examFocus:
          'You rarely need to derive the closed-form $h(s)$ integrals from scratch in a theory exam, but you MUST know: (1) why cutting off at $w_{\\max}=1/(2\\Delta S)$ turns the distribution into a valid function, (2) the shape of $H(|w|)$ (sharp V for Ram-Lak vs. rolled-off bell-V for Shepp–Logan), and (3) how the negative spatial lobes cancel $1/r$ blur.',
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
      sourceTag: '[L2B s32–s33 · T1 p3]',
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
