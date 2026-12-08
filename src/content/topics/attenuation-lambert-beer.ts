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
        text: 'Starting from the differential attenuation law $dI = -\\mu(x)I(x)\\,dx$, integrating across a uniform block of thickness $D$ yields the homogeneous **Lambert-Beer law** $I = I_0 e^{-\\mu D}$, and across spatially varying tissue yields $I(E_n) = I_0(E_n) e^{-\\int_0^D \\mu(E_n, x)\\,dx}$.',
        sourceTag: '[L1 s21 · T3 p1–p3]',
      },
      {
        text: 'The linear attenuation coefficient $\\mu(x, E, \\rho, Z)$ depends on position, photon energy $E$, density $\\rho$, and atomic number $Z$; folding $\\rho, Z$ into local position reduces it to $\\mu(x, E)$.',
        sourceTag: '[L1 s21]',
      },
      {
        text: 'Lecture 1 defines three dimensionless ratios from $I(E)$ and $I_0(E)$: **Transmission** $\\tau = I/I_0$, **Absorptance** $\\alpha = 1 - \\tau$, and **Extinction** $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu\\,dx$.',
        sourceTag: '[L1 s22 · N1 p2–p3]',
      },
      {
        text: 'Taking the negative natural logarithm (**Extinction**) linearizes exponential attenuation into an additive ray sum $\\sum_i \\mu_i w_i$, forming the direct mathematical input to CT reconstruction.',
        sourceTag: '[L1 s22 · T3 p1–p2]',
      },
      {
        text: 'Total attenuation $\\mu = \\tau + \\sigma$ sums **Photoelectric absorption** ($\\tau$, steep low-$E$ dominance and sharp **K- and L-shell absorption edges**) and **Compton scattering** ($\\sigma$, dominant in water/soft tissue above $\\sim 30\\text{ keV}$); **pair generation** starts only above $\\sim 1\\text{ MeV}$ (outside diagnostic CT).',
        sourceTag: '[L1 s23–s25 · N1 p3]',
      },
      {
        text: 'At $60\\text{ keV}$, biological soft tissues cluster tightly—**Blood** ($0.2150$), **Brain** ($0.2100$), and **Water** ($0.2030\\text{ cm}^{-1}$) are **"hard distinguishable"** without specialized scaling, while **Bone** ($0.4000$) and **Air** ($0.0002\\text{ cm}^{-1}$) sit far apart.',
        sourceTag: '[L1 s26]',
      },
    ],
    mustRemember: [
      {
        text: 'Extinction $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu(x)\\,dx$ linearizes Lambert-Beer’s exponential law; for discrete pixels, multiply each $\\mu_i$ by its true intersection length $w_i$ (e.g., $\\sqrt{2}\\,w$ along a $45^\\circ$ diagonal).',
        sourceTag: '[L1 s21–s22 · T3 p2–p3]',
      },
      {
        text: 'In water ($20\\text{–}150\\text{ keV}$), Photoelectric effect dominates below $\\sim 30\\text{ keV}$ and Compton dominates at higher CT energies; high-$Z$ Lead ($\\mu \\approx 200\\text{ cm}^{-1}$ at $20\\text{ keV}$, K-edge $\\sim 88\\text{ keV}$) provides strong shielding.',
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
        paragraphs: [
          'Suppose a 1 cm slab of tissue absorbs 20% of incoming photons, letting 80% pass. A second identical 1 cm slab does NOT subtract another 20% of the *original* beam—it removes 20% of the *remaining* 80%, leaving $0.8 \\times 0.8 = 64\\%$. Because every thin slice removes a fixed **fraction** of whatever intensity arrives ($dI = -\\mu I\\,dx$), X-ray intensity decays **exponentially** rather than linearly.',
          'Exponential products are awkward for reconstructing an image slice. Taking the negative natural logarithm—called **Extinction** $\\varepsilon = -\\ln(I/I_0)$—converts that exponential into a simple **additive sum** of local tissue coefficients along the ray. As [N1 p2–p3] notes, extinction is *"often used—just the exponential remaining."*',
        ],
        sourceTag: '[L1 s21–s22 · N1 p2–p3 · T3 p1]',
        examFocus:
          'Whenever an exam asks why CT scanners compute $-\\ln(I/I_0)$ before reconstruction, state that it linearizes Lambert-Beer’s exponential decay into the additive line integral $\\int \\mu(x)\\,dx$.',
      },
      {
        heading: 'Why Soft Tissues Are "Hard Distinguishable" at 60 keV',
        paragraphs: [
          'Look closely at Lecture 1 slide 26: at $60\\text{ keV}$, cortical **Bone** sits way up at $0.4000\\text{ cm}^{-1}$ and **Air** sits near zero at $0.0002\\text{ cm}^{-1}$. In between, however, **Blood** ($0.2150$), **Brain tissue** ($0.2100$), and **Water** ($0.2030\\text{ cm}^{-1}$) are crammed within roughly 3%–6% of each other.',
          'On a raw grayscale bar spanning Air to Bone, Blood, Brain, and Water collapse into nearly identical shades of gray—labeled **"Hard distinguishable"** on slide 26. This physical clustering directly motivates both the **Hounsfield Scale** and **Gray-Scale Windowing** in Topic 4.',
        ],
        sourceTag: '[L1 s26]',
      },
    ],
    technical: [
      {
        heading: 'Differential Derivation of Lambert-Beer’s Law (Tutorial 3 Bonus)',
        paragraphs: [
          'Tutorial 3 Exercise 2(d) asks you to derive the general inhomogeneous Lambert-Beer law directly from the differential attenuation relation $dI = -\\mu(x)I(x)\\,dx$:',
        ],
        steps: [
          '**Start from differential loss**: Across infinitesimal thickness $dx$, the change in beam intensity is $dI = -\\mu(x)I(x)\\,dx$.',
          '**Separate variables**: Divide both sides by $I(x)$ (assuming $I(x) > 0$) to isolate intensity on the left and position on the right: $\\frac{dI}{I} = -\\mu(x)\\,dx$.',
          '**Integrate from entry ($x = 0, I = I_0$) to exit ($x = D, I = I(D)$)**: $\\int_{I_0}^{I(D)} \\frac{dI}{I} = -\\int_0^D \\mu(x)\\,dx \\implies \\ln\\!\\left(\\frac{I(D)}{I_0}\\right) = -\\int_0^D \\mu(x)\\,dx$.',
          '**Exponentiate both sides**: $I(D) = I_0 \\exp\\!\\left(-\\int_0^D \\mu(x)\\,dx\\right)$. If $\\mu(x) = \\mu = \\text{const}$ (homogeneous), the integral simplifies to $\\mu D$, yielding $I = I_0 e^{-\\mu D}$.',
        ],
        sourceTag: '[L1 s21 · T3 p1, p3]',
        checkWithLecturer:
          'Slide [L1 s21] contains a wording typo: the bullet above the integral equation reads "If the object is homogeneous, i.e. μ = μ(x)". Spatially varying μ(x) actually defines an INHOMOGENEOUS object.',
      },
      {
        heading: 'Energy Dependence μ(E) in Water, Lead, and Carbon',
        paragraphs: [
          'Slides 23–25 plot linear attenuation (or atomic cross section) versus photon energy on log–log scales for three instructive materials:',
        ],
        bullets: [
          '**Water (*Wasser*, low-$Z$ soft-tissue proxy, [L1 s23 · N1 p3])**: Total attenuation is $\\mu = \\tau + \\sigma$ (Photo-Effect + Compton-Effect). At the bottom of the diagnostic window ($20\\text{ keV}$), **Photo-Effect** dominates strongly—soft photons are absorbed ~20× more strongly than harder photons. Around $\\sim 30\\text{ keV}$, Photo-Effect drops below Compton, so **Compton scattering** dominates the upper medical CT range ($30\\text{–}150\\text{ keV}$). **Pair generation** (*Paarbildung*) appears only above $\\sim 1\\text{ MeV}$.',
          '**Lead (*Blei*, high-$Z$ shielding material, [L1 s24 · N1 p3])**: Because photoelectric absorption increases drastically with atomic number $Z$, Lead shows vastly stronger attenuation than water ($\\mu \\approx 200\\text{ cm}^{-1}$ vs. water $\\approx 0.5\\text{ cm}^{-1}$ near $20\\text{–}30\\text{ keV}$), making thin lead plates ideal shielding. Sharp jumps mark the **L-edges** (*L-Kanten*, $\\sim 13\\text{–}16\\text{ keV}$) and the prominent **K-edge** (*K-Kante*, $\\sim 88\\text{ keV}$); Photo-Effect dominates in Lead up to $\\sim 0.5\\text{ MeV}$.',
          '**Carbon ($Z = N = 6$, [L1 s25])**: Shows the full microscopic breakdown into Photoelectric ($\\sigma_{\\text{PE}}$), Coherent scattering ($\\sigma_{\\text{COH}}$), Compton/inelastic scattering ($\\sigma_{\\text{INEL}}$), Pair production ($\\sigma_{\\text{PP}}$), and the sharp **K-orbital absorption edge** around $\\sim 0.28\\text{ keV}$ where photon energy just matches the K-shell electron binding energy.',
        ],
        keyTerms: [
          {
            term: 'Photoelectric effect',
            germanTerm: 'Photoeffekt',
            note: 'Complete photon absorption; drops steeply with energy; exhibits K/L-shell absorption edges [L1 s23–s25]',
          },
          {
            term: 'Compton scattering',
            germanTerm: 'Compton-Effekt',
            note: 'Inelastic photon deflection; dominates water/soft tissue across 30–150 keV diagnostic CT [L1 s23]',
          },
          {
            term: 'Absorption edge (K-edge / L-edge)',
            germanTerm: 'K-Kante / L-Kanten',
            note: 'Sudden jump in μ when photon energy just exceeds inner-shell electron binding energy [L1 s24–s25]',
          },
        ],
        sourceTag: '[L1 s23–s25 · N1 p3]',
        checkWithLecturer:
          'Two minor source slips to note: (1) Slide [L1 s25] misspells Carbon as "Crabon"; (2) Handwritten notes [N1 p3] write 20 keV attenuation values as "200 1/m" (lead) and "0.5 1/m" (water), whereas the slide y-axes on [L1 s23–s24] are clearly in cm⁻¹.',
      },
      {
        heading: 'Worked Example: Tutorial 3 Exact 3×3 Pixel Grid',
        paragraphs: [
          'Tutorial 3 Exercise 2(a–b) gives a $3 \\times 3$ pixel matrix of $1\\text{ cm} \\times 1\\text{ cm}$ squares with incident intensity $I_0 = 2$ and attenuation values (rows top-to-bottom): $[0.2, 1.0, 0.5]$, $[0.4, 0.6, 1.1]$, $[0.7, 0.5, 0.9]\\text{ cm}^{-1}$. For any piecewise-constant grid, $I = I_0 \\exp(-\\sum_i \\mu_i w_i)$:',
        ],
        bullets: [
          '**Ray 1 (Top row, horizontal $\\to$)**: Traverses $0.2, 1.0, 0.5$ with $w = 1\\text{ cm}$ each $\\implies \\varepsilon_1 = 1(0.2 + 1.0 + 0.5) = 1.700 \\implies I_1 = 2 e^{-1.7} \\approx 0.365$.',
          '**Ray 2 (Middle column, vertical $\\downarrow$)**: Traverses $1.0, 0.6, 0.5$ with $w = 1\\text{ cm}$ each $\\implies \\varepsilon_2 = 1(1.0 + 0.6 + 0.5) = 2.100 \\implies I_2 = 2 e^{-2.1} \\approx 0.245$.',
          '**Ray 3 (Bottom-left to top-right diagonal $\\nearrow$)**: Traverses $0.7, 0.6, 0.5$ along the $45^\\circ$ diagonal of each $1\\text{ cm}$ square, so each pixel chord length is $w = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\text{ cm}$ $\\implies \\varepsilon_3 = \\sqrt{2}(0.7 + 0.6 + 0.5) = 1.8\\sqrt{2} \\approx 2.546 \\implies I_3 = 2 e^{-1.8\\sqrt{2}} \\approx 0.157$.',
        ],
        sourceTag: '[T3 p2–p3]',
        examFocus:
          'The diagonal $\\sqrt{2}$ factor is a classic CT exam trap—never assume every pixel contributes length $w = 1\\text{ cm}$ when a ray enters obliquely!',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Core Attenuation Equations & Symbol-Reuse Warning',
        paragraphs: [
          'Keep all four Lambert-Beer definitions crystal clear, and explicitly label $\\tau$ in written solutions because slides 22 and 23 reuse $\\tau$ for two different physical quantities:',
        ],
        formulas: [
          {
            label: 'Inhomogeneous Lambert-Beer Law',
            latex: 'I(E_n) = I_0(E_n)\\exp\\!\\left(-\\int_0^D \\mu(E_n, x)\\,dx\\right)',
            caption: 'With μ(x, E, ρ, Z) = μ(x(ρ, Z), E) = μ(x, E) [L1 s21]',
          },
          {
            label: 'Transmission, Absorptance & Extinction',
            latex: '\\tau = \\frac{I(E)}{I_0(E)}, \\qquad \\alpha = 1 - \\tau, \\qquad \\varepsilon = -\\ln\\frac{I(E)}{I_0(E)} = \\int_0^D \\mu(E, x)\\,dx',
            caption: 'All three are dimensionless; ε linearizes the exponential [L1 s22]',
          },
          {
            label: 'Diagnostic Attenuation Decomposition',
            latex: '\\mu = \\tau_{\\text{photo}} + \\sigma_{\\text{Compton}}',
            caption: 'Slide [L1 s23] writes μ = τ + σ where τ = Photo-Effect and σ = Compton-Effect',
          },
        ],
        sourceTag: '[L1 s21–s23]',
        checkWithLecturer:
          'Symbol collision across consecutive slides: τ means Transmission (I/I₀) on [L1 s22], then means Photo-Effect linear attenuation coefficient on [L1 s23]. Always clarify in words or subscripts in exam solutions.',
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
        'Integrating dI/I = −μ(x)dx from 0 to D yields I(D) = I₀ exp(−∫₀ᴰ μ(x)dx), from which Transmission τ = I/I₀, Absorptance α = 1 − τ, and linear Extinction ε = −ln(I/I₀) = ∫₀ᴰ μ(x)dx follow.',
      fiveLines:
        '1. Start with differential loss across slab dx: dI = −μ(x) I(x) dx.\n2. Separate variables: dI / I = −μ(x) dx and integrate from (0, I₀) to (D, I(D)).\n3. Obtain ln(I(D)/I₀) = −∫₀ᴰ μ(x) dx, hence I(D) = I₀ exp(−∫₀ᴰ μ(x) dx).\n4. Define Transmission τ = I/I₀ and Absorptance α = 1 − τ.\n5. Define Extinction ε = −ln(I/I₀) = ∫₀ᴰ μ(x) dx, which linearizes attenuation for CT reconstruction.',
      fullParagraph:
        'When an X-ray beam of intensity I(x) traverses an infinitesimal tissue slab of thickness dx with linear attenuation coefficient μ(x), the intensity decreases proportionally: dI = −μ(x) I(x) dx. Separating variables gives dI/I = −μ(x) dx; integrating from entry x = 0 (intensity I₀) to exit x = D (intensity I(D)) yields ln(I(D)/I₀) = −∫₀ᴰ μ(x) dx. Exponentiating both sides produces the inhomogeneous Lambert-Beer law, I(E) = I₀(E) exp(−∫₀ᴰ μ(E, x) dx), which reduces to I = I₀ e^(−μD) for a homogeneous slab. From the measured ratio I/I₀, we define Transmission τ = I/I₀ (fraction passing through), Absorptance α = 1 − τ (fraction attenuated), and Extinction ε = −ln(I/I₀) = ∫₀ᴰ μ(x) dx—the linearized line integral required by CT reconstruction.',
      keyTerms: ['dI = −μ(x)I(x)dx', 'Inhomogeneous Lambert-Beer', 'Transmission τ', 'Absorptance α', 'Extinction ε'],
    },
    {
      id: 'ex-att-2',
      question:
        'Compare the energy-dependent attenuation curves of Water and Lead across the medical X-ray window (20–150 keV), explaining the roles of Photoelectric effect, Compton scattering, and absorption edges.',
      sourceTag: '[L1 s23–s24 · N1 p3]',
      oneSentence:
        'In low-Z water, photoelectric absorption dominates only below ~30 keV before Compton scattering takes over across CT energies, whereas in high-Z lead photoelectric absorption dominates up to ~0.5 MeV with sharp L- and K-edges (~88 keV) providing strong radiation shielding.',
      fiveLines:
        '- Total attenuation splits into μ = τ (Photo-Effect) + σ (Compton-Effect) in the diagnostic window (Pair generation begins only above ~1 MeV).\n- Water (low Z): Photo-Effect falls steeply (~20× stronger for soft photons) and crosses below Compton around ~30 keV, so Compton dominates most CT energies.\n- Lead (high Z): Much higher μ (~200 cm⁻¹ vs. ~0.5 cm⁻¹ for water at ~20–30 keV), making Lead ideal for shielding.\n- Absorption edges: Lead shows sharp L-edges (~13–16 keV) and a prominent K-edge (~88 keV) where photon energy unlocks inner-shell photoelectric absorption.',
      fullParagraph:
        'Across the 20–150 keV diagnostic X-ray window, total linear attenuation equals the sum of photoelectric absorption and Compton scattering (μ = τ + σ), while pair generation only begins above ~1 MeV and plays no role in CT. In low-atomic-number water (representative of soft tissue), photoelectric absorption falls steeply with increasing energy—causing soft photons to be absorbed roughly 20 times more strongly—and crosses below Compton scattering around ~30 keV, leaving Compton scattering dominant over most diagnostic CT energies. In contrast, high-atomic-number lead exhibits vastly stronger photoelectric absorption (around 200 cm⁻¹ near 20 keV vs. ~0.5 cm⁻¹ for water), dominating up to ~0.5 MeV and featuring sharp upward jumps at its L-edges (~13–16 keV) and K-edge (~88 keV) whenever photon energy surpasses the binding energy of inner-shell electrons.',
      keyTerms: ['μ = τ + σ', '~30 keV crossover in water', 'Compton dominance', 'Lead shielding', 'K-edge (~88 keV)', 'Pair generation (>1 MeV)'],
    },
    {
      id: 'ex-att-3',
      question:
        'Compute the transmitted intensity I for a 45° diagonal ray crossing three 1 cm × 1 cm pixels with μ = 0.7, 0.6, and 0.5 cm⁻¹ given incident intensity I₀ = 2.',
      sourceTag: '[T3 p2–p3]',
      oneSentence:
        'Because each diagonal pixel has chord length √2 cm, the extinction is ε = √2(0.7 + 0.6 + 0.5) = 1.8√2 ≈ 2.546, giving transmitted intensity I = 2·exp(−1.8√2) ≈ 0.157.',
      fiveLines:
        '- Each pixel is a 1 cm × 1 cm square, so a 45° diagonal traverses path length w = √(1² + 1²) = √2 cm per pixel.\n- Sum the discrete line integral: ε = √2 × (0.7 + 0.6 + 0.5) = 1.8√2 ≈ 2.5456.\n- Apply Lambert-Beer law with I₀ = 2: I = 2 · exp(−2.5456).\n- Evaluate numerically: I ≈ 2 × 0.0784 ≈ 0.157.\n- Notice that forgetting √2 would erroneously yield ε = 1.8 and I ≈ 0.331 (more than 2× too high).',
      fullParagraph:
        'For a discrete piecewise-constant pixel grid, the inhomogeneous Lambert-Beer law evaluates to I = I₀ exp(−Σ μᵢ wᵢ), where wᵢ is the true geometric path length inside pixel i. Since the ray crosses each 1 cm × 1 cm square diagonally from corner to corner, Pythagoras gives wᵢ = √(1² + 1²) = √2 cm per pixel rather than 1 cm. Summing the three intersected attenuation coefficients gives total extinction ε = √2 (0.7 + 0.6 + 0.5) = 1.8√2 ≈ 2.546. Substituting into Lambert-Beer with I₀ = 2 yields I = 2 exp(−1.8√2) ≈ 0.157.',
      keyTerms: ['Piecewise-constant sum', 'Diagonal path length √2 cm', 'Extinction ε = 1.8√2', 'I ≈ 0.157'],
    },
    {
      id: 'ex-att-4',
      question:
        'List the biological tissue attenuation coefficients at 60 keV from Lecture 1 and explain what clinical display challenge they reveal.',
      sourceTag: '[L1 s26]',
      oneSentence:
        'At 60 keV, Bone (0.4000 cm⁻¹) and Air (0.0002 cm⁻¹) span the extremes while Blood (0.2150), Brain (0.2100), Water (0.2030), and Fat (0.1850 cm⁻¹) sit so close together that soft tissues are hard to distinguish without normalized scaling and windowing.',
      fiveLines:
        '- Exact 60 keV ranking: Bone (0.4000) > Blood (0.2150) > Brain tissue (0.2100) > Water (0.2030) > Fat (0.1850) > Air (0.0002) cm⁻¹.\n- Bone attenuates nearly 2× as strongly as water; Air is nearly zero.\n- Blood, Brain, and Water differ by only 0.005–0.012 cm⁻¹ (a few percent).\n- Displayed linearly over the full Air-to-Bone span, soft organs merge into nearly indistinguishable gray values ("Hard distinguishable").\n- This directly motivates water-anchored Hounsfield Units and narrow soft-tissue windowing.',
      fullParagraph:
        'Lecture 1 slide 26 tabulates linear attenuation coefficients of key biological tissues at 60 keV: Bone (0.4000 cm⁻¹), Blood (0.2150 cm⁻¹), Brain tissue (0.2100 cm⁻¹), Water (0.2030 cm⁻¹), Fat (0.1850 cm⁻¹), and Air (0.0002 cm⁻¹). While Bone and Air occupy opposite ends of the attenuation spectrum, vital soft tissues—Blood, Brain, and Water—cluster tightly within just a few percent of one another. Consequently, mapping raw attenuation linearly from Air to Bone compresses all soft organs into nearly identical mid-gray levels, making them "hard distinguishable" to the human eye and directly motivating the Hounsfield Scale and gray-scale windowing.',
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
        'Slide [L1 s22] uses $\\tau = I/I_0$ for Transmission, while slide [L1 s23] reuses $\\tau$ for the Photo-Effect coefficient in $\\mu = \\tau + \\sigma$. Always define the symbol explicitly.',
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
      misconception: 'Confusing "homogeneous $\\mu = \\mu(x)$" from the typo on slide [L1 s21].',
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
        'Handwritten notes write low-energy attenuation values as "200 1/m" (lead) and "0.5 1/m" (water); the Lecture 1 slides [L1 s23–s24] plot linear attenuation in **cm⁻¹**, not m⁻¹.',
    },
  ],
};
