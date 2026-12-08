import type { TopicData } from '../../types/study';

export const topicHounsfieldWindowing: TopicData = {
  meta: {
    id: 'hounsfield-windowing',
    order: 4,
    title: 'Hounsfield Scale (HU) & Gray-Scale Windowing',
    shortTitle: 'Hounsfield Scale & Windowing',
    goal: 'Define relative attenuation in Hounsfield Units anchored to water, recall key anatomical HU ranges in English and German, and explain why gray-scale windowing is essential to visualize soft-tissue contrast.',
    skimMinutes: 7,
    deepMinutes: 20,
    importance: 3,
    accent: 'emerald',
    pipelineStage: 'display',
    prerequisiteTopicIds: ['attenuation-lambert-beer'],
    sourceLectures: ['L1', 'T3'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: 'Because absolute $\\mu$ values depend on X-ray energy and cluster tightly for soft tissues, CT normalizes attenuation relative to **water** (since the human body is ~60% water) via the **Hounsfield Scale**: $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$ [HU].',
        sourceTag: '[L1 s27]',
      },
      {
        text: 'By definition, **Water (*Wasser*) = $0\\text{ HU}$** and **Air (*Luft*) $\\approx -1000\\text{ HU}$** ($\\mu_{\\text{Air}} \\approx 0$).',
        sourceTag: '[L1 s27–s29]',
      },
      {
        text: 'Negative HU values represent tissues less attenuating than water: **Fat (*Fett*)** $\\approx -80$ to $-100\\text{ HU}$ and **Lung (*Lunge*)** $\\approx -550$ to $-950\\text{ HU}$.',
        sourceTag: '[L1 s28–s29]',
      },
      {
        text: 'Positive HU values span soft organs and bone: **Kidney (*Nieren*)** $20\\text{–}40\\text{ HU}$, **Pancreas** $30\\text{–}50\\text{ HU}$, **Blood (*Blut*)** $50\\text{–}60\\text{ HU}$, **Liver (*Leber*)** $50\\text{–}70\\text{ HU}$, **Spongy bone (*spongiöser Knochen*)** and **Compact bone (*kompakter Knochen*)** up to $+1000\\text{ HU}$ and above.',
        sourceTag: '[L1 s28–s29]',
      },
      {
        text: 'Because the human eye and monitor cannot distinguish thousands of gray levels across the full $[-1000, +1000+]\\text{ HU}$ span at once, **Windowing** maps a narrow diagnostic interval (e.g., $0\\text{–}80\\text{ HU}$ for abdominal soft tissue) onto the full black-to-white display scale.',
        sourceTag: '[L1 s29]',
      },
    ],
    mustRemember: [
      {
        text: 'Hounsfield formula: $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$ — anchors Water at $0\\text{ HU}$ and Air at $-1000\\text{ HU}$.',
        sourceTag: '[L1 s27]',
      },
      {
        text: 'Key order on the HU axis: Air ($-1000$) < Lung ($-950$ to $-550$) < Fat ($-100$ to $-80$) < Water ($0$) < Soft tissues ($+20$ to $+70$) < Bone (up to $+1000+$).',
        sourceTag: '[L1 s28–s29]',
      },
      {
        text: 'Windowing (e.g. zooming $0\\text{–}80\\text{ HU}$) spreads a small soft-tissue HU range across all visible gray shades so kidney, pancreas, blood, and liver become visually distinguishable.',
        sourceTag: '[L1 s29]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-hounsfield-scale',
      topicId: 'hounsfield-windowing',
      name: 'Hounsfield Scale (HU)',
      germanTerm: 'Hounsfield-Skala',
      definition:
        'Normalized CT attenuation scale defined as $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$, placing water at $0\\text{ HU}$ and air at $-1000\\text{ HU}$.',
      prerequisiteIds: ['c-tissue-mu-60kev'],
      sourceTags: ['[L1 s27–s28]'],
    },
    {
      id: 'c-hu-water-reference',
      topicId: 'hounsfield-windowing',
      name: 'Water as Reference Material',
      germanTerm: 'Wasser als Referenz',
      definition:
        'Water is chosen as the $0\\text{ HU}$ reference because the human body consists of roughly 60% water, centering most soft-tissue values near zero.',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L1 s27]'],
    },
    {
      id: 'c-windowing',
      topicId: 'hounsfield-windowing',
      name: 'HU Windowing',
      germanTerm: 'Fensterung',
      definition:
        'Mapping a selected sub-range of Hounsfield Units (such as $0\\text{–}80\\text{ HU}$ for soft organs) across the full display grayscale so subtle attenuation differences become clearly visible.',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L1 s29]'],
    },
    {
      id: 'c-voxel-gray-value',
      topicId: 'hounsfield-windowing',
      name: 'Voxel Gray Values',
      definition:
        'Each reconstructed 3D volume element (voxel) stores a local attenuation value (expressed in HU) displayed as a 2D pixel gray level in the slice image.',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L2A s4]', '[T3 p2]'],
    },
  ],
  quiz: [
    {
      id: 'q-hu-1',
      topicId: 'hounsfield-windowing',
      type: 'mcq',
      prompt:
        'Using the Hounsfield formula $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$, what HU value corresponds to a material with $\\mu = 0$ (ideal air)?',
      options: ['-1000 HU', '0 HU', '+1000 HU', '-100 HU'],
      correctIndex: 0,
      explanation:
        'Substituting $\\mu = 0$ yields $\\frac{0 - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000 = -1000\\text{ HU}$.',
      sourceTag: '[L1 s27, s29]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-hu-2',
      topicId: 'hounsfield-windowing',
      type: 'true-false',
      prompt:
        'True or False: Fat (*Fett*) has a positive Hounsfield Unit value slightly higher than water.',
      correctAnswer: false,
      justificationKey:
        'Fat attenuates X-rays LESS than water ($\\mu_{\\text{Fat}} = 0.185 < \\mu_{\\text{Water}} = 0.203\\text{ cm}^{-1}$), giving it a negative HU value around $-80$ to $-100\\text{ HU}$.',
      explanation:
        'False. Both the 60 keV table [L1 s26] and the Hounsfield scale [L1 s28–s29] place Fat (*Fett*) in the negative range around $-80$ to $-100\\text{ HU}$.',
      sourceTag: '[L1 s26, s28–s29]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-hu-3',
      topicId: 'hounsfield-windowing',
      type: 'match-pairs',
      prompt: 'Match each tissue (EN / DE) to its approximate Hounsfield range on Lecture 1 slide 29.',
      pairs: [
        { left: 'Air (Luft)', right: '-990 to -1000 HU' },
        { left: 'Lung (Lunge)', right: '-550 to -950 HU' },
        { left: 'Fat (Fett)', right: '-80 to -100 HU' },
        { left: 'Liver (Leber)', right: '+50 to +70 HU' },
      ],
      explanation:
        'Slide [L1 s29] gives Air (-990/-1000), Lung (-550/-950), Fat (-80/-100), Water (+4/-4), and within the 0–80 HU soft-tissue window: Kidney (20–40), Pancreas (30–50), Blood (50–60), and Liver (50–70).',
      sourceTag: '[L1 s29]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-hu-4',
      topicId: 'hounsfield-windowing',
      type: 'mcq',
      prompt:
        'Why is a narrow soft-tissue window (e.g., $0\\text{–}80\\text{ HU}$) required to separate kidney, pancreas, blood, and liver on screen?',
      options: [
        'All four organs fall inside a narrow ~50 HU band that would collapse into nearly identical mid-gray shades if the entire -1000 to +1000 HU range were displayed linearly',
        'Narrow windowing physically changes the X-ray tube voltage during display',
        'Narrow windowing removes Compton scatter from the raw projection data',
        'Organs above +80 HU cannot be reconstructed without windowing',
      ],
      correctIndex: 0,
      explanation:
        'Zooming the display grayscale onto 0–80 HU stretches small attenuation differences between soft organs across the full black-to-white contrast range.',
      sourceTag: '[L1 s29]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-hu-5',
      topicId: 'hounsfield-windowing',
      type: 'fill-term',
      prompt:
        'Which reference substance defines 0 HU because it makes up roughly 60% of the human body?',
      acceptedAnswers: ['water', 'wasser'],
      hint: 'Denominator of the Hounsfield formula [L1 s27]',
      explanation:
        'Water (*Wasser*) is the $0\\text{ HU}$ anchor in $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$.',
      sourceTag: '[L1 s27]',
      bloomLevel: 'Remember',
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L1 s27]',
      issue:
        'Minor spelling typos on slide: "whater" (~60% water) and "$\\mu_{\\text{Watter}}$" in the equation denominator.',
    },
  ],
};
