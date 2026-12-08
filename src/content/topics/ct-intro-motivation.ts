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
        text: 'Medical imaging inspects internal anatomy **non-invasively**—avoiding the tissue destruction and pain of opening the body.',
        sourceTag: '[L1 s6 · N1 p1]',
      },
      {
        text: '2D X-ray radiography collapses a 3D patient into one shadow projection, causing **depth information loss** through anatomical superposition.',
        sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      },
      {
        text: 'Computed Tomography (CT) rotates an X-ray tube and detector around the patient to reconstruct **superposition-free axial cross-sections**.',
        sourceTag: '[L1 s7–s9 · N1 p1 · T3 p1]',
      },
      {
        text: 'CT slice resolution jumped from **$80 \\times 80$** (1974) to **$512 \\times 512$** (2000 Spiral-CT), forcing a clinical balance between **image quality and radiation protection**.',
        sourceTag: '[L1 s8–s9 · N1 p1]',
      },
      {
        text: 'Stacked 3D CT slices power **Volume Rendering**, contrast-enhanced **Cerebral Angiography** (brain aneurysms), and **Virtual Colonoscopy** (colon cancer).',
        sourceTag: '[L1 s10–s14 · N1 p1]',
      },
      {
        text: 'A CT system links a high-voltage generator, X-ray tube, rotating gantry, patient table, anti-scatter grid, detector array, and reconstruction console.',
        sourceTag: '[L1 s7, s17, s19 · T3 p1]',
      },
    ],
    mustRemember: [
      {
        text: '2D radiography sums attenuation along one ray (depth lost via superposition); CT resolves local attenuation $\\mu(x,y)$ inside an axial slice.',
        sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      },
      {
        text: 'CT matrices grew from $80 \\times 80$ (1974) to $512 \\times 512$ (2000 Spiral-CT); finer resolution demands more X-ray dose.',
        sourceTag: '[L1 s8–s9 · N1 p1]',
      },
      {
        text: 'Volumetric CT post-processing enables multi-planar views (axial, sagittal), Volume Rendering, Cerebral Angiography (aneurysm), and Virtual Colonoscopy.',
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
        'Single-angle X-ray projection collapsing a 3D object onto a 2D detector; overlapping tissues along each ray superimpose so depth is lost and dense bone dominates.',
      prerequisiteIds: ['c-medical-imaging-goal'],
      sourceTags: ['[L1 s8, s17]', '[N1 p1]', '[T3 p1]'],
    },
    {
      id: 'c-ct-slice-imaging',
      topicId: 'ct-intro-motivation',
      name: 'Computed Tomography (CT)',
      germanTerm: 'Computertomographie',
      definition:
        'Cross-sectional modality that rotates an X-ray tube and detector around the patient to reconstruct superposition-free axial slices and 3D volumes.',
      prerequisiteIds: ['c-radiography-superposition'],
      sourceTags: ['[L1 s7–s9]', '[N1 p1]', '[T3 p1]'],
    },
    {
      id: 'c-ct-system-components',
      topicId: 'ct-intro-motivation',
      name: 'CT System Components',
      definition:
        'Imaging chain linking the high-voltage generator, X-ray tube, aperture/collimator, rotating gantry, patient table, anti-scatter grid, detector array, and reconstruction console.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s7, s17, s19]', '[T3 p1]'],
    },
    {
      id: 'c-spiral-ct-evolution',
      topicId: 'ct-intro-motivation',
      name: 'CT Resolution Evolution (1974 vs. 2000 Spiral-CT)',
      definition:
        'Progression from 1974 $80 \\times 80$ pixel head slices through 1996 axial scans to 2000 $512 \\times 512$ Spiral-CT volumes, trading sharper detail against higher radiation exposure.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s8–s9]', '[N1 p1]'],
    },
    {
      id: 'c-ct-3d-applications',
      topicId: 'ct-intro-motivation',
      name: '3D CT Clinical Applications',
      definition:
        'Computer post-processing of stacked CT slices to produce 3D Volume Renderings, extract contrast-filled brain vessels (aneurysms), and navigate the colon lumen (colon cancer).',
      prerequisiteIds: ['c-spiral-ct-evolution'],
      sourceTags: ['[L1 s10–s14]', '[N1 p1]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Why Medical Imaging Exists: Looking Inside Without Destruction',
        paragraphs: [
          'Historically, inspecting the inside of a body or opaque object meant cutting it open—causing irreversible destruction. Lecture 1 states the motivation plainly: *"We are curious how we, other people, animals, etc., look inside ... but we don\'t like to (be) hurt!"*',
          'Radiography and Computed Tomography look inside **non-invasively** by sending penetrating ionizing X-rays through the body and measuring the attenuated beam on the far side.',
        ],
        analogy: {
          title: 'The Unopened Gift Box',
          body: 'Opening a sealed box destroys the wrapping. A 2D X-ray shines a bright light through it to show one flat silhouette, whereas CT spins the light around the box and computes crisp virtual slices without ever breaking the seal.',
        },
        keyTerms: [
          {
            term: 'Non-invasive inspection',
            note: 'Examining internal anatomy without surgically opening or hurting the patient',
          },
          {
            term: 'Ionizing X-ray radiation',
            germanTerm: 'Ionisierende Röntgenstrahlung',
            note: 'Penetrating electromagnetic waves used in both radiography and CT',
          },
        ],
        sourceTag: '[L1 s6 · N1 p1]',
        examFocus:
          'Frame CT as non-invasive internal inspection that replaces destructive exploration while demanding strict radiation dose control.',
      },
      {
        heading: 'The Shadow Problem: Why a Single 2D X-Ray Loses Depth',
        highlights: [
          {
            label: '2D Radiography',
            value: 'Single projection',
            note: 'Depth lost via ray superposition',
            tone: 'amber',
          },
          {
            label: 'Computed Tomography',
            value: 'Multi-angle slices',
            note: 'Resolves local $\\mu(x,y)$ per voxel',
            tone: 'sky',
          },
        ],
        paragraphs: [
          'In a conventional radiograph, every detector pixel records only the **total attenuation accumulated along one straight ray** from tube to detector. All organs along that path collapse into a single gray level.',
          'Because dense bone attenuates far more strongly than soft tissue, skull or rib shadows dominate the radiograph. As lecture notes put it, projection causes **information loss**: *"you only see the most visible point on the path."*',
        ],
        analogy: {
          title: 'Flashlight & Pebbles on Your Hand',
          body: 'Hold your hand between a flashlight and a wall. You see a crisp 2D silhouette, yet you cannot tell whether a pebble sits on the palm or the back of your hand—unless you walk around the hand and look from many angles.',
        },
        miniTable: {
          caption: 'Course side-by-side comparisons: 2D Radiograph vs. Axial CT [L1 s8 · T3 p1 Fig. 1]',
          headers: ['Anatomical Region', '2D X-Ray Radiograph', 'Reconstructed Axial CT Slice'],
          rows: [
            [
              '**Head / Skull** `[L1 s8]`',
              'Frontal skull, orbits, and jaw bones dominate; internal brain soft tissue is masked',
              'Cuts orthogonally across the skull, clearly revealing gray/white matter, ventricles, and sulci',
            ],
            [
              '**Chest / Thorax** `[T3 p1 Fig. 1]`',
              'Ribs, clavicles, heart silhouette, and lungs overlap into one 2D shadow',
              'Separates lungs, pulmonary vessels, heart/mediastinum, ribs, and spine with full depth clarity',
            ],
          ],
        },
        clinicalPearl:
          'A subtle lung nodule sitting behind a rib—or a small brain bleed inside the thick skull—can vanish on a 2D radiograph yet stand out immediately on a superposition-free axial CT slice.',
        memoryHook: '**Radiography sums the ray; CT slices the body.**',
        sourceTag: '[L1 s8, s17 · N1 p1 · T3 p1]',
      },
    ],
    technical: [
      {
        heading: 'CT Scanner Hardware Architecture & Image Formation Chain',
        paragraphs: [
          'Tutorial 3 Exercise 1(a) asks for every key CT system component and its role in image formation. Combining the gantry cutaway and radiography diagrams from Lecture 1 yields a five-stage physical pipeline:',
        ],
        steps: [
          '**High-Voltage Generator & X-Ray Tube**: Powers the tube to emit a controlled X-ray fan beam shaped by a collimator/aperture toward the patient (contrasted on `[L1 s7]` with a historic glass X-ray tube).',
          '**Rotating Gantry & Motorized Patient Table**: Sweeps the opposing tube and arc detector array around the patient inside the circular bore while advancing the table axially to scan from every angle.',
          '**Patient & Anti-Scatter Grid (ASG)**: Tissues attenuate X-rays locally; an ASG placed directly before the detector blocks oblique scattered photons that would degrade contrast.',
          '**X-Ray Detector Array**: Converts transmitted X-ray photon intensity at every rotation angle into digital projection profiles.',
          '**Reconstruction Computer & Operator Console**: Solves the inverse problem to turn multi-angle projections into axial slices, multi-planar reformats, and 3D clinical displays.',
        ],
        keyTerms: [
          {
            term: 'Rotating gantry',
            note: 'Ring housing that spins the X-ray tube and opposing arc detector around the patient [L1 s7 · N1 p1]',
          },
          {
            term: 'Axial slice',
            germanTerm: 'Axialschnitt',
            note: 'Cross-sectional plane orthogonal to the patient\'s head-to-foot body axis [N1 p1]',
          },
        ],
        sourceTag: '[L1 s7, s17, s19 · N1 p1 · T3 p1]',
        examFocus:
          'For Tutorial 3 Exercise 1(a), trace the signal sequentially—generator/tube → gantry/table → ASG → detector → reconstruction computer—so no stage is skipped.',
      },
      {
        heading: 'Scanner Matrix Evolution: 1974 Head CT to 2000 Spiral-CT',
        highlights: [
          {
            label: '1974 Early CT',
            value: '$80 \\times 80$',
            note: '6,400 pixels/slice [L1 s9]',
            tone: 'amber',
          },
          {
            label: '2000 Spiral-CT',
            value: '$512 \\times 512$',
            note: '262,144 pixels/slice [L1 s9]',
            tone: 'sky',
          },
          {
            label: 'Pixel Count Jump',
            value: '$\\approx 41\\times$',
            note: '$6.4\\times$ finer per axis',
            tone: 'emerald',
          },
        ],
        paragraphs: [
          'Lecture 1 tracks CT engineering progress through head scans from 1974, 1996, and 2000. Early $80 \\times 80$ matrices produced blocky, stair-stepped slices showing only coarse landmarks.',
          'By 2000, **$512 \\times 512$ Spiral-CT** acquired dense volumetric slice stacks along the body axis. Post-processing could now slice the same volume cleanly in axial, sagittal, or arbitrary planes.',
        ],
        miniTable: {
          caption: 'Historical CT image benchmarks shown in Lecture 1 [L1 s8–s9 · N1 p1]',
          headers: ['Era & System', 'Matrix Size', 'Anatomical Visual Detail', 'Multi-Planar Quality'],
          rows: [
            [
              '**1974 Early Head CT** `[L1 s8–s9]`',
              '$80 \\times 80$ (6,400 px)',
              'Coarse, noisy pixels; thick skull ring and rough lesion/ventricle outlines',
              'Heavily stair-stepped sagittal view (panel b)',
            ],
            [
              '**1996 Axial Brain CT** `[L1 s8]`',
              'High-res axial',
              'Crisp gray/white matter differentiation, sharp sulci, and clear dark ventricles',
              'Dedicated sharp axial brain imaging',
            ],
            [
              '**2000 Spiral-CT** `[L1 s9]`',
              '$512 \\times 512$ (262,144 px)',
              'Fine cortical vessels, brainstem, nasal airways, and cervical vertebrae resolved',
              'Smooth, diagnostic sagittal reconstruction (panel d)',
            ],
          ],
        },
        keyTerms: [
          {
            term: 'Spiral-CT',
            note: 'Continuous gantry rotation with table translation producing dense $512 \\times 512$ volumes [L1 s9]',
          },
          {
            term: 'Post-processing perspectives',
            note: 'Computing sagittal or arbitrary viewing planes from stacked axial slices [L1 s9 · N1 p1]',
          },
        ],
        clinicalPearl:
          'Clinical CT still centers around $512 \\times 512$ today for a hard physical reason: pushing for finer spatial resolution demands more X-ray photons, forcing a deliberate **compromise between image quality and radiation protection** [N1 p1].',
        sourceTag: '[L1 s8–s9 · N1 p1]',
        examFocus:
          'Memorize the exact matrix pair—**$80 \\times 80$ (1974)** vs. **$512 \\times 512$ (2000 Spiral-CT)**—and pair it with the resolution–dose trade-off.',
      },
      {
        heading: 'Clinical 3D Post-Processing Applications',
        paragraphs: [
          'Stacking contiguous high-resolution axial slices builds a 3D voxel volume. Computer post-processing turns that volume into specialized clinical visualizations showcased in Lecture 1:',
        ],
        miniTable: {
          caption: 'Three flagship 3D CT applications from Lecture 1 [L1 s1, s10–s14 · N1 p1]',
          headers: ['3D Application', 'Slide / Note', 'Enabling Technique', 'Clinical Target'],
          rows: [
            [
              '**3D Volume Rendering**',
              '`[L1 s1, s10]`',
              'Shaded 3D surface/volume projection from stacked slices',
              'Inspecting complex 3D internal anatomy (e.g., heart on s1, intricate 3D structures on s10)',
            ],
            [
              '**Cerebral CT Angiography**',
              '`[L1 s11–s12 · N1 p1]`',
              'Injected **contrast agent** + computer vessel extraction',
              'Detecting a **brain aneurysm** before rupture causes a stroke',
            ],
            [
              '**Virtual Colonoscopy**',
              '`[L1 s13–s14 · N1 p1]`',
              'Endoluminal "virtual journey through the colon"',
              'Non-invasive screening for polyps and **colon cancer**',
            ],
          ],
        },
        clinicalPearl:
          'Unenhanced blood has almost the same attenuation as brain tissue and water. Cerebral CT Angiography therefore relies on an injected **contrast agent** to boost vessel signal so software can isolate an aneurysm cleanly in 3D [L1 s11–s12, s26 · N1 p1].',
        memoryHook:
          '**V-A-C** for the Lecture 1 3D showcase: **V**olume Rendering (`s10`), **A**ngiography for brain aneurysm (`s11–s12`), and **C**olonoscopy for colon cancer (`s13–s14`).',
        sourceTag: '[L1 s1, s10–s14 · N1 p1 · T3 p1]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Pixel Count Scaling, Resolution–Dose Limit & Core Literature',
        highlights: [
          {
            label: 'Linear Resolution Gain',
            value: '$6.4\\times$',
            note: '$512 / 80$ along each axis',
            tone: 'sky',
          },
          {
            label: 'Clinical Constraint',
            value: 'Quality vs. Dose',
            note: 'Higher resolution requires more X-ray exposure [N1 p1]',
            tone: 'rose',
          },
        ],
        paragraphs: [
          'Scaling a slice from $80 \\times 80$ (1974) to $512 \\times 512$ (2000 Spiral-CT) improves linear sampling by $6.4\\times$ along both axes and increases total pixels per slice by nearly $41\\times$:',
        ],
        formulas: [
          {
            label: 'Slice Pixel Count Growth (1974 → 2000 Spiral-CT)',
            latex: '\\frac{512 \\times 512}{80 \\times 80} = \\frac{262{,}144}{6{,}400} = 40.96',
            caption: 'Each 2000 Spiral-CT slice contains ~41× more spatial samples than a 1974 head CT slice [L1 s9]',
          },
        ],
        miniTable: {
          caption: 'Key course textbooks highlighted in Lecture 1 and Tutorial 3 [L1 s4 · N1 p1 · T3 p2]',
          headers: ['Textbook', 'Author(s) & Year', 'Course Note'],
          rows: [
            [
              '*Computed Tomography* (EN / DE)',
              'W. A. Kalender (2005 / 2000)',
              'Flagged in class as **"First book recommended"** `[N1 p1]`',
            ],
            [
              '*Principles of Computerized Tomographic Imaging*',
              'A. C. Kak & M. Slaney (1988)',
              'Described in class as **"a bible for CT"** `[N1 p1]`',
            ],
            [
              '*Einführung in die Computertomographie*',
              'T. M. Buzug (2006)',
              'Core German CT engineering reference `[L1 s4]`',
            ],
            [
              '*Bildgebende Verfahren in der Medizin*',
              'O. Dössel (2000)',
              'Slide source credit & medical imaging textbook `[L1 s3–s4]`',
            ],
            [
              '*Mathematical Methods in Image Reconstruction*',
              'F. Natterer & F. Wübbeling (2001)',
              'Mathematical tomography reference `[L1 s4]`',
            ],
            [
              '*Computed Tomography: Algorithms, Insight, and Just Enough Theory*',
              'P. C. Hansen et al. (2021)',
              'Cited directly on Tutorial 3 for Lambert–Beer & CT math `[T3 p2]`',
            ],
          ],
        },
        sourceTag: '[L1 s4, s9 · N1 p1 · T3 p2]',
        checkWithLecturer:
          'Tutorial 3 (dated 19 Nov 2026) prints the running page header "CT1: Tutorial 2" on pages 1–3; confirm official sheet numbering with the TA if citing exercise sheets.',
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
            'Superposition-free soft-tissue differentiation (brain ventricles, lungs, organs); modern matrix ~$512 \\times 512$ pixels per slice',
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
          values: ['$80 \\times 80$ pixels (6,400 pixels/slice)', '$512 \\times 512$ pixels (262,144 pixels/slice)'],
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
        '- Imaging technique: Radiography takes one fixed projection; CT rotates tube and detector around the patient and reconstructs mathematically.\n- Dimensionality: Radiography outputs a flat 2D projection; CT outputs 2D axial slices that stack into 3D volumes.\n- Depth information: Radiography collapses all structures along a ray into one pixel (depth lost, e.g. overlapping skull or chest ribs); CT resolves exact spatial location per voxel.\n- Resolution & contrast: Radiography highlights dense bone but obscures overlapping soft tissue; CT ($512 \\times 512$ matrix) separates brain ventricles, lungs, and mediastinum cleanly.',
      fullParagraph:
        'Standard X-ray radiography and Computed Tomography differ fundamentally across four diagnostic dimensions illustrated on both head (`[L1 s8]`) and thorax (`[T3 p1 Fig. 1]`) comparisons. In imaging technique, radiography acquires a single shadow projection from one direction, whereas CT rotates an X-ray source and detector around the patient to gather many angular views for computer reconstruction. In dimensionality, radiography yields a 2D planar image, while CT generates cross-sectional axial slices that combine into a 3D volume suitable for sagittal reformatting and 3D rendering. Regarding depth information, a radiograph integrates all attenuation along each ray, causing anatomical superposition where dense skull or rib bones mask underlying soft tissue; CT eliminates this superposition and assigns local attenuation to every voxel. Finally, while modern CT achieves crisp $512 \\times 512$ slice matrices with excellent soft-tissue differentiation, achieving finer resolution requires higher radiation exposure than a plain radiograph.',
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
        '- Cross-sectional diagnosis: Axial brain, head/neck, and thorax/lung imaging free from bone superposition.\n- Multi-planar reformatting: Reconstructing sagittal or arbitrary views from stacked Spiral-CT slices.\n- Volume Rendering: 3D shaded visualization of complex internal structures.\n- Cerebral CT Angiography: Contrast agent highlights blood vessels so computers can isolate brain aneurysms that risk causing stroke.\n- Virtual Colonoscopy: Non-invasive 3D fly-through inside the colon lumen to detect colon cancer.',
      fullParagraph:
        'Modern volumetric CT supports a wide range of clinical applications beyond basic axial cross-sections of the head, neck, and thorax. Because Spiral-CT captures dense $512 \\times 512$ slice stacks, computer post-processing can reformat arbitrary viewing planes (such as sagittal views) and generate 3D Volume Renderings of complex anatomy. When combined with an intravascular contrast agent, CT Angiography increases vessel attenuation so software can extract and display cerebral arteries in 3D, allowing clinicians to detect brain aneurysms before they cause a stroke. Similarly, Virtual Colonoscopy uses 3D surface rendering of the colon lumen to perform a non-invasive virtual journey through the intestine to identify colon cancer.',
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
        '- CT uses ionizing X-ray radiation, which carries biological risk to living tissue.\n- Historical matrices grew from $80 \\times 80$ (1974) to $512 \\times 512$ (2000 Spiral-CT) to reveal finer anatomical structures.\n- Finer voxels demand higher X-ray photon flux to keep noise low and preserve diagnostic clarity.\n- Therefore, clinical CT protocols must balance sufficient spatial resolution against strict radiation protection limits.',
      fullParagraph:
        'Although CT technology advanced from coarse $80 \\times 80$ pixel slices in 1974 to crisp $512 \\times 512$ Spiral-CT slices by 2000, spatial resolution cannot be increased without limit in clinical practice. CT relies on ionizing X-ray radiation, which poses potential harm to living organisms. Achieving higher spatial resolution with acceptable image quality requires delivering more X-ray radiation to the patient; consequently, every clinical CT protocol represents a deliberate compromise between diagnostic image quality and patient radiation protection.',
      keyTerms: ['80 × 80 vs. 512 × 512', 'Ionizing radiation', 'Radiation protection', 'Image quality compromise'],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-intro-1',
      misconception: 'A CT scanner directly photographs a 2D slice of the patient just like a camera inside the body.',
      correction:
        'A CT scanner never measures a slice directly; it measures X-ray attenuation projections from many angles around the patient and uses computer reconstruction to compute the slice.',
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
        'Unenhanced blood has attenuation very close to water and brain tissue; CT Angiography relies on administering a **contrast agent** to highlight vessels before computer extraction.',
      sourceTag: '[L1 s11–s12, s26 · N1 p1]',
    },
    {
      id: 'cm-intro-4',
      misconception: 'Increasing the CT matrix from $80 \\times 80$ to $512 \\times 512$ improves image quality with zero downside.',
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
