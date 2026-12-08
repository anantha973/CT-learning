import type { TopicData } from '../../types/study';

export const topicAttenuationLambertBeer: TopicData = {
  meta: {
    id: 'attenuation-lambert-beer',
    order: 3,
    title: 'X-Ray Attenuation, Lambert-Beer Law & Tissue Interactions',
    shortTitle: 'Lambert-Beer & Attenuation',
    goal: 'Apply the homogeneous and inhomogeneous Lambert-Beer law, distinguish Transmission, Absorptance, and Extinction, and explain how Photoelectric and Compton interactions shape $\\mu(E, Z, \\rho)$ across water, lead, carbon, and biological tissues.',
    skimMinutes: 10,
    deepMinutes: 30,
    importance: 3,
    accent: 'teal',
    pipelineStage: 'attenuation',
    prerequisiteTopicIds: ['xray-physics-scatter'],
    sourceLectures: ['L1', 'N1', 'T3'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: 'For a homogeneous material of thickness $D$, intensity decays exponentially via **Lambert-Beer’s law**: $I(E) = I_0(E) e^{-\\mu(E) D}$; for spatially varying tissue $\\mu(E, x)$, the exponent becomes a line integral: $I(E_n) = I_0(E_n) e^{-\\int_0^D \\mu(E_n, x)\\,dx}$.',
        sourceTag: '[L1 s21 · T3 p1]',
      },
      {
        text: 'Three fundamental dimensionless attenuation ratios are defined from $I$ and $I_0$: **Transmission** $\\tau = I/I_0$, **Absorptance** $\\alpha = 1 - \\tau$, and **Extinction** $\\varepsilon = -\\ln(I/I_0) = \\int_0^D \\mu\\,dx$.',
        sourceTag: '[L1 s22]',
      },
      {
        text: 'Taking the negative natural logarithm linearizes Beer-Lambert’s exponential law into an additive sum/integral of $\\mu$, which is the mathematical gateway to CT reconstruction.',
        sourceTag: '[L1 s22 · T3 p1–p2]',
      },
      {
        text: 'Total linear attenuation $\\mu = \\tau + \\sigma$ combines **Photoelectric absorption** ($\\tau$, dominant at low energy and high atomic number $Z$, showing sharp **K- and L-absorption edges**) and **Compton scattering** ($\\sigma$, dominant in water/soft tissue above $\\sim 30\\text{ keV}$), plus **pair production** above $1.022\\text{ MeV}$ (outside diagnostic CT).',
        sourceTag: '[L1 s23–s25 · N1 p3]',
      },
      {
        text: 'At $60\\text{ keV}$, biological tissues show very close $\\mu$ values — Blood ($0.2150\\text{ cm}^{-1}$), Brain ($0.2100\\text{ cm}^{-1}$), and Water ($0.2030\\text{ cm}^{-1}$) are **"hard distinguishable"** without precise quantitative scaling, whereas Bone ($0.4000\\text{ cm}^{-1}$) and Air ($0.0002\\text{ cm}^{-1}$) stand far apart.',
        sourceTag: '[L1 s26]',
      },
    ],
    mustRemember: [
      {
        text: 'Extinction $\\varepsilon = -\\ln(I/I_0) = \\int \\mu(x)\\,dx$ turns exponential attenuation into a linear sum along the ray.',
        sourceTag: '[L1 s21–s22 · T3 p1–p2]',
      },
      {
        text: 'In water (soft tissue), Photoelectric effect dominates at low keV while Compton scattering dominates across typical diagnostic CT energies; high-$Z$ Lead shows steep K- and L-absorption edges ideal for shielding.',
        sourceTag: '[L1 s23–s24 · N1 p3]',
      },
      {
        text: 'At 60 keV, Blood ($0.215$), Brain ($0.210$), and Water ($0.203\\text{ cm}^{-1}$) differ by only a few percent, directly motivating the Hounsfield Scale.',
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
        'Exponential attenuation law relating transmitted intensity to incident intensity: $I(E_n) = I_0(E_n) e^{-\\int_0^D \\mu(E_n, x)\\,dx}$, where $\\mu = \\mu(x, E, \\rho, Z)$ depends on position, photon energy, density, and atomic number.',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s21]', '[T3 p1]'],
    },
    {
      id: 'c-transmission-absorptance-extinction',
      topicId: 'attenuation-lambert-beer',
      name: 'Transmission ($\\tau$), Absorptance ($\\alpha$), and Extinction ($\\varepsilon$)',
      definition:
        'Transmission $\\tau = I(E)/I_0(E)$, Absorptance $\\alpha = 1 - \\tau$, and Extinction $\\varepsilon = -\\ln(I(E)/I_0(E))$, which equals the line integral of $\\mu$ along the ray.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L1 s22]', '[N1 p2]'],
    },
    {
      id: 'c-photoelectric-compton',
      topicId: 'attenuation-lambert-beer',
      name: 'Photoelectric Effect ($\\tau$) & Compton Scattering ($\\sigma$)',
      germanTerm: 'Photoeffekt & Compton-Effekt',
      definition:
        'Two dominant diagnostic X-ray interaction mechanisms summing to $\\mu = \\tau + \\sigma$; Photoelectric absorption drops steeply with energy except at K/L-shell edges, whereas Compton scattering varies slowly and dominates in water/soft tissue across diagnostic CT energies.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L1 s23–s25]', '[N1 p3]'],
    },
    {
      id: 'c-absorption-edges',
      topicId: 'attenuation-lambert-beer',
      name: 'K- and L-Shell Absorption Edges',
      definition:
        'Sharp upward jumps in the photoelectric attenuation curve when photon energy just exceeds the binding energy of K- or L-shell electrons (prominently shown in Lead and Carbon).',
      prerequisiteIds: ['c-photoelectric-compton'],
      sourceTags: ['[L1 s24–s25]'],
    },
    {
      id: 'c-tissue-mu-60kev',
      topicId: 'attenuation-lambert-beer',
      name: 'Biological Tissue Linear Attenuation at 60 keV',
      definition:
        'Measured $\\mu$ values at 60 keV: Bone $0.4000$, Blood $0.2150$, Brain $0.2100$, Water $0.2030$, Fat $0.1850$, Air $0.0002\\text{ cm}^{-1}$ — showing tight clustering among soft tissues.',
      prerequisiteIds: ['c-photoelectric-compton'],
      sourceTags: ['[L1 s26]'],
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
        'As shown on the water attenuation graph [L1 s23], the photoelectric curve drops steeply above ~30 keV, leaving Compton scattering as the dominant mechanism across diagnostic CT energies.',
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
      correctOrder: ['Bone (0.4000 /cm)', 'Blood (0.2150 /cm)', 'Water (0.2030 /cm)', 'Fat (0.1850 /cm)', 'Air (0.0002 /cm)'],
      explanation:
        'Slide [L1 s26] lists Bone (0.4000), Blood (0.2150), Brain (0.2100), Water (0.2030), Fat (0.1850), and Air (0.0002) $\\text{cm}^{-1}$.',
      sourceTag: '[L1 s26]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-att-4',
      topicId: 'attenuation-lambert-beer',
      type: 'fill-term',
      prompt:
        'What sudden jump appears in the lead attenuation curve when photon energy just exceeds the binding energy of the innermost electron shell?',
      acceptedAnswers: ['k-edge', 'k edge', 'k-absorption edge', 'k absorption edge', 'k-orbital absorption edge'],
      hint: 'Labeled on the lead and carbon attenuation curves [L1 s24–s25]',
      explanation:
        'When photon energy crosses the K-shell binding energy, K-shell electrons can suddenly undergo photoelectric absorption, causing a sharp jump called the K-edge.',
      sourceTag: '[L1 s24–s25]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-att-5',
      topicId: 'attenuation-lambert-beer',
      type: 'mcq',
      prompt:
        'In Tutorial 3’s $3 \\times 3$ pixel grid (pixel width $w$), a horizontal ray crosses three pixels with attenuation values $\\mu_1, \\mu_2, \\mu_3$. What is its extinction $\\varepsilon$?',
      options: [
        '$w(\\mu_1 + \\mu_2 + \\mu_3)$',
        '$\\mu_1 \\cdot \\mu_2 \\cdot \\mu_3 \\cdot w$',
        '$I_0 e^{-w(\\mu_1 + \\mu_2 + \\mu_3)}$',
        '$(\\mu_1 + \\mu_2 + \\mu_3) / w$',
      ],
      correctIndex: 0,
      explanation:
        'For piecewise-constant pixels of width $w$, the integral $\\int \\mu(x)\\,dx$ reduces to the discrete sum $w(\\mu_1 + \\mu_2 + \\mu_3)$.',
      sourceTag: '[T3 p1–p2 · L2A s5]',
      bloomLevel: 'Apply',
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L1 s21]',
      issue:
        'Slide text states "If the object is homogeneous, i.e. $\\mu = \\mu(x)$". Spatially varying $\\mu(x)$ actually describes an **inhomogeneous** object (likely a slide typo for "inhomogeneous").',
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
  ],
};
