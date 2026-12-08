import type { TopicData } from '../../types/study';

export const topicCtIntroMotivation: TopicData = {
  meta: {
    id: 'ct-intro-motivation',
    order: 1,
    title: 'Clinical Motivation, CT Evolution & Radiography vs. CT',
    shortTitle: 'CT Motivation & Overview',
    goal: 'Distinguish 2D projection radiography from 3D slice-based Computed Tomography, explain why superposition limits conventional X-rays, and identify core clinical CT applications.',
    skimMinutes: 6,
    deepMinutes: 18,
    importance: 2,
    accent: 'sky',
    pipelineStage: 'acquisition',
    prerequisiteTopicIds: [],
    sourceLectures: ['L1', 'N1', 'T3'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: 'The overarching goal of medical imaging is to support medical decisions by delivering **2D/3D morphological (anatomical) information** and **functional/physiological information**.',
        sourceTag: '[L1 s6]',
      },
      {
        text: 'Conventional X-ray radiography collapses a 3D patient into a single 2D shadow image where each pixel brightness reflects the **sum of all attenuation along the ray**, causing overlapping structures to mask each other.',
        sourceTag: '[L1 s8, s17 · L2A s5 · T3 p1]',
      },
      {
        text: 'Computed Tomography reconstructs cross-sectional slices without anatomical superposition, enabling clear soft-tissue differentiation (e.g., brain ventricles, abdominal organs, vessels).',
        sourceTag: '[L1 s8–s9 · T3 p1]',
      },
      {
        text: 'CT spatial resolution and scan speed evolved dramatically from early 1974 head scans ($80 \\times 80$ matrix) to 2000 Spiral-CT ($512 \\times 512$ matrix, crisp sub-millimeter anatomy).',
        sourceTag: '[L1 s8–s9]',
      },
      {
        text: 'Modern 3D volumetric CT datasets power post-processing workflows including **Volume Rendering**, **CT Angiography** (vessel recognition), and **Virtual Colonoscopy**.',
        sourceTag: '[L1 s10–s14]',
      },
    ],
    mustRemember: [
      {
        text: 'Radiography integrates attenuation along the entire ray (2D superposition, bones prominent); CT resolves local attenuation $\\mu(x,y)$ per voxel in a 2D slice or 3D volume.',
        sourceTag: '[L1 s8 · L2A s4–s5 · T3 p1]',
      },
      {
        text: 'CT image matrices grew from $80 \\times 80$ (1974) to $512 \\times 512$ (Spiral-CT, 2000), transforming coarse outlines into diagnostic anatomical detail.',
        sourceTag: '[L1 s9]',
      },
      {
        text: 'Clinical CT supports both morphological diagnosis and 3D applications such as Volume Rendering, Angiography, and Virtual Colonoscopy.',
        sourceTag: '[L1 s6, s10–s14]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-medical-imaging-goal',
      topicId: 'ct-intro-motivation',
      name: 'Goal of Medical Imaging',
      definition:
        'Supporting clinical decisions by acquiring morphological (2D/3D anatomical structure) and functional (physiological process) information non-invasively.',
      prerequisiteIds: [],
      sourceTags: ['[L1 s6]', '[N1 p1]'],
    },
    {
      id: 'c-radiography-superposition',
      topicId: 'ct-intro-motivation',
      name: 'Projection Radiography (2D X-ray)',
      germanTerm: 'Röntgenprojektion',
      definition:
        'Single-angle X-ray projection where pixel brightness represents total integrated attenuation along the ray; individual tissues along the beam path cannot be separated.',
      prerequisiteIds: ['c-medical-imaging-goal'],
      sourceTags: ['[L1 s8, s17]', '[L2A s5]', '[T3 p1]'],
    },
    {
      id: 'c-ct-slice-imaging',
      topicId: 'ct-intro-motivation',
      name: 'Computed Tomography (CT)',
      germanTerm: 'Computertomographie',
      definition:
        'Cross-sectional imaging modality that acquires projections from many directions around the patient and mathematically reconstructs superposition-free 2D slices or 3D volumes.',
      prerequisiteIds: ['c-radiography-superposition'],
      sourceTags: ['[L1 s8–s9]', '[T3 p1]'],
    },
    {
      id: 'c-spiral-ct-evolution',
      topicId: 'ct-intro-motivation',
      name: 'CT Resolution Evolution (1974 vs. 2000 Spiral-CT)',
      definition:
        'Historical leap from early 1974 EMI-era $80 \\times 80$ pixel head slices to 1996/2000 $512 \\times 512$ Spiral-CT capable of rapid volumetric acquisition.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s8–s9]'],
    },
    {
      id: 'c-ct-3d-applications',
      topicId: 'ct-intro-motivation',
      name: '3D CT Clinical Applications (Volume Rendering, Angiography, Virtual Colonoscopy)',
      definition:
        'Volumetric visualization techniques computed from contiguous CT slices to inspect 3D surface/bone anatomy, recognize blood vessels (angiography), and navigate hollow organs (virtual colonoscopy).',
      prerequisiteIds: ['c-spiral-ct-evolution'],
      sourceTags: ['[L1 s10–s14]'],
    },
  ],
  quiz: [
    {
      id: 'q-intro-1',
      topicId: 'ct-intro-motivation',
      type: 'mcq',
      prompt:
        'Why can individual soft-tissue structures along a single ray NOT be differentiated in a conventional 2D X-ray radiograph?',
      options: [
        'Each pixel records only the summed attenuation along the entire ray path (superposition)',
        'Conventional X-rays do not interact with soft tissue at all',
        'Radiography uses lower photon energies than CT, which eliminates contrast',
        'Radiographic detectors can only display binary black-and-white bone masks',
      ],
      correctIndex: 0,
      explanation:
        'In standard X-ray radiography, brightness represents the total extinction $\\varepsilon$ summed over all tissues along the ray, so overlapping anatomical layers superimpose and single $\\mu$ values cannot be separated.',
      sourceTag: '[L1 s8, s17 · L2A s5 · T3 p1]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-intro-2',
      topicId: 'ct-intro-motivation',
      type: 'true-false',
      prompt:
        'True or False: According to Lecture 1, the sole goal of medical imaging is to produce morphological (anatomical) 2D/3D images.',
      correctAnswer: false,
      justificationKey:
        'Medical imaging supports medical decisions by providing BOTH morphological (2D/3D anatomical) AND functional (physiological) information.',
      explanation:
        'False. Slide [L1 s6] explicitly states that medical imaging delivers both morphological information and functional/physiological information to support clinical decisions.',
      sourceTag: '[L1 s6]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-intro-3',
      topicId: 'ct-intro-motivation',
      type: 'fill-term',
      prompt:
        'What matrix size characterized the 1974 early CT head image compared to the 2000 Spiral-CT $512 \\times 512$ image shown in Lecture 1?',
      acceptedAnswers: ['80x80', '80 x 80', '80×80', '80 by 80'],
      hint: 'Two-digit square matrix from 1974 [L1 s9]',
      explanation:
        'Slide [L1 s9] contrasts an early 1974 CT slice ($80 \\times 80$ pixels) against a 2000 Spiral-CT slice ($512 \\times 512$ pixels).',
      sourceTag: '[L1 s9]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-intro-4',
      topicId: 'ct-intro-motivation',
      type: 'match-pairs',
      prompt: 'Match each clinical CT visualization or modality from Lecture 1 to its primary role.',
      pairs: [
        { left: 'Volume Rendering', right: '3D shaded visualization of volumetric CT data' },
        { left: 'CT Angiography', right: '3D vascular visualization and vessel recognition' },
        { left: 'Virtual Colonoscopy', right: 'Non-invasive endoluminal fly-through of the colon' },
        { left: '2D Radiography', right: 'Single-projection shadow image with bone prominence' },
      ],
      explanation:
        'Slides [L1 s8–s14] showcase radiography alongside 3D CT Volume Rendering, Angiography, and Virtual Colonoscopy.',
      sourceTag: '[L1 s8, s10–s14]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-intro-5',
      topicId: 'ct-intro-motivation',
      type: 'mcq',
      prompt:
        'Which advantage does a CT slice image have over a standard chest or skull radiograph when evaluating subtle soft-tissue pathology?',
      options: [
        'Elimination of anatomical superposition by resolving local attenuation per voxel',
        'Complete elimination of X-ray exposure to the patient',
        'Replacement of ionizing radiation with magnetic fields',
        'Automatic removal of all image noise without filtering',
      ],
      correctIndex: 0,
      explanation:
        'By reconstructing cross-sectional slices from multi-angle projections, CT removes overlapping anatomy and exposes small attenuation differences between soft tissues.',
      sourceTag: '[L1 s8–s9 · T3 p1]',
      bloomLevel: 'Analyze',
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[T3 p1–p3]',
      issue:
        'Tutorial 3 (dated 19 Nov 2026) carries the running header "CT1: Tutorial 2" on all three pages; content corresponds to Tutorial 3.',
    },
  ],
};
