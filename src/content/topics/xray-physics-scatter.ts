import type { TopicData } from '../../types/study';

export const topicXrayPhysicsScatter: TopicData = {
  meta: {
    id: 'xray-physics-scatter',
    order: 2,
    title: 'X-Ray Physics, Scattered Radiation & Anti-Scatter Grids (ASG)',
    shortTitle: 'X-Ray Physics & ASG',
    goal: 'Relate X-ray wavelength, frequency, and photon energy in the medical range (20–150 keV), explain how scattered radiation degrades image contrast, and compare 1D vs. 2D Anti-Scatter Grids.',
    skimMinutes: 8,
    deepMinutes: 25,
    importance: 3,
    accent: 'amber',
    pipelineStage: 'source',
    prerequisiteTopicIds: ['ct-intro-motivation'],
    sourceLectures: ['L1', 'N1'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: 'X-rays are high-frequency electromagnetic waves obeying $c = \\lambda \\cdot f$ and photon energy $E = h \\cdot f$ (with $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$ and $h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$).',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'Medical X-ray imaging operates in the **$20\\text{–}150\\text{ keV}$** range, divided into **soft X-rays** ($\\sim 15\\text{–}60\\text{ keV}$, lower penetration, higher absorption) and **hard X-rays** ($\\sim 60\\text{–}150\\text{ keV}$, higher penetration).',
        sourceTag: '[L1 s16 · N1 p1]',
      },
      {
        text: 'In medical imaging, X-rays interact with tissue primarily through the **photoelectric effect** and **Compton scattering**.',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'Unwanted **scattered radiation** reaches the detector from deflected directions, acting as a hazy background veil that severely **reduces image contrast** (demonstrated on the 75 kV pelvis radiograph).',
        sourceTag: '[L1 s17–s19 · N1 p2]',
      },
      {
        text: 'A mechanical **Anti-Scatter Grid (ASG)** placed in front of the detector uses absorbing lamellae aligned with the primary beam to block oblique scattered photons (removing roughly 70–80% of scatter), at the cost of absorbing some primary radiation and requiring higher dose.',
        sourceTag: '[L1 s19–s20 · N1 p2]',
      },
      {
        text: 'ASGs come in **1D (linear)** and **2D (crossed/cellular)** geometries; 2D grids suppress scatter in both directions more effectively but are harder to align and attenuate more primary rays.',
        sourceTag: '[L1 s20 · N1 p2]',
      },
    ],
    mustRemember: [
      {
        text: 'Medical X-rays span $20\\text{–}150\\text{ keV}$ ($E = hf$, $c = \\lambda f$): soft X-rays ($15\\text{–}60\\text{ keV}$) are absorbed more strongly; hard X-rays ($60\\text{–}150\\text{ keV}$) penetrate thicker anatomy.',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'Scattered photons strike incorrect detector positions and add a background offset that lowers contrast; mechanical Anti-Scatter Grids (ASGs) absorb oblique scatter before it reaches the detector.',
        sourceTag: '[L1 s17–s19]',
      },
      {
        text: '1D vs. 2D ASG trade-off: 2D grids remove scatter in both planes better than 1D grids, but increase primary-beam blockage and demand stricter alignment.',
        sourceTag: '[L1 s20 · N1 p2]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-xray-em-wave',
      topicId: 'xray-physics-scatter',
      name: 'X-Ray Wave-Particle Relations',
      definition:
        'Electromagnetic radiation with $\\lambda \\approx 3 \\times 10^{-8}$ to $3 \\times 10^{-11}\\text{ m}$ and $f \\approx 10^5$ to $10^{10}\\text{ GHz}$, linked by $c = \\lambda f$ and $E = h f$.',
      prerequisiteIds: [],
      sourceTags: ['[L1 s16]'],
    },
    {
      id: 'c-soft-hard-xrays',
      topicId: 'xray-physics-scatter',
      name: 'Soft vs. Hard X-Rays',
      definition:
        'Subdivision of diagnostic X-rays into soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$, lower energy, stronger absorption) and hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$, higher energy, deeper penetration).',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s16]', '[N1 p1]'],
    },
    {
      id: 'c-scattered-radiation',
      topicId: 'xray-physics-scatter',
      name: 'Scattered Radiation',
      germanTerm: 'Streustrahlung',
      definition:
        'X-ray photons deflected from their original straight line by tissue interactions (especially Compton scattering) that hit wrong detector pixels and degrade image contrast.',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s17–s19]', '[N1 p2]'],
    },
    {
      id: 'c-asg',
      topicId: 'xray-physics-scatter',
      name: 'Anti-Scatter Grid (ASG)',
      germanTerm: 'Streustrahlenraster',
      definition:
        'Mechanical grid of X-ray-absorbing lamellae placed directly before the detector to transmit aligned primary rays while blocking oblique scattered photons.',
      prerequisiteIds: ['c-scattered-radiation'],
      sourceTags: ['[L1 s19–s20]', '[N1 p2]'],
    },
    {
      id: 'c-asg-1d-2d',
      topicId: 'xray-physics-scatter',
      name: '1D vs. 2D Anti-Scatter Grids',
      definition:
        'Linear 1D lamella grids attenuate scatter in one axis, whereas 2D crossed grids suppress scatter in both axes at the expense of higher primary absorption and tighter alignment requirements.',
      prerequisiteIds: ['c-asg'],
      sourceTags: ['[L1 s20]', '[N1 p2]'],
    },
  ],
  quiz: [
    {
      id: 'q-xray-1',
      topicId: 'xray-physics-scatter',
      type: 'mcq',
      prompt: 'What is the diagnostic photon energy range for medical X-ray imaging given in Lecture 1?',
      options: ['20–150 keV', '0.5–5 keV', '1–10 MeV', '150–500 keV'],
      correctIndex: 0,
      explanation:
        'Slide [L1 s16] explicitly specifies medical imaging X-rays in the range of 20–150 keV (split roughly into soft ~15–60 keV and hard ~60–150 keV).',
      sourceTag: '[L1 s16]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-xray-2',
      topicId: 'xray-physics-scatter',
      type: 'true-false',
      prompt:
        'True or False: Higher-frequency X-rays have shorter wavelengths and higher photon energies.',
      correctAnswer: true,
      justificationKey:
        'Because $c = \\lambda f$ (so $\\lambda = c/f$) and $E = h f$, increasing frequency decreases wavelength and increases photon energy.',
      explanation:
        'True. From $c = \\lambda f$ and $E = h f$, photon energy scales linearly with frequency and inversely with wavelength.',
      sourceTag: '[L1 s16]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-xray-3',
      topicId: 'xray-physics-scatter',
      type: 'mcq',
      prompt:
        'What is the primary image-quality consequence of scattered radiation reaching the X-ray detector?',
      options: [
        'Contrast is strongly reduced due to an unstructured background haze',
        'Bone edges become artificially sharpened by high-pass filtering',
        'Spatial resolution improves because more photons hit the detector',
        'Only low-density air regions are affected while soft tissue is unchanged',
      ],
      correctIndex: 0,
      explanation:
        'Scattered photons arrive from deflected trajectories and add an uninformative background signal across the detector, washing out contrast as shown in the 75 kV pelvis comparison.',
      sourceTag: '[L1 s17–s19]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-xray-4',
      topicId: 'xray-physics-scatter',
      type: 'fill-term',
      prompt:
        'Name the mechanical device placed in front of the detector to absorb obliquely arriving scattered photons while letting primary rays pass.',
      acceptedAnswers: [
        'anti-scatter grid',
        'anti scatter grid',
        'asg',
        'streustrahlenraster',
        'anti-scattering grid',
      ],
      hint: 'Abbreviated ASG in Lecture 1 [L1 s19–s20]',
      explanation:
        'Mechanical Anti-Scatter Grids (ASGs, German: Streustrahlenraster) use absorbing septa/lamellae to block oblique scattered radiation.',
      sourceTag: '[L1 s19–s20]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-xray-5',
      topicId: 'xray-physics-scatter',
      type: 'mcq',
      prompt:
        'Compared with a 1D Anti-Scatter Grid, what is the main trade-off of using a 2D Anti-Scatter Grid?',
      options: [
        'Stronger scatter suppression in both directions, but more primary-ray attenuation and stricter alignment sensitivity',
        'Zero absorption of primary photons while removing 100% of scatter',
        'Lower manufacturing complexity and no effect on patient dose',
        'It only works for soft X-rays below 20 keV',
      ],
      correctIndex: 0,
      explanation:
        '2D ASGs block scatter across both orthogonal axes more effectively than 1D grids, but the additional septa intercept more primary photons and require precise alignment.',
      sourceTag: '[L1 s20 · N1 p2]',
      bloomLevel: 'Analyze',
    },
  ],
};
