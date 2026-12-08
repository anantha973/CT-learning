import type { TopicData } from '../../types/study';

export const topicRadonSinogramFourier: TopicData = {
  meta: {
    id: 'radon-sinogram-fourier',
    order: 7,
    title: 'Radon Transform, Sinogram & Fourier-Slice Theorem',
    shortTitle: 'Radon, Sinogram & Fourier-Slice',
    goal: 'Master Radon’s 1917 discovery, Hessian normal form, Sinogram construction, the Dirac-delta proof of the Fourier-Slice Theorem, and why Direct Fourier Reconstruction suffers polar-to-Cartesian artifacts.',
    skimMinutes: 6,
    deepMinutes: 40,
    importance: 3,
    accent: 'violet',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['attenuation-lambert-beer', 'math-foundations-inverse'],
    sourceLectures: ['L2B s1–s26'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: '**Radon (1917)**: Any integrable 2D object $f(x,y)$ is exactly determined by an infinite number of its definite line integrals; finite $N_p$ rays yield an approximation.',
        sourceTag: '[L2B s5–s6]',
      },
      {
        text: '**Hessian normal form**: $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$ indexes every 2D line uniquely once over $\\Theta \\in [0^\\circ, 180^\\circ]$ and $s \\in (-\\infty, \\infty)$, giving Dirac-delta Radon integral $p(\\Theta,s) = \\iint f(x,y)\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy$.',
        sourceTag: '[L2B s7–s8, s18]',
      },
      {
        text: '**Sinogram**: Plotting $p(\\Theta, s)$ over $\\Theta \\in [0^\\circ, 180^\\circ]$; a fixed-$\\Theta$ line is a projection $p_\\Theta(s)$, and an off-center circular ball traces a sine wave $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$.',
        sourceTag: '[L2B s10–s16]',
      },
      {
        text: '**Fourier-Slice Theorem**: The 1D FT of projection $p(\\Theta, s)$ w.r.t. $s$ equals a radial slice through the origin of 2D FT $F(u,v)$: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$.',
        sourceTag: '[L2B s17–s23]',
      },
      {
        text: '**Direct Fourier Reconstruction pitfall**: Polar radial spokes densely sample low frequencies near the origin yet sparsely sample outer high frequencies; naive Cartesian interpolation for 2D IFFT causes **strong artifacts** (remedies: **Linogram method** or **analytical polar FBP**).',
        sourceTag: '[L2B s24–s26]',
      },
    ],
    mustRemember: [
      {
        text: 'Hessian line $x\\cos\\Theta + y\\sin\\Theta = s$ over $\\Theta \\in [0^\\circ, 180^\\circ]$ counts every parallel ray once without 360° duplication.',
        sourceTag: '[L2B s7–s8, s18]',
      },
      {
        text: 'Fourier-Slice Theorem: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ — proved directly via the Dirac delta sifting property.',
        sourceTag: '[L2B s18–s19]',
      },
      {
        text: 'Direct 2D IFFT fails numerically because polar spokes leave outer high frequencies sparse, making simple polar-to-Cartesian interpolation artifact-prone.',
        sourceTag: '[L2B s24, s26]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-radon-1917',
      topicId: 'radon-sinogram-fourier',
      name: 'Radon’s 1917 Discovery & Line Integrals',
      germanTerm: 'Radon-Transformation (1917)',
      definition:
        'Johann Radon proved in 1917 that any integrable 2D function $f(x,y)$ is uniquely determined by an infinite set of definite line integrals $l_i = \\int f(x(l), y(l))\\,dl$; a finite set $N_p$ yields an approximate estimate.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L2B s5–s6]'],
    },
    {
      id: 'c-hessian-normal',
      topicId: 'radon-sinogram-fourier',
      name: 'Hessian Normal Form & Parallel-Ray Ordering',
      germanTerm: 'Hessesche Normalform',
      definition:
        'Parameterizes every 2D ray uniquely once by unit normal $\\vec{e}=(\\cos\\Theta, \\sin\\Theta)$ and signed distance $s$ via $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$ over $\\Theta \\in [0^\\circ, 180^\\circ]$.',
      prerequisiteIds: ['c-radon-1917'],
      sourceTags: ['[L2B s7–s8, s18]'],
    },
    {
      id: 'c-sinogram',
      topicId: 'radon-sinogram-fourier',
      name: 'Projection p_Θ(s) & Sinogram Representation',
      germanTerm: 'Projektion & Sinogramm',
      definition:
        'A projection $p_\\Theta(s)$ collects all parallel line integrals at fixed $\\Theta$; plotting $p(\\Theta, s)$ over $[0^\\circ, 180^\\circ]$ produces the Sinogram, where every off-center object traces a sinusoidal curve.',
      prerequisiteIds: ['c-hessian-normal'],
      sourceTags: ['[L2B s9–s16]'],
    },
    {
      id: 'c-fourier-slice-theorem',
      topicId: 'radon-sinogram-fourier',
      name: 'Fourier-Slice Theorem (Central Slice Theorem)',
      germanTerm: 'Fourier-Slice-Theorem / Zentralschnitt-Theorem',
      definition:
        'Proves that the 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$ equals the 2D Fourier transform $F(u,v)$ along a central radial line at angle $\\Theta$: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$.',
      prerequisiteIds: ['c-sinogram', 'c-fourier-convolution'],
      sourceTags: ['[L2B s17–s23]'],
    },
    {
      id: 'c-direct-fourier-recon',
      topicId: 'radon-sinogram-fourier',
      name: 'Direct Fourier Reconstruction & Polar-to-Cartesian Artifacts',
      germanTerm: 'Direkte Fourier-Rekonstruktion & Linogramm-Verfahren',
      definition:
        'Filling $F(u,v)$ on polar radial spokes oversamples low frequencies near the origin and undersamples outer high frequencies, so simple Cartesian interpolation for 2D IFFT creates strong artifacts.',
      prerequisiteIds: ['c-fourier-slice-theorem'],
      sourceTags: ['[L2B s24–s26]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'From Rotating X-Ray Shadows to Spokes of a 2D Frequency Wheel',
        paragraphs: [
          'In 1917, mathematician **Johann Radon** proved that if you know the sum of a 2D image along every straight line cutting through it, the original image is uniquely determined [L2B s5–s6].',
          'To avoid counting identical rays twice, we group rays into parallel bundles at each angle $\\Theta \\in [0^\\circ, 180^\\circ]$ (angles beyond $180^\\circ$ simply trace the same lines backwards) and stack those profiles into a **Sinogram** — named because any off-center ball or bone traces a clean sine wave as the tube rotates [L2B s7–s15].',
          'The **Fourier-Slice Theorem** delivers the breakthrough: take the 1D Fourier transform of a single projection $p_\\Theta(s)$, and you get the exact radial spoke slicing through the origin of the object’s 2D Fourier plane $F(u,v)$ at angle $\\Theta$ [L2B s20–s23].',
        ],
        examFocus:
          'Like spokes on a bicycle wheel, radial Fourier lines crowd densely at the center (low spatial frequencies) and spread wide apart at the rim (high spatial frequencies). Guessing Cartesian FFT grid points across those wide outer gaps produces strong image artifacts [L2B s24, s26].',
        sourceTag: '[L2B s5–s26]',
      },
    ],
    technical: [
      {
        heading: 'Hessian Normal Form & Dirac-Delta Radon Transform',
        paragraphs: [
          'Every straight line in 2D is indexed once by unit normal $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$ ($|\\vec{e}|=1$) at angle $\\Theta \\in [0^\\circ, 180^\\circ]$ and signed perpendicular distance $s \\in (-\\infty, \\infty)$. Every point $(x,y)$ on that line obeys $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$, allowing the Radon integral to be written over the full 2D plane via the Dirac delta:',
        ],
        formulas: [
          {
            label: 'Radon Transform in Hessian / Dirac-Delta Form',
            latex:
              'p(\\Theta, s) = \\int_{\\vec{r}\\,|\\,\\vec{r}\\cdot\\vec{e}=s} f(x,y)\\,d\\vec{r} = \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy',
            caption: 'A fixed Θ slice is one parallel-ray projection p_Θ(s); plotting all Θ ∈ [0°, 180°] forms the Sinogram [L2B s7–s10, s18].',
          },
        ],
        sourceTag: '[L2B s7–s10, s18]',
      },
      {
        heading: 'Special-Case (Θ = 0) & General Dirac-Delta Proof of FST',
        paragraphs: [
          '**Intuitive special case ($\\Theta = 0$, `L2B s17`)**: $p_0(x) = \\int_{-\\infty}^{\\infty} f(x,y)\\,dy \\implies P_0(u) = \\iint f(x,y)e^{-2\\pi i(ux+vy)}\\big|_{v=0}\\,dy\\,dx = F(u, 0)$. By rotational invariance of the coordinate system, the same relation holds for all $\\Theta > 0$ [L2B s17, s21].',
          '**General proof (`L2B s18–s19`)**: Take the 1D Fourier transform of $p(\\Theta, s)$ with respect to $s$ and apply the Dirac-delta sifting property to collapse the $ds$ integral:',
        ],
        formulas: [
          {
            label: 'Step 1 — 1D FT w.r.t. s & Sifting',
            latex:
              'P(\\Theta, \\omega) = \\int_{-\\infty}^{\\infty} \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,e^{-2\\pi i\\omega s}\\,dx\\,dy\\,ds = \\iint_{-\\infty}^{\\infty} f(x,y)\\,e^{-2\\pi i\\omega(x\\cos\\Theta + y\\sin\\Theta)}\\,dx\\,dy',
          },
          {
            label: 'Step 2 — Identification with 2D FT F(u,v)',
            latex:
              'P(\\Theta, \\omega) = \\left.\\iint_{-\\infty}^{\\infty} f(x,y)\\,e^{-2\\pi i(ux+vy)}\\,dx\\,dy\\right|_{u = \\omega\\cos\\Theta,\\; v = \\omega\\sin\\Theta} = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)',
          },
        ],
        sourceTag: '[L2B s17–s23]',
      },
      {
        heading: 'Direct Fourier Reconstruction (Solution 1) & Its Limitation',
        steps: [
          'Acquire all parallel-beam projections $p_\\Theta(s)$ for $\\Theta \\in [0^\\circ, 180^\\circ]$ [L2B s24].',
          'Compute all 1D Fourier transforms $P_\\Theta(w)$ [L2B s24].',
          'Insert values into 2D Fourier matrix $F(u,v)$ at polar coordinates $u = w\\cos\\Theta,\\; v = w\\sin\\Theta$ [L2B s24].',
          'Convert polar samples to a Cartesian grid and run inverse 2D FFT to recover $f(x,y)$ [L2B s24].',
        ],
        bullets: [
          '**Why simple interpolation fails (`L2B s24, s26`)**: Polar spokes sample low frequencies densely near the origin yet sample outer high frequencies very sparsely; naive Cartesian interpolation creates **strong artifacts**.',
          '**Two clean remedies (`L2B s26–s27`)**: Either use the rigorous **Linogram method** in Fourier space, or solve the inverse 2D Fourier transform **analytically in polar coordinates** — yielding **Filtered Backprojection (FBP)**!',
        ],
        sourceTag: '[L2B s24–s26]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Exam-Critical Checklist & Sinogram Signatures',
        bullets: [
          '**Why $\\Theta \\in [0^\\circ, 180^\\circ]$ only**: Parallel rays at $\\Theta + 180^\\circ$ travel backwards along identical lines ($p(\\Theta + \\pi, -s) = p(\\Theta, s)$) [L2B s8, s10].',
          '**Sinogram visual cues (`L2B s14–s16`)**: Centered ball $\\to$ flat line $s=0$; off-center ball $\\to$ single sine wave $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$; two circular bones (`s15`) $\\to$ two crossing sinusoidal ribbons; head CT (`s16`) $\\to$ dense superposition of sinusoids.',
          '**Direct Fourier vs. FBP bridge (`L2B s26–s27`)**: Always contrast dense origin (low $\\omega$) vs. sparse outer region (high $\\omega$) and name both the **Linogram method** and **analytical polar FBP**.',
        ],
        checkWithLecturer:
          'Minor slide typography on L2B s8 (`∀ Θ ∋ [0..180°]` instead of `∈`) and L2B s19 (stray `]` after `P(Θ, ω)` inside the red highlight box).',
        sourceTag: '[L2B s8, s14–s26]',
      },
    ],
  },
  compareTables: [
    {
      title: 'Direct Fourier Reconstruction (Solution 1) vs. Analytical FBP',
      columns: ['Direct Fourier Reconstruction (Solution 1)', 'Analytical FBP (Topic 8)'],
      rows: [
        {
          criterion: 'Theoretical foundation',
          values: ['Fourier-Slice Theorem P(Θ,ω) = F(ω cos Θ, ω sin Θ)', 'Same FST + analytical polar substitution in 2D IFT'],
          sourceTag: '[L2B s24, s27]',
        },
        {
          criterion: 'Polar-to-Cartesian step',
          values: ['Numerical interpolation in 2D Fourier plane F(u,v)', 'Avoided completely via analytical Jacobian |w| dw dΘ'],
          sourceTag: '[L2B s24–s28]',
        },
        {
          criterion: 'High-frequency quality',
          values: ['Poor with simple interpolation (sparse outer spokes → artifacts)', 'Sharp analytical ramp |w| + spatial backprojection'],
          sourceTag: '[L2B s26, s31]',
        },
        {
          criterion: 'Practical remedies',
          values: ['Linogram method', 'Band-limited Ram-Lak / Shepp-Logan filters'],
          sourceTag: '[L2B s26, s46–s50]',
        },
      ],
    },
    {
      title: 'Object Features and Their Sinogram Signatures',
      columns: ['Trace in Sinogram p(Θ, s)', 'Exact Formula'],
      rows: [
        {
          criterion: 'Ball at origin (0, 0)',
          values: ['Flat horizontal line at s = 0 across all Θ', 's(Θ) = 0'],
          sourceTag: '[L2B s10, s14]',
        },
        {
          criterion: 'Off-center ball at (x₀, y₀)',
          values: ['Single sinusoidal wave of amplitude √(x₀² + y₀²)', 's(Θ) = x₀ cos Θ + y₀ sin Θ'],
          sourceTag: '[L2B s14, s18]',
        },
        {
          criterion: 'Two circular bones',
          values: ['Two intersecting bright sinusoidal ribbons', 'Linear superposition of both traces'],
          sourceTag: '[L2B s15]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'eq-fst-proof',
      question:
        'State and prove the Fourier-Slice Theorem for an arbitrary projection angle Θ using the Hessian normal form and Dirac delta function.',
      sourceTag: '[L2B s18–s19]',
      keyTerms: ['x cos Θ + y sin Θ = s', 'Dirac delta', '1D FT w.r.t. s', 'sifting property', 'P(Θ, ω) = F(ω cos Θ, ω sin Θ)'],
      oneSentence:
        'Writing the Radon transform with δ(x cos Θ + y sin Θ − s) and taking its 1D Fourier transform over s collapses the delta to yield P(Θ, ω) = F(ω cos Θ, ω sin Θ), proving that each 1D projection spectrum is a central radial slice of the 2D object spectrum [L2B s18–s19].',
      fiveLines:
        '1. In Hessian normal form, all points (x,y) on ray (Θ, s) satisfy x cos Θ + y sin Θ = s.\n2. Using the Dirac delta, p(Θ, s) = ∬ f(x,y) δ(x cos Θ + y sin Θ − s) dx dy.\n3. Take the 1D FT w.r.t. s: P(Θ, ω) = ∫ ∬ f(x,y) δ(x cos Θ + y sin Θ − s) e^{−2πiωs} dx dy ds.\n4. Integrate over s using the delta sifting property: P(Θ, ω) = ∬ f(x,y) e^{−2πiω(x cos Θ + y sin Θ)} dx dy.\n5. Compare with 2D FT F(u,v) at u = ω cos Θ, v = ω sin Θ to obtain P(Θ, ω) = F(ω cos Θ, ω sin Θ) [L2B s18–s19].',
      fullParagraph:
        'To prove the Fourier-Slice Theorem for any angle Θ, express the ray at signed distance s and normal angle Θ in Hessian normal form as x cos Θ + y sin Θ = s [L2B s18]. The Radon projection is then written over the entire 2D plane via the Dirac delta: p(Θ, s) = ∬_{-∞}^{∞} f(x,y) δ(x cos Θ + y sin Θ − s) dx dy [L2B s18]. Taking the 1D Fourier transform with respect to s and integrating over s first uses the delta sifting property to substitute s = x cos Θ + y sin Θ into the exponential, yielding P(Θ, ω) = ∬_{-∞}^{∞} f(x,y) e^{−2πiω(x cos Θ + y sin Θ)} dx dy [L2B s19]. Recognizing this integral as the 2D Fourier transform F(u,v) evaluated at (u, v) = (ω cos Θ, ω sin Θ) establishes P(Θ, ω) = F(ω cos Θ, ω sin Θ): the 1D Fourier transform of a projection at angle Θ equals the 2D Fourier transform of the object along the radial line through the origin at angle Θ [L2B s19, s23].',
    },
    {
      id: 'eq-direct-fourier-fail',
      question:
        'Outline the steps of Direct Fourier Reconstruction (Solution 1) and explain why naive numerical implementation causes strong image artifacts.',
      sourceTag: '[L2B s24–s26]',
      keyTerms: ['1D FT P_Θ(w)', 'polar coordinates u = w cos Θ, v = w sin Θ', 'dense low frequencies', 'sparse high frequencies', 'Cartesian grid for 2D IFFT', 'interpolation artifacts', 'Linogram / analytical FBP'],
      oneSentence:
        'Direct Fourier Reconstruction inserts 1D projection spectra along polar spokes u = w cos Θ, v = w sin Θ and applies a 2D IFFT, but because radial spokes sample outer high frequencies very sparsely, naive interpolation onto a Cartesian grid causes strong artifacts [L2B s24–s26].',
      fiveLines:
        '1. Compute the 1D FT P_Θ(w) of every projection p_Θ(s) for Θ ∈ [0°, 180°].\n2. Place those values into 2D Fourier space F(u,v) along polar radial spokes u = w cos Θ, v = w sin Θ.\n3. Fast 2D inverse FFT requires samples on a uniform Cartesian grid rather than polar spokes.\n4. Polar spokes are very dense near the origin (low frequencies well sampled) but very sparse in outer regions (high frequencies poorly sampled).\n5. Simple polar-to-Cartesian interpolation therefore creates strong artifacts, motivating either the Linogram method or analytical polar FBP [L2B s24–s26].',
      fullParagraph:
        'By the Fourier-Slice Theorem, Direct Fourier Reconstruction (Solution 1) computes each 1D Fourier transform P_Θ(w) for Θ ∈ [0°, 180°], maps them into F(u,v) at polar positions u = w cos Θ and v = w sin Θ, and applies an inverse 2D Fourier transform to recover f(x,y) [L2B s24]. While theoretically elegant, its direct numerical implementation hits a severe geometric obstacle: measured Fourier data lie exclusively on radial polar spokes, packed densely near the origin (low spatial frequencies well defined) yet fanning out sparsely at larger radii (high spatial frequencies poorly sampled) [L2B s26]. Because a fast 2D IFFT demands a Cartesian grid, converting polar samples via simple interpolation introduces strong artifacts [L2B s24, s26]. Avoiding these requires either the specialized Linogram method or analytical polar evaluation of the inverse 2D FT — yielding Filtered Backprojection [L2B s26–s27].',
    },
    {
      id: 'eq-radon-hessian-sinogram',
      question:
        'Why do we use Hessian normal form instead of arbitrary lines for the Radon transform, why does Θ span only [0°, 180°], and why is the resulting plot called a Sinogram?',
      sourceTag: '[L2B s7–s14]',
      keyTerms: ['unique ordering / no duplicate lines', 'e·r = s', 'parallel rays for fixed Θ', '0° to 180°', 'sinusoidal curve'],
      oneSentence:
        'Hessian normal form r·e = s uniquely indexes every 2D line once (grouping parallel rays at fixed Θ over [0°, 180°] without 360° duplication), and plotting p(Θ, s) is called a Sinogram because every off-center point traces a sine wave s(Θ) = x₀ cos Θ + y₀ sin Θ [L2B s7–s14].',
      fiveLines:
        '1. Integrating along arbitrary lines through all points risks counting identical lines repeatedly.\n2. Hessian normal form specifies each line uniquely by unit normal e = (cos Θ, sin Θ) and signed distance s via x cos Θ + y sin Θ = s.\n3. Fixing Θ produces a bundle of parallel rays forming one projection p_Θ(s).\n4. Spanning Θ ∈ [0°, 180°] and s ∈ (−∞, ∞) covers every 2D line once (angles 180°–360° repeat the same lines in reverse).\n5. Plotting p(Θ, s) is called a Sinogram because an off-center object at (x₀, y₀) traces a sinusoidal curve s(Θ) = x₀ cos Θ + y₀ sin Θ [L2B s7–s14].',
      fullParagraph:
        'A naive attempt to integrate over arbitrary lines through every point in 2D risks integrating identical lines multiple times [L2B s7]. Hessian normal form solves this by specifying each line with a unit vector e = (cos Θ, sin Θ) and signed perpendicular distance s so that r·e = x cos Θ + y sin Θ = s [L2B s7–s8, s18]. For any fixed angle Θ, varying s generates a complete bundle of parallel rays — forming one projection p_Θ(s) matching translate-rotate parallel-beam scans [L2B s7, s9–s10]. Letting Θ span [0°, 180°] and s span (−∞, ∞) covers every 2D line exactly once, since angles beyond 180° merely traverse the same parallel rays in reverse [L2B s8, s10]. Plotting p(Θ, s) is called a Sinogram because any off-center point or circular ball at (x₀, y₀) projects onto s(Θ) = x₀ cos Θ + y₀ sin Θ, tracing a clean sinusoidal curve across the diagram [L2B s10, s14].',
    },
  ],
  commonMistakes: [
    {
      id: 'cm-t7-360',
      misconception: 'Thinking a parallel-beam Sinogram needs Θ ∈ [0°, 360°] to cover all 2D lines.',
      correction:
        'For parallel rays, Θ ∈ [0°, 180°] with signed s ∈ (−∞, ∞) already covers every 2D line once; adding 180° reverses the ray along the same line [L2B s8, s10].',
      sourceTag: '[L2B s8, s10]',
    },
    {
      id: 'cm-t7-polar',
      misconception: 'Reversing polar sampling density ("high frequencies are dense near the origin").',
      correction:
        'The origin (0, 0) is DC / LOW spatial frequency (densely sampled by all radial spokes); outer radii are HIGH spatial frequencies (sparsely sampled) [L2B s26].',
      sourceTag: '[L2B s26]',
    },
    {
      id: 'cm-t7-sino-vs-ft',
      misconception: 'Confusing the Sinogram p(Θ, s) with the 2D Fourier transform F(u,v).',
      correction:
        'The Sinogram p(Θ, s) is in spatial Radon space; taking the 1D FT along s for each Θ maps each projection onto a radial slice of 2D Fourier space F(u,v) [L2B s10, s19–s22].',
      sourceTag: '[L2B s10, s19–s22]',
    },
    {
      id: 'cm-t7-theta0',
      misconception: 'Claiming the Fourier-Slice Theorem only holds at Θ = 0°.',
      correction:
        'Slide 17 starts with Θ = 0° (P₀(u) = F(u,0)) for clarity, then proves via rotational symmetry and the general Dirac-delta proof (s18–s19) that P(Θ,ω) = F(ω cos Θ, ω sin Θ) holds for EVERY Θ.',
      sourceTag: '[L2B s17–s19]',
    },
  ],
  quiz: [
    {
      id: 'q-t7-radon-year',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Remember',
      prompt: 'According to Johann Radon’s 1917 theorem (`L2B s5–s6`), under what condition can a 2D integrable object distribution $f(x,y)$ be determined *exactly*?',
      options: [
        'From a single projection at $\\Theta = 0^\\circ$',
        'From an infinite number of its definite line integrals within its domain',
        'Only if $f(x,y)$ is constant everywhere',
        'Only if the scanner uses conical beams',
      ],
      correctIndex: 1,
      explanation:
        'Radon (1917) proved that $f(x,y)$ is exactly determined by an infinite number of its definite line integrals; finite $N_p$ measurements yield an approximation [L2B s5–s6].',
      sourceTag: '[L2B s5–s6]',
    },
    {
      id: 'q-t7-hessian-eq',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Remember',
      prompt: 'Which equation expresses a straight ray at normal angle $\\Theta$ and signed distance $s$ from the origin in Hessian normal form?',
      options: [
        '$x\\sin\\Theta - y\\cos\\Theta = s$',
        '$x\\cos\\Theta + y\\sin\\Theta = s$',
        '$x^2 + y^2 = s^2$',
        '$x\\tan\\Theta + y = s$',
      ],
      correctIndex: 1,
      explanation:
        'With unit normal $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$ and $\\vec{r} = (x,y)$, $\\vec{r}\\cdot\\vec{e} = s$ gives $x\\cos\\Theta + y\\sin\\Theta = s$ [L2B s7, s18].',
      sourceTag: '[L2B s7, s18]',
    },
    {
      id: 'q-t7-sinogram-ball',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Apply',
      prompt: 'What shape does a single small circular ball located off-center at $(x_0, y_0) \\neq (0,0)$ trace in the Sinogram $p(\\Theta, s)$ over $\\Theta \\in [0^\\circ, 180^\\circ]$?',
      options: [
        'A single isolated dot',
        'A horizontal straight line at $s = 0$',
        'A smooth sinusoidal curve $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$',
        'A circle centered at $(90^\\circ, 0)$',
      ],
      correctIndex: 2,
      explanation:
        'As $\\Theta$ rotates from $0^\\circ$ to $180^\\circ$, the projected offset follows $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$, giving the Sinogram its name [L2B s10, s14].',
      sourceTag: '[L2B s10, s14]',
    },
    {
      id: 'q-t7-fst-identity',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Understand',
      prompt: 'What does the Fourier-Slice Theorem state for the 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$?',
      options: [
        '$P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ — a radial line through the origin of 2D FT $F(u,v)$',
        '$P(\\Theta, \\omega) = F(\\omega, \\Theta)$ — a Cartesian row of $F(u,v)$',
        '$P(\\Theta, \\omega) = \\frac{1}{|\\omega|} F(0, 0)$',
        '$P(\\Theta, \\omega) = f(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ in spatial coordinates',
      ],
      correctIndex: 0,
      explanation:
        'The Dirac-delta proof on Slide 19 shows $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$, filling out a radial spoke through the origin of $F(u,v)$ at angle $\\Theta$ [L2B s19, s23].',
      sourceTag: '[L2B s19, s23]',
    },
    {
      id: 'q-t7-linogram-term',
      topicId: 'radon-sinogram-fourier',
      type: 'fill-term',
      bloomLevel: 'Remember',
      prompt: 'Slide `L2B s26` notes that the correct Fourier-space coordinate-conversion procedure (avoiding simple-interpolation artifacts) leads to the so-called _______ method. (One word)',
      acceptedAnswers: ['linogram', 'linogram method'],
      hint: 'Starts with L; combines line + gram.',
      explanation:
        'Slide `L2B s26` explicitly names the Linogram method as the rigorous Fourier-space resampling approach before introducing analytical polar evaluation (FBP).',
      sourceTag: '[L2B s26]',
    },
    {
      id: 'q-t7-polar-density-tf',
      topicId: 'radon-sinogram-fourier',
      type: 'true-false',
      bloomLevel: 'Understand',
      prompt: 'When filling 2D Fourier space $F(u,v)$ via radial spokes in Direct Fourier Reconstruction, high spatial frequencies in the outer region are densely sampled while low frequencies near the origin are sparse.',
      correctAnswer: false,
      justificationKey: 'low frequencies near the origin are densely sampled while outer high frequencies are sparse',
      explanation:
        'False — it is the exact opposite! Radial spokes converge densely near the origin (low spatial frequencies) and spread sparsely in outer regions (high spatial frequencies) [L2B s26].',
      sourceTag: '[L2B s26]',
    },
    {
      id: 'q-t7-match',
      topicId: 'radon-sinogram-fourier',
      type: 'match-pairs',
      bloomLevel: 'Understand',
      prompt: 'Match each analytical CT concept to its exact Slide `L2B s5–s26` role.',
      pairs: [
        { left: 'Projection p_Θ(s) (fixed Θ)', right: 'One column of the Sinogram across variable distance s' },
        { left: 'Dirac delta δ(x cos Θ + y sin Θ − s)', right: 'Turns line integral into 2D integral for the FST proof' },
        { left: 'Origin of 2D Fourier space F(0,0)', right: 'Densely sampled low-frequency region where all spokes cross' },
        { left: 'Simple polar-to-Cartesian interpolation', right: 'Causes strong reconstruction artifacts in Direct 2D IFFT' },
      ],
      explanation:
        'Matches Lecture 2 Part B slides s10 (projection), s18–s19 (Dirac delta proof), and s24–s26 (polar sampling & interpolation artifacts).',
      sourceTag: '[L2B s10, s18–s26]',
    },
    {
      id: 'q-t7-order-fst',
      topicId: 'radon-sinogram-fourier',
      type: 'order-steps',
      bloomLevel: 'Apply',
      prompt: 'Order the steps of Direct Fourier Reconstruction (Solution 1 on Slide `L2B s24`).',
      correctOrder: [
        'Measure parallel-beam projections p_Θ(s) for all Θ ∈ [0°, 180°]',
        'Compute the 1D Fourier transform P_Θ(w) of each projection',
        'Insert P_Θ(w) into 2D Fourier matrix F(u,v) at polar coordinates u = w cos Θ, v = w sin Θ',
        'Convert polar samples to a Cartesian grid and compute the inverse 2D FFT to recover f(x,y)',
      ],
      explanation:
        'Slide `L2B s24` lists this exact 4-step pipeline for Solution 1 and immediately highlights the polar-to-Cartesian interpolation bottleneck.',
      sourceTag: '[L2B s24]',
    },
  ],
  explainBack: [
    {
      id: 'eb-t7-fst-intuition',
      prompt:
        'Explain the Fourier-Slice Theorem in plain language first, then walk through why the Θ = 0 case immediately generalizes to any angle Θ.',
      sourceTag: '[L2B s17–s23]',
      modelAnswer:
        'Taking the 1D Fourier transform of a CT projection at angle Θ gives the exact values of the object’s 2D Fourier transform along a radial line through the origin at that same angle Θ. At Θ = 0, integrating f(x,y) over y and taking the 1D FT over x sets v = 0 in the 2D FT definition, yielding P₀(u) = F(u,0). Because rotating the coordinate system by −Θ does not change the physics (proved generally via the Dirac delta), P(Θ,ω) = F(ω cos Θ, ω sin Θ) holds for all angles.',
      rubricPoints: [
        'States that 1D FT of projection equals central radial slice of 2D FT.',
        'Shows Θ = 0 case P₀(u) = F(u, 0).',
        'Explains coordinate rotation invariance / Dirac-delta generalization P(Θ,ω) = F(ω cos Θ, ω sin Θ).',
      ],
    },
    {
      id: 'eb-t7-why-not-direct-ft',
      prompt:
        'If the Fourier-Slice Theorem fills the entire 2D Fourier plane F(u,v), why do clinical CT scanners NOT just run a simple 2D inverse FFT directly?',
      sourceTag: '[L2B s24–s26]',
      modelAnswer:
        'The Fourier-Slice Theorem delivers samples on polar radial spokes, which are packed densely near the origin (low spatial frequencies) but become very sparse in the outer plane (high spatial frequencies). Standard fast 2D IFFT requires a Cartesian grid, and simple interpolation across the sparse outer spokes causes strong image artifacts. Avoiding these requires either the Linogram method or analytical polar integration, which leads directly to Filtered Backprojection.',
      rubricPoints: [
        'Contrasts polar radial spokes with the Cartesian grid needed by 2D IFFT.',
        'Identifies dense low-frequency center vs. sparse high-frequency outer region.',
        'Mentions strong interpolation artifacts and remedies (Linogram or analytical FBP).',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L2B s8]',
      issue:
        'Slide uses the reversed membership symbol `∀ Θ ∋ [0..180°]` instead of standard `∀ Θ ∈ [0°, 180°]`.',
    },
    {
      sourceTag: '[L2B s19]',
      issue:
        'Red highlight box contains a minor stray right bracket `P(Θ, ω)]` (standard notation is `P(Θ, ω) = F(ω cos Θ, ω sin Θ)`).',
    },
  ],
};
