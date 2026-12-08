import type { TopicData } from '../../types/study';

export const topicCtIntroMotivation: TopicData = {
  meta: {
    id: 'ct-intro-motivation',
    order: 1,
    title: 'Clinical Motivation, CT Evolution & Radiography vs. CT',
    shortTitle: 'CT Motivation & Overview',
    goal: 'Distinguish 2D projection radiography from 3D slice-based Computed Tomography, explain why superposition limits conventional X-rays, and identify CT system components and clinical applications.',
    skimMinutes: 6,
    deepMinutes: 18,
    importance: 2,
    accent: 'sky',
    pipelineStage: 'acquisition',
    prerequisiteTopicIds: [],
    sourceLectures: ['L1', 'N1', 'T3'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'The fundamental goal of medical imaging is to inspect the inside of humans or animals **non-invasively**—without opening the body, causing destruction, or hurting the patient.',
        sourceTag: '[L1 s6 · N1 p1]',
      },
      {
        text: 'Conventional 2D X-ray radiography collapses a 3D patient into a single projection shadow where overlapping structures along the beam path superimpose, causing **information loss in depth**.',
        sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      },
      {
        text: 'Computed Tomography (CT) rotates an X-ray tube and detector around the patient to acquire projections from many angles and reconstruct **superposition-free cross-sectional (axial) slices**.',
        sourceTag: '[L1 s7–s9 · N1 p1 · T3 p1]',
      },
      {
        text: 'CT spatial resolution leaped from early 1974 head scans (**$80 \\times 80$ matrix**) to 1996/2000 Spiral-CT (**$512 \\times 512$ matrix**), creating a clinical trade-off between **image resolution and radiation dose**.',
        sourceTag: '[L1 s8–s9 · N1 p1]',
      },
      {
        text: 'Contiguous 3D CT slices power modern post-processing workflows including **Volume Rendering**, contrast-enhanced **Cerebral Angiography** (e.g., brain aneurysms), and **Virtual Colonoscopy** (colon cancer screening).',
        sourceTag: '[L1 s10–s14 · N1 p1]',
      },
      {
        text: 'Key CT system hardware links the high-voltage generator, X-ray tube, rotating gantry, patient table, anti-scatter grid, detector array, and computer reconstruction console.',
        sourceTag: '[L1 s7, s17, s19 · T3 p1]',
      },
    ],
    mustRemember: [
      {
        text: '2D Radiography sums attenuation along a single ray direction (depth lost via superposition); CT resolves local attenuation $\\mu(x,y)$ in a cross-sectional slice.',
        sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      },
      {
        text: 'CT image matrices progressed from $80 \\times 80$ pixels (1974) to $512 \\times 512$ pixels (2000 Spiral-CT); finer resolution demands more X-ray exposure, requiring a balance with radiation protection.',
        sourceTag: '[L1 s8–s9 · N1 p1]',
      },
      {
        text: '3D CT post-processing enables multi-planar views (axial, sagittal), Volume Rendering, contrast-agent vessel extraction (cerebral aneurysm), and Virtual Colonoscopy.',
        sourceTag: '[L1 s9–s14 · N1 p1]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-medical-imaging-goal',
      topicId: 'ct-intro-motivation',
      name: 'Goal of Medical Imaging',
      definition:
        'Non-invasively inspecting the internal anatomy of living patients without opening the body, destroying tissue, or causing pain.',
      prerequisiteIds: [],
      sourceTags: ['[L1 s6]', '[N1 p1]'],
    },
    {
      id: 'c-radiography-superposition',
      topicId: 'ct-intro-motivation',
      name: 'Projection Radiography (2D X-ray)',
      germanTerm: 'Röntgenprojektion',
      definition:
        'Single-angle X-ray projection collapsing a 3D object onto a 2D detector; overlapping tissues along each ray superimpose so depth information is lost and high-attenuation bone dominates.',
      prerequisiteIds: ['c-medical-imaging-goal'],
      sourceTags: ['[L1 s8, s17]', '[N1 p1]', '[T3 p1]'],
    },
    {
      id: 'c-ct-slice-imaging',
      topicId: 'ct-intro-motivation',
      name: 'Computed Tomography (CT)',
      germanTerm: 'Computertomographie',
      definition:
        'Cross-sectional imaging modality that rotates an X-ray tube and detector around the patient and mathematically reconstructs superposition-free 2D axial slices and 3D volumes.',
      prerequisiteIds: ['c-radiography-superposition'],
      sourceTags: ['[L1 s7–s9]', '[N1 p1]', '[T3 p1]'],
    },
    {
      id: 'c-ct-system-components',
      topicId: 'ct-intro-motivation',
      name: 'CT System Components',
      definition:
        'Integrated imaging chain comprising high-voltage generator, X-ray tube, aperture/collimation, rotating gantry, patient table, anti-scatter grid, detector array, and reconstruction workstation.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s7, s17, s19]', '[T3 p1]'],
    },
    {
      id: 'c-spiral-ct-evolution',
      topicId: 'ct-intro-motivation',
      name: 'CT Resolution Evolution (1974 vs. 2000 Spiral-CT)',
      definition:
        'Historical progression from 1974 $80 \\times 80$ pixel head slices to 1996/2000 $512 \\times 512$ Spiral-CT volumetric imaging, trading higher spatial detail against increased radiation exposure.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s8–s9]', '[N1 p1]'],
    },
    {
      id: 'c-ct-3d-applications',
      topicId: 'ct-intro-motivation',
      name: '3D CT Clinical Applications (Volume Rendering, Angiography, Virtual Colonoscopy)',
      definition:
        'Computer post-processing of stacked CT slices to produce 3D shaded surfaces, highlight contrast-filled cerebral vessels (aneurysm detection), and navigate the colon lumen (colon cancer screening).',
      prerequisiteIds: ['c-spiral-ct-evolution'],
      sourceTags: ['[L1 s10–s14]', '[N1 p1]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Why Medical Imaging Exists: Looking Inside Without Destruction',
        paragraphs: [
          'Traditionally, finding out what lies inside an opaque object required cutting it open—which causes destruction. Lecture 1 opens with the core clinical motivation of medical imaging: *"We are curious how we, other people, animals, etc., look inside ... but we don\'t like to (be) hurt!"*',
          'X-ray imaging and Computed Tomography solve this non-invasively by sending penetrating ionizing radiation through the body and measuring how much radiation emerges on the far side.',
        ],
        keyTerms: [
          {
            term: 'Non-invasive inspection',
            note: 'Looking inside the patient without surgically opening the body',
          },
          {
            term: 'Ionizing X-ray radiation',
            germanTerm: 'Ionisierende Röntgenstrahlung',
            note: 'Penetrating electromagnetic waves used in both radiography and CT',
          },
        ],
        sourceTag: '[L1 s6 · N1 p1]',
        examFocus:
          'Frame CT as a non-invasive diagnostic tool that replaces exploratory destruction while requiring careful control of ionizing radiation dose.',
      },
      {
        heading: 'The Shadow Problem: Why a Single X-Ray Loses Depth',
        paragraphs: [
          'Imagine holding your hand between a flashlight and a wall: you see a crisp 2D silhouette, yet you cannot tell whether a small pebble is sitting on the palm or on the back of the hand. A conventional X-ray radiograph behaves the same way—every pixel only records the **total attenuation accumulated along the entire straight ray** from tube to detector.',
          'Because dense bone attenuates X-rays far more strongly than soft tissue, ribs, spine, or skull bones dominate a 2D radiograph and can completely hide a subtle soft-tissue lesion sitting directly behind them. As Mirko\'s lecture notes summarize, projection causes **information loss**: *"you only see the most visible point on the path."*',
        ],
        bullets: [
          '**2D Skull Radiograph**: Bones stand out sharply, while subtle internal brain structures are overlaid and obscured.',
          '**Axial CT Slice**: Cuts cleanly across the head orthogonally to the body axis, revealing brain parenchyma, ventricles, and sulci free of skull superposition.',
        ],
        sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      },
    ],
    technical: [
      {
        heading: 'CT Scanner Hardware Architecture & Image Formation Chain',
        paragraphs: [
          'Tutorial 3 Exercise 1(a) asks you to identify the key components of a CT system and explain each component\'s role in image formation. Combining the scanner cross-section and radiography chain in Lecture 1, a CT acquisition proceeds along a tightly synchronized physical pipeline:',
        ],
        steps: [
          '**High-Voltage Generator & X-Ray Tube**: Supplies electrical power to generate a polychromatic X-ray beam directed through an aperture/collimator toward the patient.',
          '**Rotating Gantry & Patient Table**: Mechanically rotates the X-ray tube and opposing detector array around the patient inside the ring bore while translating the table along the body axis (enabling multi-slice / Spiral-CT volumes).',
          '**Patient & Anti-Scatter Grid (ASG)**: X-rays traverse the body and attenuate differently by tissue; an anti-scatter grid placed ahead of the detector blocks oblique scattered photons that would degrade contrast.',
          '**X-Ray Detector Array**: Converts transmitted X-ray photon intensity at each angular view into digital projection measurements.',
          '**Computer Reconstruction & Post-Processing Workstation**: Solves the inverse reconstruction problem to turn multi-angle 1D/2D projections into axial slices, multi-planar reformats (sagittal/coronal), and 3D visualizations.',
        ],
        sourceTag: '[L1 s7, s17, s19 · N1 p1 · T3 p1]',
        examFocus:
          'When answering Tutorial 3 Exercise 1(a), walk sequentially from source → gantry/patient → detector → computer reconstruction so no hardware block is missed.',
      },
      {
        heading: 'From 1974 Head Scans (80 × 80) to 2000 Spiral-CT (512 × 512)',
        paragraphs: [
          'Lecture 1 illustrates the dramatic engineering evolution of CT using side-by-side head scans from 1974, 1996, and 2000. Early 1974 axial and sagittal reconstructions used an **$80 \\times 80$ pixel matrix**, yielding coarse, stair-stepped blocks where only gross anatomy was recognizable.',
          'By 1996–2000, **Spiral-CT** with a **$512 \\times 512$ pixel matrix** produced sharp axial and sagittal head/neck views resolving fine cervical vertebrae, brainstem boundaries, nasal airways, and cortical folds. Because slices are acquired densely along the body axis, post-processing can slice the volume in any orientation (axial, sagittal, coronal).',
        ],
        keyTerms: [
          {
            term: 'Axial slice',
            germanTerm: 'Axialschnitt',
            note: 'Cross-section orthogonal to the head-to-foot body axis',
          },
          {
            term: 'Spiral-CT',
            note: 'Continuous gantry rotation with table translation producing 512 × 512 volumetric datasets',
          },
        ],
        sourceTag: '[L1 s8–s9 · N1 p1]',
        examFocus:
          'Memorize the exact benchmark matrices from [L1 s9]: **80 × 80 (1974)** vs. **512 × 512 (2000 Spiral-CT)**, and always mention the **resolution vs. radiation dose compromise** from [N1 p1].',
      },
      {
        heading: 'Clinical 3D Post-Processing Applications',
        paragraphs: [
          'Once a stack of high-resolution axial slices forms a 3D voxel volume, specialized rendering algorithms extract diagnostic structures directly for clinicians:',
        ],
        bullets: [
          '**Volume Rendering ([L1 s10])**: Projects 3D shaded anatomy from volumetric CT data to inspect complex spatial relationships (e.g., skeletal structures and trauma).',
          '**Contrast-Enhanced Cerebral Angiography ([L1 s11–s12 · N1 p1])**: Injection of a **contrast agent** highlights blood vessels so computer segmentation can isolate a **brain aneurysm** (a bulging vessel that could rupture and trigger a stroke).',
          '**Virtual Colonoscopy ([L1 s13–s14 · N1 p1])**: Reconstructs an endoluminal "virtual fly-through" inside the air-filled colon (intestine) to detect polyps and **colon cancer** non-invasively.',
        ],
        sourceTag: '[L1 s10–s14 · N1 p1 · T3 p1]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Pixel Count Scaling & Resolution–Dose Trade-Off',
        paragraphs: [
          'Moving from an $80 \\times 80$ matrix (1974) to a $512 \\times 512$ matrix (2000 Spiral-CT) increases linear resolution by a factor of $6.4$ along each axis and multiplies the number of pixels per slice by nearly $41\\times$:',
        ],
        formulas: [
          {
            label: 'Pixel Count Growth (1974 → 2000)',
            latex: '\\frac{512 \\times 512}{80 \\times 80} = \\frac{262{,}144}{6{,}400} = 40.96',
            caption: 'Each slice holds ~41× more spatial samples in 2000 Spiral-CT than in 1974 [L1 s9]',
          },
        ],
        bullets: [
          '**Radiation Protection Constraint**: As emphasized in [N1 p1], pushing for higher spatial resolution requires more X-ray photons (higher radiation dose) to maintain image quality. Clinical protocols therefore always strike a **compromise between image quality and radiation protection**.',
          '**Foundational Course References ([L1 s4 · N1 p1])**: Key CT textbooks listed on slide 4 include Kalender (2005), Buzug (2006), Dössel (2000), and Kak & Slaney (1988, noted in class as *"a bible for CT"*).',
        ],
        sourceTag: '[L1 s4, s9 · N1 p1]',
        checkWithLecturer:
          'Tutorial 3 (19 Nov 2026) carries the running page header "CT1: Tutorial 2" on pages 1–3; confirm official tutorial numbering with the teaching assistant if referencing exercise sheets in exam prep.',
      },
    ],
  },
  compareTables: [
    {
      title: 'Standard 2D X-Ray Radiography vs. Computed Tomography (CT)',
      caption: 'Directly structured around Tutorial 3 Exercise 1(c) evaluation criteria [L1 s8–s9, s17 · N1 p1 · T3 p1]',
      columns: ['2D X-Ray Radiography', 'Computed Tomography (CT)'],
      rows: [
        {
          criterion: 'Imaging Technique',
          values: [
            'Single fixed projection angle; beam passes once through patient onto flat detector',
            'Rotating X-ray tube and detector acquire projections from many angles around patient, followed by computer reconstruction',
          ],
          sourceTag: '[L1 s7, s17 · N1 p1 · T3 p1]',
        },
        {
          criterion: 'Dimensionality',
          values: [
            '2D planar shadow image collapsing the 3D body into one plane',
            '2D cross-sectional (axial) slices stacked into a full 3D volumetric dataset',
          ],
          sourceTag: '[L1 s8–s10 · T3 p1]',
        },
        {
          criterion: 'Depth Information',
          values: [
            'Lost due to anatomical superposition along each ray ("only see most visible point")',
            'Fully resolved—each voxel stores local attenuation at its true 3D spatial position',
          ],
          sourceTag: '[L1 s8 · N1 p1 · T3 p1]',
        },
        {
          criterion: 'Resolution & Soft-Tissue Detail',
          values: [
            'High planar sharpness for dense bone, but poor soft-tissue contrast due to overlapping layers',
            'Superposition-free soft-tissue differentiation (e.g., brain ventricles, organs); modern matrix ~512 × 512 pixels per slice',
          ],
          sourceTag: '[L1 s8–s9 · N1 p1 · T3 p1]',
        },
        {
          criterion: 'Post-Processing & Dose Trade-Off',
          values: [
            'Limited to 2D display processing; typically lower radiation exposure',
            'Supports sagittal/coronal reformatting, Volume Rendering, Angiography, Virtual Colonoscopy; higher resolution requires higher X-ray dose',
          ],
          sourceTag: '[L1 s9–s14 · N1 p1]',
        },
      ],
    },
    {
      title: 'Historical CT Evolution: 1974 Early CT vs. 2000 Spiral-CT',
      caption: 'Benchmark comparison from Lecture 1 [L1 s8–s9 · N1 p1]',
      columns: ['1974 Early Head CT', '2000 Spiral-CT'],
      rows: [
        {
          criterion: 'Image Matrix Size',
          values: ['80 × 80 pixels (6,400 pixels/slice)', '512 × 512 pixels (262,144 pixels/slice)'],
          sourceTag: '[L1 s9]',
        },
        {
          criterion: 'Anatomical Visual Quality',
          values: [
            'Coarse, blocky axial and sagittal views; fine borders pixelated',
            'Crisp axial and sagittal anatomy clearly resolving spine, brainstem, ventricles, and nasal structures',
          ],
          sourceTag: '[L1 s8–s9]',
        },
        {
          criterion: '3D Post-Processing Readiness',
          values: [
            'Limited thick slices; poor multi-planar continuity',
            'Dense volumetric acquisition enabling Volume Rendering, Angiography, and Virtual Colonoscopy',
          ],
          sourceTag: '[L1 s9–s14]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'ex-intro-1',
      question:
        'Describe the key components of a CT system and explain the role of each component in image formation.',
      sourceTag: '[L1 s7, s17, s19 · T3 p1]',
      oneSentence:
        'A CT system combines a generator, rotating X-ray tube, collimator/aperture, patient table, anti-scatter grid, detector array, and reconstruction computer to turn multi-angle attenuation measurements into cross-sectional slices.',
      fiveLines:
        '1. High-voltage generator & X-ray tube: produce the controlled X-ray fan beam directed through an aperture toward the patient.\n2. Rotating gantry & patient table: sweep the tube–detector pair around the patient from many angles while advancing the patient axially.\n3. Anti-scatter grid (ASG): sits before the detector to block oblique scattered photons and preserve contrast.\n4. Detector array: measures the transmitted X-ray intensities across each angular view.\n5. Reconstruction computer & console: calculates local attenuation slices and renders 2D/3D diagnostic views.',
      fullParagraph:
        'Image formation in Computed Tomography relies on a coordinated physical and computational chain. First, a high-voltage generator powers an X-ray tube mounted inside a circular rotating gantry, where an aperture shapes the beam toward a patient positioned on a movable table. As the gantry rotates around the patient, X-rays traverse the body from many directions and are attenuated according to local tissue properties. Directly in front of the opposing detector array, an anti-scatter grid absorbs oblique scattered photons that would otherwise add image fog and degrade contrast. The detector array converts the transmitted primary X-rays into digital projection profiles at every angle, and the computer workstation mathematically reconstructs these projections into superposition-free axial slices and 3D clinical visualizations.',
      keyTerms: [
        'Generator',
        'X-ray tube',
        'Rotating gantry',
        'Patient table',
        'Anti-scatter grid',
        'Detector array',
        'Reconstruction computer',
      ],
    },
    {
      id: 'ex-intro-2',
      question:
        'Explain the fundamental differences between a standard 2D X-ray radiograph and a CT image regarding imaging technique, dimensionality, resolution, and depth information.',
      sourceTag: '[L1 s8–s9, s17 · N1 p1 · T3 p1]',
      oneSentence:
        'Standard radiography captures a single-angle 2D shadow that loses depth through superposition, whereas CT acquires multi-angle projections to reconstruct superposition-free 2D slices and 3D volumes with superior soft-tissue clarity.',
      fiveLines:
        '- Imaging technique: Radiography takes one fixed projection; CT rotates tube and detector around the patient and reconstructs mathematically.\n- Dimensionality: Radiography outputs a flat 2D projection; CT outputs 2D axial slices that stack into 3D volumes.\n- Depth information: Radiography collapses all structures along a ray into one pixel (depth lost); CT resolves exact spatial location per voxel.\n- Resolution & contrast: Radiography highlights high-contrast bone but obscures overlapping soft tissue; CT (512 × 512 matrix) separates subtle soft tissues like brain ventricles and organs.',
      fullParagraph:
        'Standard X-ray radiography and Computed Tomography differ fundamentally across four diagnostic dimensions. In imaging technique, radiography acquires a single shadow projection from one direction, whereas CT rotates an X-ray source and detector around the patient to gather many angular views for computer reconstruction. In dimensionality, radiography yields a 2D planar image, while CT generates cross-sectional axial slices that combine into a 3D volume suitable for sagittal reformatting and 3D rendering. Regarding depth information, a radiograph integrates all attenuation along each ray, causing anatomical superposition where dense bones mask underlying soft tissue; CT eliminates this superposition and assigns local attenuation to every spatial coordinate. Finally, while modern CT achieves crisp 512 × 512 slice matrices with excellent soft-tissue differentiation, achieving finer resolution requires higher radiation exposure than a single plain radiograph.',
      keyTerms: [
        'Superposition',
        'Multi-angle projection',
        'Axial slice',
        '3D volume',
        '512 × 512 matrix',
        'Soft-tissue contrast',
      ],
    },
    {
      id: 'ex-intro-3',
      question:
        'What are primary clinical applications of modern 3D CT shown in Lecture 1, and what role do contrast agents and post-processing play?',
      sourceTag: '[L1 s8–s14 · N1 p1 · T3 p1]',
      oneSentence:
        'Beyond axial brain and lung diagnosis, volumetric CT enables 3D Volume Rendering, contrast-enhanced cerebral angiography to detect aneurysms, and Virtual Colonoscopy to screen for colon cancer.',
      fiveLines:
        '- Cross-sectional diagnosis: Axial brain, head/neck, and thorax/lung imaging free from bone superposition.\n- Multi-planar reformatting: Reconstructing sagittal or arbitrary views from stacked Spiral-CT slices.\n- Volume Rendering: 3D shaded visualization of complex bony and internal structures.\n- Cerebral CT Angiography: Contrast agent highlights blood vessels so computers can isolate brain aneurysms that risk causing stroke.\n- Virtual Colonoscopy: Non-invasive 3D fly-through inside the colon lumen to detect colon cancer.',
      fullParagraph:
        'Modern volumetric CT supports a wide range of clinical applications beyond basic axial cross-sections of the head, neck, and lungs. Because Spiral-CT captures dense 512 × 512 slice stacks, computer post-processing can reformat arbitrary viewing planes (such as sagittal views) and generate 3D Volume Renderings of complex anatomy. When combined with an intravascular contrast agent, CT Angiography increases vessel attenuation so software can extract and display cerebral arteries in 3D, allowing clinicians to detect brain aneurysms before they cause a stroke. Similarly, Virtual Colonoscopy uses 3D surface rendering of the colon lumen to perform a non-invasive virtual journey through the intestine to identify colon cancer.',
      keyTerms: [
        'Volume Rendering',
        'CT Angiography',
        'Contrast agent',
        'Brain aneurysm',
        'Virtual Colonoscopy',
        'Colon cancer',
      ],
    },
    {
      id: 'ex-intro-4',
      question:
        'Why is spatial resolution in clinical CT always a compromise rather than simply maximized arbitrarily?',
      sourceTag: '[L1 s9 · N1 p1]',
      oneSentence:
        'Increasing CT spatial resolution requires more X-ray radiation exposure to maintain image quality, forcing a clinical compromise between diagnostic detail and radiation protection.',
      fiveLines:
        '- CT uses ionizing X-ray radiation, which carries biological risk to living tissue.\n- Historical matrices grew from 80 × 80 (1974) to 512 × 512 (2000 Spiral-CT) to reveal finer anatomical structures.\n- Finer voxels demand higher X-ray photon flux to keep noise low and preserve diagnostic clarity.\n- Therefore, clinical CT protocols must balance sufficient spatial resolution against strict radiation protection limits.',
      fullParagraph:
        'Although CT technology advanced from coarse 80 × 80 pixel slices in 1974 to crisp 512 × 512 Spiral-CT slices by 2000, spatial resolution cannot be increased without limit in clinical practice. CT relies on ionizing X-ray radiation, which poses potential harm to living organisms. Achieving higher spatial resolution with acceptable image quality requires delivering more X-ray radiation to the patient; consequently, every clinical CT protocol represents a deliberate compromise between diagnostic image quality and patient radiation protection.',
      keyTerms: ['80 × 80 vs. 512 × 512', 'Ionizing radiation', 'Radiation protection', 'Image quality compromise'],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-intro-1',
      misconception: 'A CT scanner directly photographs a 2D slice of the patient just like a camera inside the body.',
      correction:
        'A CT scanner never measures a slice image directly; it measures 1D/2D X-ray attenuation projections from many angles around the patient and uses computer reconstruction to compute the slice.',
      sourceTag: '[L1 s7–s8 · N1 p1 · T3 p1]',
    },
    {
      id: 'cm-intro-2',
      misconception: 'Conventional X-ray radiography cannot detect soft tissues at all.',
      correction:
        'X-rays do attenuate in soft tissues, but because a 2D radiograph sums all attenuation along each ray, dense bones and overlapping organs mask subtle soft-tissue differences.',
      sourceTag: '[L1 s8, s17 · N1 p1]',
    },
    {
      id: 'cm-intro-3',
      misconception: 'CT Angiography shows blood vessels brightly purely because blood naturally has bone-like attenuation.',
      correction:
        'Unenhanced blood has attenuation very close to water and brain tissue; CT Angiography relies on administering a **contrast agent** to highlight the vascular tree before computer extraction.',
      sourceTag: '[L1 s11–s12, s26 · N1 p1]',
    },
    {
      id: 'cm-intro-4',
      misconception: 'Increasing the CT matrix from 80 × 80 to 512 × 512 improves image quality with zero downside.',
      correction:
        'Higher resolution demands higher X-ray exposure to preserve image quality, creating an unavoidable clinical trade-off with radiation protection.',
      sourceTag: '[L1 s9 · N1 p1]',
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
        'Each pixel records only the summed attenuation along the entire ray path (anatomical superposition)',
        'Conventional X-rays do not interact with soft tissue at all',
        'Radiography uses non-ionizing magnetic fields instead of X-rays',
        'Radiographic detectors can only display binary bone masks',
      ],
      correctIndex: 0,
      explanation:
        'In standard 2D radiography, each detector pixel sums all attenuation along the beam path, causing overlapping structures to superimpose and depth information to be lost.',
      sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-intro-2',
      topicId: 'ct-intro-motivation',
      type: 'true-false',
      prompt:
        'True or False: According to Lecture 1 [L1 s6], the goal of medical imaging is to inspect the inside of humans or animals non-invasively without causing destruction or hurting the patient.',
      correctAnswer: true,
      justificationKey:
        'Slide [L1 s6] contrasts traditional destructive internal inspection against non-invasive medical imaging ("we don\'t like to be hurt").',
      explanation:
        'True. Slide [L1 s6] and [N1 p1] establish non-invasive internal inspection without opening or hurting the body as the core goal of medical imaging.',
      sourceTag: '[L1 s6 · N1 p1]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-intro-3',
      topicId: 'ct-intro-motivation',
      type: 'fill-term',
      prompt:
        'What matrix size characterized the 1974 early CT head image contrasted against the 2000 Spiral-CT $512 \\times 512$ image in Lecture 1?',
      acceptedAnswers: ['80x80', '80 x 80', '80×80', '80 by 80'],
      hint: 'Two-digit square pixel matrix from 1974 [L1 s9]',
      explanation:
        'Slide [L1 s9] directly compares a 1974 $80 \\times 80$ pixel head CT (axial and sagittal) with a 2000 $512 \\times 512$ Spiral-CT.',
      sourceTag: '[L1 s9]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-intro-4',
      topicId: 'ct-intro-motivation',
      type: 'match-pairs',
      prompt: 'Match each clinical CT visualization or modality from Lecture 1 to its primary diagnostic role.',
      pairs: [
        { left: 'Volume Rendering', right: '3D shaded surface visualization from stacked CT slices' },
        { left: 'Cerebral CT Angiography', right: 'Contrast-enhanced 3D extraction of brain vessels (aneurysm)' },
        { left: 'Virtual Colonoscopy', right: 'Non-invasive endoluminal fly-through for colon cancer detection' },
        { left: '2D Radiography', right: 'Single-angle projection shadow with depth superposition' },
      ],
      explanation:
        'Slides [L1 s8, s10–s14] and [N1 p1] showcase 2D radiography alongside 3D Volume Rendering, contrast-enhanced cerebral angiography (aneurysms), and Virtual Colonoscopy (colon cancer).',
      sourceTag: '[L1 s8, s10–s14 · N1 p1]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-intro-5',
      topicId: 'ct-intro-motivation',
      type: 'mcq',
      prompt:
        'What clinical pathology is highlighted in the Lecture 1 "Do you recognize what it is?" 3D angiography slides [L1 s11–s12], and what agent was used to make it visible?',
      options: [
        'A brain aneurysm made visible with a contrast agent',
        'A rib fracture detected without any contrast agent',
        'A colon polyp inspected via virtual colonoscopy',
        'A kidney stone imaged at 80 × 80 resolution',
      ],
      correctIndex: 0,
      explanation:
        'Mirko\'s notes [N1 p1] identify slides [L1 s11–s12] as a brain aneurysm (which might lead to a stroke) highlighted using a contrast agent and extracted by computer post-processing.',
      sourceTag: '[L1 s11–s12 · N1 p1]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-intro-6',
      topicId: 'ct-intro-motivation',
      type: 'order-steps',
      prompt: 'Order the end-to-end CT image formation chain from X-ray generation to 3D clinical viewing.',
      correctOrder: [
        'High-voltage generator powers the X-ray tube',
        'Rotating gantry sweeps the fan beam around the patient on the table',
        'Anti-scatter grid blocks oblique scatter ahead of the detector array',
        'Detector measures multi-angle transmitted intensities',
        'Computer reconstructs axial slices and renders 3D clinical views',
      ],
      explanation:
        'This sequence follows the physical signal chain across [L1 s7, s10, s17, s19] and Tutorial 3 Exercise 1(a).',
      sourceTag: '[L1 s7, s10, s17, s19 · T3 p1]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-intro-7',
      topicId: 'ct-intro-motivation',
      type: 'true-false',
      prompt:
        'True or False: Increasing CT spatial resolution always improves clinical value with no radiation-protection penalty.',
      correctAnswer: false,
      justificationKey:
        'Higher resolution requires higher X-ray exposure, so clinical CT must balance image quality against radiation protection [N1 p1].',
      explanation:
        'False. Lecture notes [N1 p1] explicitly emphasize that higher CT resolution requires more X-ray radiation, creating an unavoidable compromise between image quality and radiation protection.',
      sourceTag: '[L1 s9 · N1 p1]',
      bloomLevel: 'Evaluate',
    },
    {
      id: 'q-intro-8',
      topicId: 'ct-intro-motivation',
      type: 'fill-term',
      prompt:
        'Which 3D CT application shown in [L1 s13–s14] performs a non-invasive virtual journey through the intestine to screen for colon cancer?',
      acceptedAnswers: ['virtual colonoscopy', 'colonoscopy', 'virtual colonography'],
      hint: 'Two words: Virtual _________ [L1 s13–s14 · N1 p1]',
      explanation:
        'Slides [L1 s13–s14] depict a "Virtual journey through the colon" (Virtual Colonoscopy), used to detect colon cancer non-invasively [N1 p1].',
      sourceTag: '[L1 s13–s14 · N1 p1]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-intro-9',
      topicId: 'ct-intro-motivation',
      type: 'mcq',
      prompt:
        'Which advantage does an axial CT slice have over a standard chest radiograph when evaluating a subtle soft-tissue nodule behind a rib?',
      options: [
        'CT removes anatomical superposition by resolving local attenuation at the nodule\'s true spatial coordinates',
        'CT avoids ionizing radiation entirely',
        'CT detects only bone and suppresses all soft tissues',
        'CT requires only a single stationary projection angle',
      ],
      correctIndex: 0,
      explanation:
        'By reconstructing cross-sectional slices from multi-angle projections, CT eliminates rib superposition and resolves the nodule\'s local attenuation independently of overlying bone.',
      sourceTag: '[L1 s8–s9 · N1 p1 · T3 p1]',
      bloomLevel: 'Analyze',
    },
  ],
  explainBack: [
    {
      id: 'eb-intro-1',
      prompt:
        'In your own words, explain why a subtle brain lesion or lung nodule can be missed on a 2D X-ray radiograph yet clearly seen on an axial CT slice, and name the four comparison criteria from Tutorial 3 Exercise 1(c).',
      sourceTag: '[L1 s8–s9, s17 · N1 p1 · T3 p1]',
      modelAnswer:
        'In a standard 2D radiograph, X-rays pass through the patient from a single direction, and each detector pixel sums the attenuation of every tissue along that straight ray. Dense bone (like the skull or ribs) dominates the total shadow and hides smaller soft-tissue differences behind it, causing depth information loss through superposition. Computed Tomography solves this by rotating the X-ray tube and detector around the patient to gather projections from many angles and mathematically reconstructing a cross-sectional axial slice where every voxel represents local attenuation at its true 3D location. Comparing the two modalities across the four Tutorial 3 criteria: CT uses multi-angle rotating acquisition + reconstruction (technique), produces 2D slices/3D volumes rather than a flat 2D shadow (dimensionality), provides superior soft-tissue differentiation at modern 512 × 512 matrices (resolution), and fully preserves depth information.',
      rubricPoints: [
        'Explains ray summation / anatomical superposition in 2D radiography',
        'Explains multi-angle rotation and mathematical slice reconstruction in CT',
        'Covers all four Tutorial 3 axes: imaging technique, dimensionality, resolution, depth information',
        'Notes the trade-off between higher CT resolution and radiation dose',
      ],
    },
    {
      id: 'eb-intro-2',
      prompt:
        'Trace the evolution from 1974 CT to 2000 Spiral-CT and explain how dense 3D slice stacks enable two specific clinical post-processing workflows shown in Lecture 1.',
      sourceTag: '[L1 s8–s14 · N1 p1]',
      modelAnswer:
        'Early 1974 head CT used an 80 × 80 pixel matrix with coarse, blocky axial and sagittal views, whereas 2000 Spiral-CT reached 512 × 512 pixels per slice (~41× more pixels), delivering crisp anatomical boundaries of the brainstem, spine, and ventricles. Because Spiral-CT collects dense contiguous slices along the body axis, computer post-processing can reconstruct arbitrary planes and 3D models. For example, in contrast-enhanced Cerebral CT Angiography, an injected contrast agent highlights blood vessels so software can isolate a brain aneurysm that risks causing a stroke; in Virtual Colonoscopy, 3D rendering creates a non-invasive fly-through inside the colon to detect colon cancer. Clinicians balance this high resolution carefully against radiation protection because finer detail requires more X-ray exposure.',
      rubricPoints: [
        'Cites 80 × 80 (1974) vs. 512 × 512 (2000 Spiral-CT)',
        'Explains multi-planar / 3D volumetric stacking',
        'Describes Cerebral Angiography (contrast agent + brain aneurysm) and Virtual Colonoscopy (colon cancer)',
        'Mentions the image quality vs. radiation protection trade-off',
      ],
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
