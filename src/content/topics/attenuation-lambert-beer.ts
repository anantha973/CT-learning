import type { TopicData } from '../../types/study';

export const topicAttenuationLambertBeer: TopicData = {
  meta: {
    id: 'attenuation-lambert-beer',
    order: 3,
    title: 'X-Ray Attenuation, Lambert-Beer Law & Tissue Interactions',
    shortTitle: 'Lambert-Beer & Attenuation',
    goal: 'Derive and apply the homogeneous and inhomogeneous Lambert-Beer law, distinguish Transmission, Absorptance, and Extinction, and explain how Photoelectric and Compton interactions shape μ(E, Z, ρ) across water, lead, carbon, and biological tissues.',
    skimMinutes: 10,
    deepMinutes: 30,
    importance: 3,
    accent: 'teal',
    pipelineStage: 'attenuation',
    prerequisiteTopicIds: ['xray-physics-scatter'],
    sourceLectures: ['L1', 'N1', 'T3'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'Integrating $dI = -\\mu(x)I(x)\\,dx$ yields the **Lambert-Beer law**: homogeneous $I = I_0 e^{-\\mu D}$ and inhomogeneous $I(E_n) = I_0(E_n) e^{-\\int_0^D \\mu(E_n, x)\\,dx}$.',
        sourceTag: '[L1 s21 · T3 p1–p3]',
      },
      {
        text: 'Linear attenuation $\\mu(x, E, \\rho, Z)$ folds local density $\\rho$ and atomic number $Z$ into position $x$, simplifying to $\\mu(x, E)$.',
        sourceTag: '[L1 s21]',
      },
      {
        text: 'Three dimensionless ratios come from $I/I_0$: **Transmission** $\\tau = I/I_0$, **Absorptance** $\\alpha = 1 - \\tau$, and **Extinction** $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu\\,dx$.',
        sourceTag: '[L1 s22 · N1 p2–p3]',
      },
      {
        text: '**Extinction** linearizes exponential decay into an additive pixel sum $\\sum_i \\mu_i w_i$ (using exact ray chord lengths $w_i$, e.g. $\\sqrt{2}\\,w$ along a $45^\\circ$ diagonal).',
        sourceTag: '[L1 s22 · T3 p2–p3]',
      },
      {
        text: 'Total attenuation $\\mu = \\tau + \\sigma$ combines **Photoelectric** ($\\tau$, dominant below $\\sim 30\\text{ keV}$ in water, sharp K/L edges in lead) and **Compton** ($\\sigma$, dominant in diagnostic CT); **Pair generation** starts only above $\\sim 1\\text{ MeV}$.',
        sourceTag: '[L1 s23–s25 · N1 p3]',
      },
      {
        text: 'At $60\\text{ keV}$, **Blood** ($0.2150$), **Brain** ($0.2100$), and **Water** ($0.2030\\text{ cm}^{-1}$) sit within a few percent—**"hard distinguishable"** between **Air** ($0.0002$) and **Bone** ($0.4000\\text{ cm}^{-1}$).',
        sourceTag: '[L1 s26]',
      },
    ],
    mustRemember: [
      {
        text: 'Extinction $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu(x)\\,dx$ linearizes Lambert-Beer; on discrete grids, multiply each $\\mu_i$ by its true chord length $w_i$ ($\\sqrt{2}\\,w$ on a $45^\\circ$ diagonal).',
        sourceTag: '[L1 s21–s22 · T3 p2–p3]',
      },
      {
        text: 'In water ($20\\text{–}150\\text{ keV}$), Photoelectric dominates below $\\sim 30\\text{ keV}$ and Compton dominates above; high-$Z$ Lead ($\\mu \\approx 200\\text{ cm}^{-1}$ at $20\\text{ keV}$, K-edge $\\sim 88\\text{ keV}$) excels at shielding.',
        sourceTag: '[L1 s23–s24 · N1 p3]',
      },
      {
        text: 'At $60\\text{ keV}$: Bone $0.4000 >$ Blood $0.2150 >$ Brain $0.2100 >$ Water $0.2030 >$ Fat $0.1850 >$ Air $0.0002\\text{ cm}^{-1}$.',
        sourceTag: '[L1 s26]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-lambert-beer',
      topicId: 'attenuation-lambert-beer',
      name: 'Lambert-Beer Law',
      germanTerm: 'Lambert-Beersches Gesetz',
      definition:
        'Exponential attenuation law derived from $dI = -\\mu(x)I(x)\\,dx$: homogeneous $I = I_0 e^{-\\mu D}$ and inhomogeneous $I(E_n) = I_0(E_n) e^{-\\int_0^D \\mu(E_n, x)\\,dx}$.',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s21]', '[T3 p1–p3]'],
    },
    {
      id: 'c-transmission-absorptance-extinction',
      topicId: 'attenuation-lambert-beer',
      name: 'Transmission (τ), Absorptance (α), and Extinction (ε)',
      germanTerm: 'Transmission, Absorption & Extinktion',
      definition:
        'Dimensionless ratios from $I(E)/I_0(E)$: Transmission $\\tau = I/I_0$, Absorptance $\\alpha = 1 - \\tau$, and Extinction $\\varepsilon = -\\ln(I/I_0) = \\int \\mu(x)\\,dx$.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L1 s22]', '[N1 p2–p3]'],
    },
    {
      id: 'c-discrete-ray-sum',
      topicId: 'attenuation-lambert-beer',
      name: 'Discrete Pixel Line-Integral Sum',
      definition:
        'Discretization of the inhomogeneous Lambert-Beer exponent across pixels as $\\varepsilon = \\sum_i \\mu_i w_i$, where $w_i$ is the exact geometric ray path length through pixel $i$ (e.g., $\\sqrt{2}\\,w$ along a diagonal).',
      prerequisiteIds: ['c-transmission-absorptance-extinction'],
      sourceTags: ['[T3 p2–p3]'],
    },
    {
      id: 'c-photoelectric-compton',
      topicId: 'attenuation-lambert-beer',
      name: 'Photoelectric Effect (τ) & Compton Scattering (σ)',
      germanTerm: 'Photoeffekt & Compton-Effekt',
      definition:
        'Dominant diagnostic attenuation mechanisms summing to $\\mu = \\tau + \\sigma$; Photoelectric drops steeply with photon energy (stronger in high-$Z$ bone/lead), while Compton varies gently and dominates water above ~30 keV.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L1 s23–s25]', '[N1 p3]'],
    },
    {
      id: 'c-absorption-edges',
      topicId: 'attenuation-lambert-beer',
      name: 'K- and L-Shell Absorption Edges',
      germanTerm: 'K-Kante & L-Kanten',
      definition:
        'Sharp upward jumps in photoelectric attenuation occurring when photon energy just exceeds the electron binding energy of the K- or L-shell (e.g., Lead K-edge at ~88 keV and L-edges at ~13–16 keV; Carbon K-edge at ~0.28 keV).',
      prerequisiteIds: ['c-photoelectric-compton'],
      sourceTags: ['[L1 s24–s25]'],
    },
    {
      id: 'c-pair-generation',
      topicId: 'attenuation-lambert-beer',
      name: 'Pair Generation',
      germanTerm: 'Paarbildung',
      definition:
        'High-energy photon interaction beginning above ~1 MeV (1.022 MeV threshold), well outside the 20–150 keV diagnostic CT window.',
      prerequisiteIds: ['c-photoelectric-compton'],
      sourceTags: ['[L1 s23–s25]'],
    },
    {
      id: 'c-tissue-mu-60kev',
      topicId: 'attenuation-lambert-beer',
      name: 'Biological Tissue Linear Attenuation at 60 keV',
      germanTerm: 'Linearer Schwächungskoeffizient',
      definition:
        'Reference 60 keV linear attenuation coefficients: Bone $0.4000$, Blood $0.2150$, Brain $0.2100$, Water $0.2030$, Fat $0.1850$, Air $0.0002\\text{ cm}^{-1}$.',
      prerequisiteIds: ['c-photoelectric-compton'],
      sourceTags: ['[L1 s26]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Why Attenuation Is Exponential—and Why CT Takes the Negative Log',
        highlights: [
          {
            label: 'Transmission',
            value: '$\\tau = I / I_0$',
            note: 'Fraction passing through [L1 s22]',
            tone: 'sky',
          },
          {
            label: 'Absorptance',
            value: '$\\alpha = 1 - \\tau$',
            note: 'Fraction attenuated [L1 s22]',
            tone: 'amber',
          },
          {
            label: 'Extinction',
            value: '$\\varepsilon = -\\ln(I / I_0)$',
            note: 'Additive ray sum for CT [L1 s22]',
            tone: 'accent',
          },
        ],
        paragraphs: [
          'Every thin slice of tissue removes a fixed **fraction** of the photons arriving at that slice ($dI = -\\mu I\\,dx$). Because each layer multiplies the *remaining* intensity rather than subtracting a constant count, X-ray intensity decays **exponentially**.',
          'Exponential products are awkward for image reconstruction. Taking the negative natural log—**Extinction** $\\varepsilon = -\\ln(I/I_0)$—peels off the exponential and leaves a clean **additive sum** along the ray (*"just the exponential remaining"*, `[N1 p3]`).',
        ],
        analogy: {
          title: 'Stacking Identical Tinted Sunglasses',
          body: 'If one tinted lens lets $80\\%$ of light through, a second identical lens transmits $80\\%$ of the *remaining* $80\\%$ ($0.8 \\times 0.8 = 64\\%$), never $60\\%$. Taking $-\\ln(I/I_0)$ converts those multiplying transmission factors into simple addition of lens thicknesses.',
        },
        keyTerms: [
          {
            term: 'Linear attenuation coefficient',
            germanTerm: 'Linearer Schwächungskoeffizient',
            note: 'Fractional X-ray loss per unit path length $\\mu$ ($\\text{cm}^{-1}$) [L1 s21, s23]',
          },
          {
            term: 'Extinction',
            germanTerm: 'Extinktion',
            note: 'Negative log ratio $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu\\,dx$ used as CT input [L1 s22 · N1 p2–p3]',
          },
        ],
        memoryHook:
          '**Multiply** transmissions across slabs; **add** extinctions along rays ($-\\ln$ cancels $e^{-(\\cdot)}$).',
        sourceTag: '[L1 s21–s22 · N1 p2–p3 · T3 p1]',
        examFocus:
          'When asked why CT computes $-\\ln(I/I_0)$ before reconstruction, state that it linearizes Lambert-Beer’s exponential decay into the additive line integral $\\int \\mu(x)\\,dx$.',
      },
      {
        heading: 'Why Soft Tissues Are "Hard Distinguishable" at 60 keV',
        highlights: [
          {
            label: 'Bone (60 keV)',
            value: '$0.4000\\text{ cm}^{-1}$',
            note: '$\\approx 2\\times$ water [L1 s26]',
            tone: 'amber',
          },
          {
            label: 'Blood / Brain',
            value: '$0.2150 / 0.2100$',
            note: 'Only $3\\text{–}6\\%$ above water [L1 s26]',
            tone: 'rose',
          },
          {
            label: 'Water (60 keV)',
            value: '$0.2030\\text{ cm}^{-1}$',
            note: 'Reference baseline [L1 s26]',
            tone: 'sky',
          },
          {
            label: 'Fat / Air',
            value: '$0.1850 / 0.0002$',
            note: 'Less attenuating than water [L1 s26]',
            tone: 'emerald',
          },
        ],
        paragraphs: [
          'At $60\\text{ keV}$, cortical **Bone** ($0.4000\\text{ cm}^{-1}$) and **Air** ($0.0002\\text{ cm}^{-1}$) sit at opposite extremes. Between them, **Blood**, **Brain tissue**, and **Water** cluster tightly within $3\\text{–}6\\%$ of each other.',
          'Mapped linearly onto a single Air-to-Bone grayscale bar, those vital soft tissues merge into nearly identical mid-gray shades—explicitly bracketed **"Hard distinguishable"** on slide 26.',
        ],
        miniTable: {
          caption: 'Biological tissue linear attenuation coefficients at 60 keV [L1 s26]',
          headers: ['Tissue', '$\\mu$ at 60 keV ($\\text{cm}^{-1}$)', 'Ratio to Water', 'Slide 26 Display Note'],
          rows: [
            ['**Bone**', '$0.4000$', '$1.97\\times$', 'Brightest extreme (high $\\rho$, high $Z$)'],
            ['**Blood**', '$0.2150$', '$1.06\\times$', 'Bracketed **"Hard distinguishable"**'],
            ['**Brain tissue**', '$0.2100$', '$1.03\\times$', 'Bracketed **"Hard distinguishable"**'],
            ['**Water**', '$0.2030$', '$1.00\\times$', 'Bracketed **"Hard distinguishable"** (HU anchor)'],
            ['**Fat**', '$0.1850$', '$0.91\\times$', 'Slightly below water ($\\implies$ negative HU)'],
            ['**Air**', '$0.0002$', '$0.001\\times$', 'Darkest extreme ($\\mu \\approx 0$)'],
          ],
        },
        clinicalPearl:
          'This narrow $0.203\\text{–}0.215\\text{ cm}^{-1}$ soft-tissue bottleneck is the exact physical reason clinical CT converts raw $\\mu$ into water-anchored **Hounsfield Units** and zooms in with **Gray-Scale Windowing** (Topic 4).',
        sourceTag: '[L1 s26]',
      },
    ],
    technical: [
      {
        heading: 'Differential Derivation of Lambert-Beer’s Law (Tutorial 3 Bonus)',
        paragraphs: [
          'Tutorial 3 Exercise 2(d) derives the general inhomogeneous Lambert-Beer equation directly from the differential attenuation law $dI = -\\mu(x)I(x)\\,dx$:',
        ],
        steps: [
          '**Differential loss**: Across infinitesimal thickness $dx$, transmitted intensity drops by $dI = -\\mu(x)I(x)\\,dx$.',
          '**Separate variables**: Divide both sides by $I(x) > 0$ to isolate intensity on the left: $\\frac{dI}{I} = -\\mu(x)\\,dx$.',
          '**Integrate from entry ($0, I_0$) to exit ($D, I(D)$)**: $\\int_{I_0}^{I(D)} \\frac{dI}{I} = -\\int_0^D \\mu(x)\\,dx \\implies \\ln\\!\\left(\\frac{I(D)}{I_0}\\right) = -\\int_0^D \\mu(x)\\,dx$.',
          '**Exponentiate**: Yields $I(D) = I_0 \\exp\\!\\left(-\\int_0^D \\mu(x)\\,dx\\right)$, which simplifies to $I = I_0 e^{-\\mu D}$ when $\\mu(x) = \\mu = \\text{const}$.',
        ],
        formulas: [
          {
            label: 'Homogeneous Slab (Width $D$ or $w$, Constant $\\mu$)',
            latex: 'I = I_0 e^{-\\mu D}',
            caption: 'Applies when the object is uniform, i.e., $\\mu(x) = \\text{const}$ [L1 s21 · T3 p2]',
          },
          {
            label: 'Inhomogeneous Energy-Dependent Lambert-Beer Law',
            latex: 'I(E_n) = I_0(E_n)\\exp\\!\\left(-\\int_0^D \\mu(E_n, x)\\,dx\\right)',
            caption: 'Folding $\\rho, Z$ into position $x$ reduces $\\mu(x, E, \\rho, Z) = \\mu(x(\\rho, Z), E) = \\mu(x, E)$ [L1 s21]',
          },
        ],
        keyTerms: [
          {
            term: 'Lambert-Beer law',
            germanTerm: 'Lambert-Beersches Gesetz',
            note: 'Exponential link between incident $I_0$, transmitted $I$, and path integral of $\\mu(x)$ [L1 s21]',
          },
          {
            term: 'Higher energy → lower absorption',
            note: 'Across diagnostic CT energies, increasing $E$ reduces $\\mu$ and boosts penetration [N1 p2]',
          },
        ],
        sourceTag: '[L1 s21 · N1 p2 · T3 p1–p3]',
        checkWithLecturer:
          'Slide `[L1 s21]` contains a wording typo above the integral equation: "If the object is homogeneous, i.e. $\\mu = \\mu(x)$". Spatially varying $\\mu(x)$ actually defines an **inhomogeneous** object.',
      },
      {
        heading: 'Energy Dependence $\\mu(E)$ Across Water, Lead, and Carbon',
        highlights: [
          {
            label: 'Photoelectric ($\\tau$)',
            value: '$< 30\\text{ keV}$ (Water)',
            note: 'Steep falloff; sharp K/L edges',
            tone: 'amber',
          },
          {
            label: 'Compton ($\\sigma$)',
            value: '$30\\text{–}150\\text{ keV}$ CT',
            note: 'Dominates soft tissue [L1 s23]',
            tone: 'sky',
          },
          {
            label: 'Pair Generation',
            value: '$> 1\\text{ MeV}$',
            note: 'Absent in diagnostic CT [L1 s23]',
            tone: 'emerald',
          },
        ],
        paragraphs: [
          'Within the diagnostic window ($20\\text{–}150\\text{ keV}$), total linear attenuation splits into **Photoelectric absorption ($\\tau$)** and **Compton scattering ($\\sigma$)**: $\\mu = \\tau + \\sigma$.',
          'In low-$Z$ water, photoelectric absorption plunges with rising energy (soft photons absorb $\\sim 20\\times$ more strongly, `[N1 p3]`), handing dominance to Compton scattering above $\\sim 30\\text{ keV}$. Slides 23–25 compare three benchmark materials:',
        ],
        miniTable: {
          caption: 'Log–log attenuation curves compared across Water, Lead, and Carbon [L1 s23–s25 · N1 p3]',
          headers: ['Material (DE)', 'Dominant CT Regime ($20\\text{–}150\\text{ keV}$)', 'Absorption Edges', 'Key Slide / Note Value'],
          rows: [
            [
              '**Water** (*Wasser*) `[s23]`',
              'Photoelectric heavily dominant at $20\\text{ keV}$; **Compton** dominates above $\\sim 30\\text{ keV}$',
              'None in medical window',
              '$\\mu \\approx 0.5\\text{ cm}^{-1}$ near $20\\text{ keV}$; $0.2030\\text{ cm}^{-1}$ at $60\\text{ keV}$',
            ],
            [
              '**Lead** (*Blei*) `[s24]`',
              '**Photoelectric** dominates entire CT window (up to $\\sim 0.5\\text{ MeV}$)',
              '**L-edges** (*L-Kanten*, $\\sim 13\\text{–}16\\text{ keV}$) & **K-edge** (*K-Kante*, $\\sim 88\\text{ keV}$)',
              '$\\mu \\approx 200\\text{ cm}^{-1}$ near $20\\text{ keV}$ ($\\sim 400\\times$ water) — strong shielding',
            ],
            [
              '**Carbon** ($Z = N = 6$) `[s25]`',
              'Microscopic cross-sections $\\sigma_{\\text{PE}}, \\sigma_{\\text{COH}}, \\sigma_{\\text{INEL}}, \\sigma_{\\text{PP}}$; Compton dominates $\\sim 25\\text{ keV–}20\\text{ MeV}$',
              '**K-orbital edge** at $\\sim 0.28\\text{ keV}$',
              'Pair production ($\\sigma_{\\text{PP}}$) starts only above $1022\\text{ keV}$',
            ],
          ],
        },
        keyTerms: [
          {
            term: 'Photoelectric effect',
            germanTerm: 'Photoeffekt',
            note: 'Complete absorption ($\\tau$); steep drop with $E$; huge high-$Z$ scaling [L1 s23–s25]',
          },
          {
            term: 'Compton scattering',
            germanTerm: 'Compton-Effekt',
            note: 'Inelastic deflection ($\\sigma$); dominates water/soft tissue across $30\\text{–}150\\text{ keV}$ [L1 s23]',
          },
          {
            term: 'Absorption edge (K / L)',
            germanTerm: 'K-Kante / L-Kanten',
            note: 'Sudden upward jump in $\\mu$ when $E$ just unlocks K- or L-shell electrons [L1 s24–s25]',
          },
          {
            term: 'Pair generation',
            germanTerm: 'Paarbildung',
            note: 'Electron–positron creation starting above $\\sim 1\\text{ MeV}$ (outside CT) [L1 s23–s25]',
          },
        ],
        clinicalPearl:
          'High-$Z$ **Lead (*Blei*)** attenuates roughly $400\\times$ more strongly than water near $20\\text{ keV}$ and gets a sharp photoelectric boost right at its $\\sim 88\\text{ keV}$ K-edge—explaining why thin lead aprons and rear detector plates effectively block medical X-rays `[L1 s19, s24 · N1 p3]`.',
        sourceTag: '[L1 s23–s25 · N1 p3]',
        checkWithLecturer:
          'Two minor source slips: (1) Slide `[L1 s25]` misspells Carbon as "Crabon"; (2) Handwritten notes `[N1 p3]` write low-energy attenuation values as "200 1/m" (lead) and "0.5 1/m" (water), whereas the y-axes on `[L1 s23–s24]` are in $\\text{cm}^{-1}$.',
      },
      {
        heading: 'Worked 3-Ray Walkthrough: Tutorial 3 3×3 Pixel Grid',
        paragraphs: [
          'Tutorial 3 Exercise 2(a–b) places three X-rays ($I_0 = 2$) across a $3 \\times 3$ grid of $1\\text{ cm} \\times 1\\text{ cm}$ pixels. For any piecewise-constant grid, the continuous integral becomes a discrete chord-length sum $\\varepsilon = \\sum_i \\mu_i w_i$.',
          'Pay close attention to **Ray 3 (diagonal $\\nearrow$)**: crossing a $1\\text{ cm}$ square corner-to-corner gives chord length $w = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\text{ cm}$, NOT $1\\text{ cm}$.',
        ],
        matrixWalkthrough: {
          title: 'Tutorial 3 3×3 Attenuation Grid (cm⁻¹) & 3-Ray Extinction Sums [L1 s22 · T3 p2–p3]',
          grids: [
            {
              label: 'Full μ Grid (1 cm squares)',
              values: [
                ['0.2', '1.0', '0.5'],
                ['0.4', '0.6', '1.1'],
                ['0.7', '0.5', '0.9'],
              ],
              caption: 'Incident intensity $I_0 = 2$ for all three rays',
            },
            {
              label: 'Ray 1: Top Row (→)',
              values: [
                ['**0.2**', '**1.0**', '**0.5**'],
                ['·', '·', '·'],
                ['·', '·', '·'],
              ],
              caption: '$w = 1\\text{ cm} \\implies \\varepsilon_1 = 1.700$, $I_1 = 2e^{-1.7} \\approx 0.365$',
            },
            {
              label: 'Ray 2: Mid Col (↓)',
              values: [
                ['·', '**1.0**', '·'],
                ['·', '**0.6**', '·'],
                ['·', '**0.5**', '·'],
              ],
              caption: '$w = 1\\text{ cm} \\implies \\varepsilon_2 = 2.100$, $I_2 = 2e^{-2.1} \\approx 0.245$',
            },
            {
              label: 'Ray 3: Diagonal (↗)',
              values: [
                ['·', '·', '**0.5**'],
                ['·', '**0.6**', '·'],
                ['**0.7**', '·', '·'],
              ],
              caption: '$w = \\sqrt{2}\\text{ cm} \\implies \\varepsilon_3 = 1.8\\sqrt{2} \\approx 2.546$, $I_3 \\approx 0.157$',
            },
          ],
        },
        formulas: [
          {
            label: 'Discrete Pixel-Grid Extinction & Transmitted Intensity',
            latex: '\\varepsilon = -\\ln\\!\\left(\\frac{I}{I_0}\\right) = \\sum_i \\mu_i w_i, \\qquad I = I_0 \\exp\\!\\left(-\\sum_i \\mu_i w_i\\right)',
            caption: 'Each pixel contributes its exact intersection chord length $w_i$ ($1\\text{ cm}$ axial, $\\sqrt{2}\\text{ cm}$ diagonal) [L1 s22 · T3 p2–p3]',
          },
        ],
        memoryHook:
          '**Diagonal Square Rule**: horizontal/vertical rays use $w = 1\\text{ cm}$; $45^\\circ$ diagonal rays use $w = \\sqrt{2}\\text{ cm} \\approx 1.414\\text{ cm}$—dropping $\\sqrt{2}$ makes $I_3$ more than $2\\times$ too high ($0.331$ vs. $0.157$)!',
        sourceTag: '[L1 s22 · T3 p2–p3]',
        examFocus:
          'The diagonal $\\sqrt{2}$ path factor is a classic CT exam trap—always compute the true geometric intersection length inside each traversed voxel.',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Core Attenuation Equations & Symbol-Reuse Warning',
        highlights: [
          {
            label: 'Slide 22 Symbol τ',
            value: 'Transmission',
            note: '$\\tau = I / I_0$ (dimensionless)',
            tone: 'sky',
          },
          {
            label: 'Slide 23 Symbol τ',
            value: 'Photo-Effect',
            note: '$\\mu = \\tau + \\sigma$ ($\\text{cm}^{-1}$)',
            tone: 'rose',
          },
        ],
        paragraphs: [
          'Keep all four attenuation definitions sharp, and explicitly label $\\tau$ in written exam work because consecutive slides `[L1 s22]` and `[L1 s23]` reuse $\\tau$ for two different quantities:',
        ],
        formulas: [
          {
            label: 'Inhomogeneous Lambert-Beer Law',
            latex: 'I(E_n) = I_0(E_n)\\exp\\!\\left(-\\int_0^D \\mu(E_n, x)\\,dx\\right)',
            caption: 'With $\\mu(x, E, \\rho, Z) = \\mu(x(\\rho, Z), E) = \\mu(x, E)$ [L1 s21]',
          },
          {
            label: 'Transmission, Absorptance & Extinction',
            latex: '\\tau = \\frac{I(E)}{I_0(E)}, \\qquad \\alpha = 1 - \\tau, \\qquad \\varepsilon = -\\ln\\frac{I(E)}{I_0(E)} = \\int_0^D \\mu(E, x)\\,dx',
            caption: 'All three are dimensionless; $\\varepsilon$ linearizes the exponential [L1 s22]',
          },
          {
            label: 'Diagnostic Attenuation Decomposition',
            latex: '\\mu = \\tau_{\\text{photo}} + \\sigma_{\\text{Compton}}',
            caption: 'Slide `[L1 s23]` writes $\\mu = \\tau + \\sigma$ where $\\tau$ = Photo-Effect and $\\sigma$ = Compton-Effect',
          },
        ],
        sourceTag: '[L1 s21–s23]',
        checkWithLecturer:
          'Symbol collision across consecutive slides: $\\tau$ means Transmission ($I/I_0$) on `[L1 s22]`, then means Photo-Effect attenuation coefficient on `[L1 s23]`. Always clarify in words or subscripts in exam solutions.',
      },
    ],
  },
  compareTables: [
    {
      title: 'Transmission (τ) vs. Absorptance (α) vs. Extinction (ε)',
      caption: 'Exact definitions and mathematical roles from Lecture 1 [L1 s22 · N1 p2–p3]',
      columns: ['Transmission (τ)', 'Absorptance (α)', 'Extinction (ε)'],
      rows: [
        {
          criterion: 'Formula',
          values: ['$\\tau = I(E) / I_0(E)$', '$\\alpha = 1 - \\tau$', '$\\varepsilon = -\\ln(I(E)/I_0(E))$'],
          sourceTag: '[L1 s22]',
        },
        {
          criterion: 'Physical Meaning',
          values: [
            'Fraction of incident photons passing through the object',
            'Fraction of incident photons attenuated (absorbed/scattered) by the object',
            'Total line integral $\\int_0^D \\mu(E, x)\\,dx$ along the ray',
          ],
          sourceTag: '[L1 s21–s22]',
        },
        {
          criterion: 'Value Range (for $\\mu \\ge 0$)',
          values: ['$0 < \\tau \\le 1$', '$0 \\le \\alpha < 1$', '$0 \\le \\varepsilon < \\infty$'],
          sourceTag: '[L1 s22]',
        },
        {
          criterion: 'Linearity in Thickness $D$',
          values: [
            'Non-linear (decays exponentially as $e^{-\\mu D}$)',
            'Non-linear ($1 - e^{-\\mu D}$)',
            'Strictly linear ($\\varepsilon = \\mu D$ or $\\sum \\mu_i w_i$)',
          ],
          sourceTag: '[L1 s21–s22 · T3 p2]',
        },
      ],
    },
    {
      title: 'X-Ray Interaction Regimes: Photoelectric vs. Compton vs. Pair Generation',
      caption: 'Physical behavior across photon energy and atomic number Z [L1 s23–s25 · N1 p3]',
      columns: ['Photoelectric Effect (τ)', 'Compton Scattering (σ)', 'Pair Generation'],
      rows: [
        {
          criterion: 'Dominant Energy Range (Water)',
          values: [
            'Low energy (below ~30 keV); drops steeply with rising energy',
            'Dominates across diagnostic CT energies (~30–150 keV and up to several MeV)',
            'Starts only above ~1 MeV (1.022 MeV threshold; absent in medical CT)',
          ],
          sourceTag: '[L1 s23 · N1 p3]',
        },
        {
          criterion: 'Dependence on Atomic Number Z',
          values: [
            'Extremely strong (high-$Z$ Lead absorbs ~400× more strongly than water at 20 keV)',
            'Much weaker dependence on $Z$; tracks electron/physical density',
            'Increases with $Z$, irrelevant at 20–150 keV',
          ],
          sourceTag: '[L1 s23–s24 · N1 p3]',
        },
        {
          criterion: 'Spectral Features',
          values: [
            'Sharp K- and L-shell absorption edges (e.g., Lead K-edge ~88 keV)',
            'Smooth, gradual decline with energy (no shell edges)',
            'Threshold onset above 1.022 MeV',
          ],
          sourceTag: '[L1 s24–s25]',
        },
        {
          criterion: 'Impact on CT Imaging',
          values: [
            'Creates strong bone/contrast-agent contrast; causes high soft-photon dose',
            'Primary source of image-degrading scattered radiation ("film fog")',
            'Not active in diagnostic CT',
          ],
          sourceTag: '[L1 s16, s19, s23–s24]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'ex-att-1',
      question:
        'Derive the inhomogeneous Lambert-Beer law from the differential attenuation equation and define Transmission, Absorptance, and Extinction.',
      sourceTag: '[L1 s21–s22 · T3 p1, p3]',
      oneSentence:
        'Integrating $dI/I = -\\mu(x)\\,dx$ from $0$ to $D$ yields $I(D) = I_0 \\exp(-\\int_0^D \\mu(x)\\,dx)$, from which Transmission $\\tau = I/I_0$, Absorptance $\\alpha = 1 - \\tau$, and linear Extinction $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu(x)\\,dx$ follow.',
      fiveLines:
        '1. Start with differential loss across slab $dx$: $dI = -\\mu(x) I(x)\\,dx$.\n2. Separate variables: $dI / I = -\\mu(x)\\,dx$ and integrate from $(0, I_0)$ to $(D, I(D))$.\n3. Obtain $\\ln(I(D)/I_0) = -\\int_0^D \\mu(x)\\,dx$, hence $I(D) = I_0 \\exp(-\\int_0^D \\mu(x)\\,dx)$.\n4. Define Transmission $\\tau = I/I_0$ and Absorptance $\\alpha = 1 - \\tau$.\n5. Define Extinction $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu(x)\\,dx$, which linearizes attenuation for CT reconstruction.',
      fullParagraph:
        'When an X-ray beam of intensity $I(x)$ traverses an infinitesimal tissue slab of thickness $dx$ with linear attenuation coefficient $\\mu(x)$, the intensity decreases proportionally: $dI = -\\mu(x) I(x)\\,dx$. Separating variables gives $dI/I = -\\mu(x)\\,dx$; integrating from entry $x = 0$ (intensity $I_0$) to exit $x = D$ (intensity $I(D)$) yields $\\ln(I(D)/I_0) = -\\int_0^D \\mu(x)\\,dx$. Exponentiating both sides produces the inhomogeneous Lambert-Beer law, $I(E) = I_0(E) \\exp(-\\int_0^D \\mu(E, x)\\,dx)$, which reduces to $I = I_0 e^{-\\mu D}$ for a homogeneous slab. From the measured ratio $I/I_0$, we define Transmission $\\tau = I/I_0$ (fraction passing through), Absorptance $\\alpha = 1 - \\tau$ (fraction attenuated), and Extinction $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu(x)\\,dx$—the linearized line integral required by CT reconstruction.',
      keyTerms: ['dI = −μ(x)I(x)dx', 'Inhomogeneous Lambert-Beer', 'Transmission τ', 'Absorptance α', 'Extinction ε'],
    },
    {
      id: 'ex-att-2',
      question:
        'Compare the energy-dependent attenuation curves of Water and Lead across the medical X-ray window (20–150 keV), explaining the roles of Photoelectric effect, Compton scattering, and absorption edges.',
      sourceTag: '[L1 s23–s24 · N1 p3]',
      oneSentence:
        'In low-$Z$ water, photoelectric absorption dominates only below $\\sim 30\\text{ keV}$ before Compton scattering takes over across CT energies, whereas in high-$Z$ lead photoelectric absorption dominates up to $\\sim 0.5\\text{ MeV}$ with sharp L- and K-edges ($\\sim 88\\text{ keV}$) providing strong radiation shielding.',
      fiveLines:
        '- Total attenuation splits into $\\mu = \\tau$ (Photo-Effect) $+ \\sigma$ (Compton-Effect) in the diagnostic window (Pair generation begins only above $\\sim 1\\text{ MeV}$).\n- Water (low $Z$): Photo-Effect falls steeply ($\\sim 20\\times$ stronger for soft photons) and crosses below Compton around $\\sim 30\\text{ keV}$, so Compton dominates most CT energies.\n- Lead (high $Z$): Much higher $\\mu$ ($\\sim 200\\text{ cm}^{-1}$ vs. $\\sim 0.5\\text{ cm}^{-1}$ for water near $20\\text{ keV}$), making Lead ideal for shielding.\n- Absorption edges: Lead shows sharp L-edges ($\\sim 13\\text{–}16\\text{ keV}$) and a prominent K-edge ($\\sim 88\\text{ keV}$) where photon energy unlocks inner-shell photoelectric absorption.',
      fullParagraph:
        'Across the $20\\text{–}150\\text{ keV}$ diagnostic X-ray window, total linear attenuation equals the sum of photoelectric absorption and Compton scattering ($\\mu = \\tau + \\sigma$), while pair generation only begins above $\\sim 1\\text{ MeV}$ and plays no role in CT. In low-atomic-number water (representative of soft tissue), photoelectric absorption falls steeply with increasing energy—causing soft photons to be absorbed roughly 20 times more strongly—and crosses below Compton scattering around $\\sim 30\\text{ keV}$, leaving Compton scattering dominant over most diagnostic CT energies. In contrast, high-atomic-number lead exhibits vastly stronger photoelectric absorption (around $200\\text{ cm}^{-1}$ near $20\\text{ keV}$ vs. $\\sim 0.5\\text{ cm}^{-1}$ for water), dominating up to $\\sim 0.5\\text{ MeV}$ and featuring sharp upward jumps at its L-edges ($\\sim 13\\text{–}16\\text{ keV}$) and K-edge ($\\sim 88\\text{ keV}$) whenever photon energy surpasses the binding energy of inner-shell electrons.',
      keyTerms: ['μ = τ + σ', '~30 keV crossover in water', 'Compton dominance', 'Lead shielding', 'K-edge (~88 keV)', 'Pair generation (>1 MeV)'],
    },
    {
      id: 'ex-att-3',
      question:
        'Compute the transmitted intensity $I$ for a $45^\\circ$ diagonal ray crossing three $1\\text{ cm} \\times 1\\text{ cm}$ pixels with $\\mu = 0.7, 0.6,$ and $0.5\\text{ cm}^{-1}$ given incident intensity $I_0 = 2$.',
      sourceTag: '[T3 p2–p3]',
      oneSentence:
        'Because each diagonal pixel has chord length $\\sqrt{2}\\text{ cm}$, the extinction is $\\varepsilon = \\sqrt{2}(0.7 + 0.6 + 0.5) = 1.8\\sqrt{2} \\approx 2.546$, giving transmitted intensity $I = 2\\exp(-1.8\\sqrt{2}) \\approx 0.157$.',
      fiveLines:
        '- Each pixel is a $1\\text{ cm} \\times 1\\text{ cm}$ square, so a $45^\\circ$ diagonal traverses path length $w = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\text{ cm}$ per pixel.\n- Sum the discrete line integral: $\\varepsilon = \\sqrt{2} \\times (0.7 + 0.6 + 0.5) = 1.8\\sqrt{2} \\approx 2.5456$.\n- Apply Lambert-Beer law with $I_0 = 2$: $I = 2 \\cdot \\exp(-2.5456)$.\n- Evaluate numerically: $I \\approx 2 \\times 0.0784 \\approx 0.157$.\n- Notice that forgetting $\\sqrt{2}$ would erroneously yield $\\varepsilon = 1.8$ and $I \\approx 0.331$ (more than $2\\times$ too high).',
      fullParagraph:
        'For a discrete piecewise-constant pixel grid, the inhomogeneous Lambert-Beer law evaluates to $I = I_0 \\exp(-\\sum \\mu_i w_i)$, where $w_i$ is the true geometric path length inside pixel $i$. Since the ray crosses each $1\\text{ cm} \\times 1\\text{ cm}$ square diagonally from corner to corner, Pythagoras gives $w_i = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\text{ cm}$ per pixel rather than $1\\text{ cm}$. Summing the three intersected attenuation coefficients gives total extinction $\\varepsilon = \\sqrt{2}(0.7 + 0.6 + 0.5) = 1.8\\sqrt{2} \\approx 2.546$. Substituting into Lambert-Beer with $I_0 = 2$ yields $I = 2 \\exp(-1.8\\sqrt{2}) \\approx 0.157$.',
      keyTerms: ['Piecewise-constant sum', 'Diagonal path length √2 cm', 'Extinction ε = 1.8√2', 'I ≈ 0.157'],
    },
    {
      id: 'ex-att-4',
      question:
        'List the biological tissue attenuation coefficients at 60 keV from Lecture 1 and explain what clinical display challenge they reveal.',
      sourceTag: '[L1 s26]',
      oneSentence:
        'At $60\\text{ keV}$, Bone ($0.4000\\text{ cm}^{-1}$) and Air ($0.0002\\text{ cm}^{-1}$) span the extremes while Blood ($0.2150$), Brain ($0.2100$), Water ($0.2030$), and Fat ($0.1850\\text{ cm}^{-1}$) sit so close together that soft tissues are hard to distinguish without normalized scaling and windowing.',
      fiveLines:
        '- Exact $60\\text{ keV}$ ranking: Bone ($0.4000$) > Blood ($0.2150$) > Brain tissue ($0.2100$) > Water ($0.2030$) > Fat ($0.1850$) > Air ($0.0002$) $\\text{cm}^{-1}$.\n- Bone attenuates nearly $2\\times$ as strongly as water; Air is nearly zero.\n- Blood, Brain, and Water differ by only $0.005\\text{–}0.012\\text{ cm}^{-1}$ (a few percent).\n- Displayed linearly over the full Air-to-Bone span, soft organs merge into nearly indistinguishable gray values ("Hard distinguishable").\n- This directly motivates water-anchored Hounsfield Units and narrow soft-tissue windowing.',
      fullParagraph:
        'Lecture 1 slide 26 tabulates linear attenuation coefficients of key biological tissues at $60\\text{ keV}$: Bone ($0.4000\\text{ cm}^{-1}$), Blood ($0.2150\\text{ cm}^{-1}$), Brain tissue ($0.2100\\text{ cm}^{-1}$), Water ($0.2030\\text{ cm}^{-1}$), Fat ($0.1850\\text{ cm}^{-1}$), and Air ($0.0002\\text{ cm}^{-1}$). While Bone and Air occupy opposite ends of the attenuation spectrum, vital soft tissues—Blood, Brain, and Water—cluster tightly within just a few percent of one another. Consequently, mapping raw attenuation linearly from Air to Bone compresses all soft organs into nearly identical mid-gray levels, making them "hard distinguishable" to the human eye and directly motivating the Hounsfield Scale and gray-scale windowing.',
      keyTerms: ['60 keV reference table', 'Bone 0.4000', 'Blood 0.2150 / Brain 0.2100 / Water 0.2030', 'Fat 0.1850 / Air 0.0002', 'Hard distinguishable'],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-att-1',
      misconception: 'Using pixel width $w = 1\\text{ cm}$ for a diagonal ray across a $1\\text{ cm} \\times 1\\text{ cm}$ pixel grid.',
      correction:
        'A $45^\\circ$ diagonal across a unit square has geometric chord length $w = \\sqrt{2}\\text{ cm} \\approx 1.414\\text{ cm}$. Always multiply each $\\mu_i$ by its actual intersection length.',
      sourceTag: '[T3 p2–p3]',
    },
    {
      id: 'cm-att-2',
      misconception: 'Thinking $\\tau$ always means Transmission in Lecture 1.',
      correction:
        'Slide `[L1 s22]` uses $\\tau = I/I_0$ for Transmission, while slide `[L1 s23]` reuses $\\tau$ for the Photo-Effect coefficient in $\\mu = \\tau + \\sigma$. Always define the symbol explicitly.',
      sourceTag: '[L1 s22–s23]',
    },
    {
      id: 'cm-att-3',
      misconception: 'Assuming the photoelectric effect dominates soft-tissue attenuation across the entire diagnostic CT range.',
      correction:
        'In water/soft tissue, photoelectric absorption drops steeply and crosses below Compton scattering around $\\sim 30\\text{ keV}$, so **Compton scattering** dominates across most diagnostic CT energies ($30\\text{–}150\\text{ keV}$).',
      sourceTag: '[L1 s23 · N1 p3]',
    },
    {
      id: 'cm-att-4',
      misconception: 'Confusing "homogeneous $\\mu = \\mu(x)$" from the typo on slide `[L1 s21]`.',
      correction:
        'Constant $\\mu$ is **homogeneous** ($I = I_0 e^{-\\mu D}$); spatially varying $\\mu(x)$ is **inhomogeneous** ($I = I_0 e^{-\\int \\mu(x)\\,dx}$).',
      sourceTag: '[L1 s21]',
    },
    {
      id: 'cm-att-5',
      misconception: 'Thinking pair generation contributes significantly to diagnostic CT contrast.',
      correction:
        'Pair generation (*Paarbildung*) only starts above $\\sim 1\\text{ MeV}$ ($1.022\\text{ MeV}$), far above the $20\\text{–}150\\text{ keV}$ medical X-ray window.',
      sourceTag: '[L1 s16, s23–s25]',
    },
  ],
  quiz: [
    {
      id: 'q-att-1',
      topicId: 'attenuation-lambert-beer',
      type: 'mcq',
      prompt:
        'Which quantity linearizes the exponential Lambert-Beer law so that the measurement equals the line integral $\\int_0^D \\mu(x)\\,dx$?',
      options: [
        'Extinction $\\varepsilon = -\\ln(I / I_0)$',
        'Transmission $\\tau = I / I_0$',
        'Absorptance $\\alpha = 1 - I / I_0$',
        'Incident intensity $I_0$',
      ],
      correctIndex: 0,
      explanation:
        'Taking the negative natural logarithm of $I/I_0 = e^{-\\int \\mu(x)\\,dx}$ gives the extinction $\\varepsilon = -\\ln(I/I_0) = \\int \\mu(x)\\,dx$.',
      sourceTag: '[L1 s21–s22]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-att-2',
      topicId: 'attenuation-lambert-beer',
      type: 'true-false',
      prompt:
        'True or False: In water at 60–120 keV (typical diagnostic CT energies), Compton scattering contributes more to total attenuation than the photoelectric effect.',
      correctAnswer: true,
      justificationKey:
        'On the water attenuation graph [L1 s23], the photoelectric curve drops below Compton around ~30 keV, leaving Compton dominant across diagnostic CT energies.',
      explanation:
        'True. Slide [L1 s23] plots water attenuation vs. energy: Photo-Effect dominates at very low energy, crosses below Compton around ~30 keV, and Compton dominates across diagnostic CT energies.',
      sourceTag: '[L1 s23 · N1 p3]',
      bloomLevel: 'Analyze',
    },
    {
      id: 'q-att-3',
      topicId: 'attenuation-lambert-beer',
      type: 'order-steps',
      prompt:
        'Order these biological materials from HIGHEST to LOWEST linear attenuation coefficient $\\mu$ at 60 keV [L1 s26].',
      correctOrder: [
        'Bone (0.4000 /cm)',
        'Blood (0.2150 /cm)',
        'Brain tissue (0.2100 /cm)',
        'Water (0.2030 /cm)',
        'Fat (0.1850 /cm)',
        'Air (0.0002 /cm)',
      ],
      explanation:
        'Slide [L1 s26] lists Bone (0.4000), Blood (0.2150), Brain tissue (0.2100), Water (0.2030), Fat (0.1850), and Air (0.0002) $\\text{cm}^{-1}$.',
      sourceTag: '[L1 s26]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-att-4',
      topicId: 'attenuation-lambert-beer',
      type: 'fill-term',
      prompt:
        'What sharp jump appears in the lead attenuation curve around ~88 keV when photon energy just exceeds the innermost electron shell binding energy?',
      acceptedAnswers: ['k-edge', 'k edge', 'k-absorption edge', 'k absorption edge', 'k-kante', 'k-orbital absorption edge'],
      hint: 'Labeled K-Kante on the lead curve [L1 s24–s25]',
      explanation:
        'When photon energy crosses the K-shell binding energy, K-shell electrons can suddenly undergo photoelectric absorption, producing the K-edge (*K-Kante*).',
      sourceTag: '[L1 s24–s25]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-att-5',
      topicId: 'attenuation-lambert-beer',
      type: 'mcq',
      prompt:
        'In Tutorial 3’s $3 \\times 3$ pixel grid ($1\\text{ cm} \\times 1\\text{ cm}$ pixels, $I_0 = 2$), a $45^\\circ$ diagonal ray crosses pixels with $\\mu = 0.7, 0.6, 0.5\\text{ cm}^{-1}$. What is its extinction $\\varepsilon$?',
      options: [
        '$\\sqrt{2}(0.7 + 0.6 + 0.5) = 1.8\\sqrt{2} \\approx 2.546$',
        '$1 \\cdot (0.7 + 0.6 + 0.5) = 1.800$',
        '$2 \\cdot (0.7 + 0.6 + 0.5) = 3.600$',
        '$0.7 \\cdot 0.6 \\cdot 0.5 = 0.210$',
      ],
      correctIndex: 0,
      explanation:
        'Each $1\\text{ cm} \\times 1\\text{ cm}$ pixel traversed diagonally contributes path length $\\sqrt{2}\\text{ cm}$, giving $\\varepsilon = \\sqrt{2}(0.7 + 0.6 + 0.5) = 1.8\\sqrt{2} \\approx 2.546$.',
      sourceTag: '[T3 p2–p3]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-att-6',
      topicId: 'attenuation-lambert-beer',
      type: 'match-pairs',
      prompt: 'Match each dimensionless quantity or attenuation component to its exact definition from Lecture 1.',
      pairs: [
        { left: 'Transmission τ', right: 'Ratio of transmitted to incident intensity I / I₀' },
        { left: 'Absorptance α', right: 'Fraction attenuated, defined as 1 − τ' },
        { left: 'Extinction ε', right: 'Negative log −ln(I / I₀), equal to line integral of μ' },
        { left: 'Pair Generation', right: 'High-energy interaction starting above ~1 MeV (outside CT)' },
      ],
      explanation:
        'Slides [L1 s22–s25] define Transmission, Absorptance, Extinction, and show Pair generation starting above ~1 MeV.',
      sourceTag: '[L1 s22–s25]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-att-7',
      topicId: 'attenuation-lambert-beer',
      type: 'mcq',
      prompt:
        'If an X-ray beam passes through a uniform slab with $\\mu = 0.20\\text{ cm}^{-1}$ and thickness $D = 5\\text{ cm}$, what is the Transmission $\\tau = I/I_0$?',
      options: ['$e^{-1} \\approx 0.368$', '$1 - e^{-1} \\approx 0.632$', '$1.000$', '$e^{-10} \\approx 0.000045$'],
      correctIndex: 0,
      explanation:
        'Here $\\mu D = 0.20 \\times 5 = 1.0$, so Transmission $\\tau = I/I_0 = e^{-\\mu D} = e^{-1} \\approx 0.368$ (while Absorptance $\\alpha = 1 - e^{-1} \\approx 0.632$).',
      sourceTag: '[L1 s21–s22]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-att-8',
      topicId: 'attenuation-lambert-beer',
      type: 'true-false',
      prompt:
        'True or False: Increasing X-ray photon energy generally increases total linear attenuation $\\mu$ smoothly everywhere in water.',
      correctAnswer: false,
      justificationKey:
        'Higher photon energy produces LOWER absorption/attenuation in water across the diagnostic range [L1 s23 · N1 p2].',
      explanation:
        'False. Both [L1 s23] and [N1 p2] emphasize that higher photon energy results in lower attenuation (greater penetration) across the diagnostic CT window.',
      sourceTag: '[L1 s23 · N1 p2]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-att-9',
      topicId: 'attenuation-lambert-beer',
      type: 'order-steps',
      prompt: 'Order the four mathematical steps to derive the inhomogeneous Lambert-Beer law from $dI = -\\mu(x)I(x)\\,dx$ [T3 p3].',
      correctOrder: [
        'Write differential intensity loss dI = −μ(x) I(x) dx',
        'Separate variables to obtain dI / I = −μ(x) dx',
        'Integrate both sides from x = 0 (I₀) to x = D (I) giving ln(I/I₀) = −∫₀ᴰ μ(x) dx',
        'Exponentiate both sides to obtain I(D) = I₀ exp(−∫₀ᴰ μ(x) dx)',
      ],
      explanation:
        'This four-step separation of variables is the exact bonus derivation requested in Tutorial 3 Exercise 2(d).',
      sourceTag: '[L1 s21 · T3 p3]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-att-10',
      topicId: 'attenuation-lambert-beer',
      type: 'mcq',
      prompt:
        'Which three biological tissues on Lecture 1 slide 26 are explicitly bracketed as "Hard distinguishable" at 60 keV?',
      options: [
        'Blood (0.2150), Brain tissue (0.2100), and Water (0.2030 cm⁻¹)',
        'Bone (0.4000), Fat (0.1850), and Air (0.0002 cm⁻¹)',
        'Lead, Carbon, and Bone',
        'Air (0.0002), Water (0.2030), and Bone (0.4000 cm⁻¹)',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L1 s26] brackets Blood (0.2150), Brain tissue (0.2100), and Water (0.2030 cm⁻¹) as "Hard distinguishable" because their attenuation values sit within a few percent of one another.',
      sourceTag: '[L1 s26]',
      bloomLevel: 'Remember',
    },
  ],
  explainBack: [
    {
      id: 'eb-att-1',
      prompt:
        'Explain from scratch how the differential law $dI = -\\mu(x)I(x)\\,dx$ leads to Lambert-Beer’s law, why CT computes Extinction $\\varepsilon = -\\ln(I/I_0)$, and what changes when a ray crosses a discrete pixel grid diagonally.',
      sourceTag: '[L1 s21–s22 · T3 p1–p3]',
      modelAnswer:
        'In a thin slab dx, X-ray intensity drops by a fraction proportional to local attenuation μ(x) and current intensity I(x): dI = −μ(x)I(x)dx. Separating variables (dI/I = −μ(x)dx) and integrating from x = 0 (I₀) to x = D (I) yields ln(I/I₀) = −∫₀ᴰ μ(x)dx, so I = I₀ exp(−∫₀ᴰ μ(x)dx). Because raw intensity decays exponentially rather than additively, CT computes Extinction ε = −ln(I/I₀) = ∫₀ᴰ μ(x)dx, converting each measurement into a linear ray sum. On a discrete pixel grid of cell width w, the integral becomes Σ μᵢ wᵢ, where wᵢ is the true geometric path length through each pixel—so an axis-aligned ray uses w, whereas a 45° diagonal ray across a square pixel uses √2 w.',
      rubricPoints: [
        'Sets up dI = −μ(x)I(x)dx, separates variables, integrates, and exponentiates',
        'Defines Transmission (I/I₀), Absorptance (1−τ), and Extinction (−ln(I/I₀))',
        'Explains that −ln linearizes exponential attenuation into an additive line integral',
        'Notes the exact chord length wᵢ (including √2 w for 45° diagonal rays)',
      ],
    },
    {
      id: 'eb-att-2',
      prompt:
        'Contrast how X-rays interact with Water vs. Lead across 20–150 keV, and explain why the 60 keV biological tissue table motivates moving away from raw $\\mu$ values.',
      sourceTag: '[L1 s23–s26 · N1 p3]',
      modelAnswer:
        'In diagnostic CT (20–150 keV), total attenuation is μ = τ (Photoelectric) + σ (Compton), since pair generation begins only above ~1 MeV. In low-Z water (soft tissue), photoelectric absorption falls steeply with energy and crosses below Compton around ~30 keV, so Compton scattering dominates across most CT energies. In high-Z lead, photoelectric absorption is vastly stronger (~200 cm⁻¹ vs. ~0.5 cm⁻¹ for water at low keV), dominates up to ~0.5 MeV, and displays sharp L-edges and a prominent K-edge (~88 keV), making lead effective for radiation shielding. At 60 keV, biological tissues span from Air (0.0002) to Bone (0.4000 cm⁻¹), yet Blood (0.2150), Brain (0.2100), and Water (0.2030 cm⁻¹) cluster within a few percent—making them "hard distinguishable" as raw μ values and motivating water-referenced Hounsfield Units.',
      rubricPoints: [
        'Decomposes μ = τ + σ and excludes pair generation (>1 MeV) from CT',
        'Identifies ~30 keV photoelectric-to-Compton crossover in water',
        'Explains high-Z lead shielding and K/L absorption edges',
        'Cites tight clustering of Blood/Brain/Water around ~0.21 cm⁻¹ at 60 keV',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L1 s21]',
      issue:
        'Slide text states "If the object is homogeneous, i.e. $\\mu = \\mu(x)$". Spatially varying $\\mu(x)$ actually describes an **inhomogeneous** object (slide typo for "inhomogeneous").',
    },
    {
      sourceTag: '[L1 s22 & s23]',
      issue:
        'Symbol reuse across consecutive slides: $\\tau$ denotes **Transmission** ($\\tau = I/I_0$) on s22, then denotes the **Photo-Effect attenuation coefficient** ($\\mu = \\tau + \\sigma$) on s23. Define your symbol explicitly in written exam answers.',
    },
    {
      sourceTag: '[L1 s25]',
      issue:
        'Minor spelling typo on slide title: "Crabon" instead of "Carbon" ($Z = N = 6$).',
    },
    {
      sourceTag: '[N1 p3]',
      issue:
        'Handwritten notes write low-energy attenuation values as "200 1/m" (lead) and "0.5 1/m" (water); the Lecture 1 slides [L1 s23–s24] plot linear attenuation in **$\\text{cm}^{-1}$**, not $\\text{m}^{-1}$.',
    },
  ],
};
