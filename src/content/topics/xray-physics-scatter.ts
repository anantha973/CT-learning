import type { TopicData } from '../../types/study';

export const topicXrayPhysicsScatter: TopicData = {
  meta: {
    id: 'xray-physics-scatter',
    order: 2,
    title: 'X-Ray Physics, Scattered Radiation & Anti-Scatter Grids (ASG)',
    shortTitle: 'X-Ray Physics & ASG',
    goal: 'Relate X-ray wavelength, frequency, and photon energy in the medical range (20–150 keV), explain how scattered radiation creates dose burden and contrast loss, and compare 1D vs. 2D Anti-Scatter Grids.',
    skimMinutes: 8,
    deepMinutes: 25,
    importance: 3,
    accent: 'amber',
    pipelineStage: 'source',
    prerequisiteTopicIds: ['ct-intro-motivation'],
    sourceLectures: ['L1', 'N1'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'X-rays obey wave–particle dualism—governed by $c = \\lambda f$ and **photon** energy $E = h f$ ($h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$).',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'Medical imaging uses **$20\\text{–}150\\text{ keV}$** within the wider $42\\text{ eV–}500\\text{ keV}$ X-ray band, split into **soft** ($\\sim 15\\text{–}60\\text{ keV}$) and **hard** ($\\sim 60\\text{–}150\\text{ keV}$) X-rays.',
        sourceTag: '[L1 s16 · N1 p1–p2]',
      },
      {
        text: 'Deep tissue penetration produces strong atomic ionization (**ionizing radiation**), endangering living organisms and requiring strict legal dose limits.',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'Three key matter interactions govern CT contrast: **photoelectric effect**, **Compton scattering**, and **interaction-free passage**—with bones absorbing far more strongly than soft tissue.',
        sourceTag: '[L1 s16 · N1 p1]',
      },
      {
        text: '**Scattered radiation** (*Streustrahlung*) causes (1) **patient and physician dose burden** outside the primary beam and (2) contrast-destroying **film fog** (75 kV pelvis example).',
        sourceTag: '[L1 s17–s19 · N1 p1–p2]',
      },
      {
        text: 'Because detectors cannot separate primary from scattered photons, focused **1D or 2D Anti-Scatter Grids (ASGs)** (*Streustrahlenraster*) block roughly **70–80%** of oblique scatter.',
        sourceTag: '[L1 s19–s20 · N1 p2]',
      },
    ],
    mustRemember: [
      {
        text: 'Medical X-rays span $20\\text{–}150\\text{ keV}$ ($E = hf$, $c = \\lambda f$, $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$): soft photons ($15\\text{–}60\\text{ keV}$) are filtered out in CT; hard photons ($60\\text{–}150\\text{ keV}$) penetrate deep anatomy.',
        sourceTag: '[L1 s16 · N1 p2]',
      },
      {
        text: 'Scattered radiation causes both patient/physician radiation burden and image contrast loss ("film fog"); mechanical ASGs remove ~70–80% of oblique scatter.',
        sourceTag: '[L1 s17–s19 · N1 p2]',
      },
      {
        text: '1D ASGs align parallel lamellae straight toward the tube; 2D ASGs ("true grids") block scatter in both orthogonal axes under tighter alignment and rotation-stability limits.',
        sourceTag: '[L1 s19–s20 · N1 p2]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-xray-em-wave',
      topicId: 'xray-physics-scatter',
      name: 'X-Ray Wave–Particle Relations',
      definition:
        'Electromagnetic radiation with $\\lambda \\approx 3 \\times 10^{-8}$ to $3 \\times 10^{-11}\\text{ m}$ and $f \\approx 10^5$ to $10^{10}\\text{ GHz}$, behaving mainly like discrete photons obeying $c = \\lambda f$ and $E = h f$.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s16]'],
    },
    {
      id: 'c-soft-hard-xrays',
      topicId: 'xray-physics-scatter',
      name: 'Soft vs. Hard X-Rays',
      definition:
        'Clinical split of diagnostic polychromatic X-rays ($20\\text{–}150\\text{ keV}$) into soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$, high absorption, filtered out in CT except mammography) and hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$, deep penetration).',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s16]', '[N1 p2]'],
    },
    {
      id: 'c-ionizing-burden',
      topicId: 'xray-physics-scatter',
      name: 'Ionizing Radiation & Dose Burden',
      germanTerm: 'Ionisierende Strahlung',
      definition:
        'Deeply penetrating X-rays strongly ionize atoms and molecules in living tissue, requiring strict dose limits and creating patient and physician exposure burdens when scattered.',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s16, s19]', '[N1 p1]'],
    },
    {
      id: 'c-scattered-radiation',
      topicId: 'xray-physics-scatter',
      name: 'Scattered Radiation',
      germanTerm: 'Streustrahlung',
      definition:
        'Photons deflected obliquely inside the patient or table top (mainly via Compton scattering) that strike wrong detector pixels and create contrast-flattening "film fog".',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s17–s19]', '[N1 p1–p2]'],
    },
    {
      id: 'c-asg',
      topicId: 'xray-physics-scatter',
      name: 'Anti-Scatter Grid (ASG)',
      germanTerm: 'Streustrahlenraster',
      definition:
        'Mechanical array of angled absorbing lamellae placed before the detector and focused on the X-ray source to pass straight primary rays while blocking 70–80% of oblique scatter.',
      prerequisiteIds: ['c-scattered-radiation'],
      sourceTags: ['[L1 s19–s20]', '[N1 p2]'],
    },
    {
      id: 'c-asg-1d-2d',
      topicId: 'xray-physics-scatter',
      name: '1D vs. 2D Anti-Scatter Grids',
      definition:
        '1D ASGs align parallel lamellae toward the tube to block scatter in one plane; 2D ASGs form a crossed "true grid" suppressing scatter in both orthogonal planes.',
      prerequisiteIds: ['c-asg'],
      sourceTags: ['[L1 s20]', '[N1 p2]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'X-Rays as Wave–Particle Photons: Soft vs. Hard Energy Bands',
        highlights: [
          {
            label: 'Medical Window',
            value: '$20\\text{–}150\\text{ keV}$',
            note: 'Diagnostic imaging range [L1 s16]',
            tone: 'accent',
          },
          {
            label: 'Soft X-Rays',
            value: '$\\sim 15\\text{–}60\\text{ keV}$',
            note: 'Strongly absorbed; filtered in CT',
            tone: 'rose',
          },
          {
            label: 'Hard X-Rays',
            value: '$\\sim 60\\text{–}150\\text{ keV}$',
            note: 'Penetrate torso & skull deeply',
            tone: 'sky',
          },
        ],
        paragraphs: [
          'X-rays sit at the extreme high-frequency end of the electromagnetic spectrum. Because their wavelengths are atomic-scale, wave–particle dualism is unmistakable and X-rays usually act like discrete energy packets called **photons** ($E = h f$).',
          'Real X-ray tubes never emit one monochromatic energy—they output a **broad polychromatic spectrum** mixing soft and hard photons. Clinicians separate these two bands because they behave very differently inside the patient.',
        ],
        analogy: {
          title: 'Soft Pebbles vs. Penetrating Arrows',
          body: 'Soft X-ray photons are like slow pebbles that embed in the first few centimeters of tissue—depositing harmful ionizing dose without ever reaching the detector. Hard X-ray photons punch straight through the body so differences in attenuation can form an image.',
        },
        keyTerms: [
          {
            term: 'Wave–particle dualism',
            note: 'Obeys wave relation $c = \\lambda f$ yet interacts with tissue primarily as discrete photons ($E = hf$)',
          },
          {
            term: 'Polychromatic spectrum',
            note: 'Real tubes always emit both soft and hard photon energies simultaneously [N1 p2]',
          },
          {
            term: 'Ionizing radiation',
            germanTerm: 'Ionisierende Strahlung',
            note: 'Penetrating radiation that strips electrons from atoms and endangers living organisms [L1 s16]',
          },
        ],
        clinicalPearl:
          'Because soft photons cause more biological harm while barely aiding torso imaging, CT tubes **filter out soft photons at the source**—whereas **mammography** intentionally retains soft X-rays to differentiate subtle low-density breast tissues [N1 p2].',
        sourceTag: '[L1 s16 · N1 p1–p2]',
      },
      {
        heading: 'Why Scattered Radiation Destroys Contrast ("Film Fog")',
        highlights: [
          {
            label: 'Effect 1: Dose Burden',
            value: 'Patient & Physician',
            note: 'Reaches regions outside primary beam [L1 s19]',
            tone: 'rose',
          },
          {
            label: 'Effect 2: Image Noise',
            value: '"Film Fog"',
            note: 'Lifts baseline & flattens contrast [L1 s17–s19]',
            tone: 'amber',
          },
        ],
        paragraphs: [
          'In the scatter-free diagram on slide 17, parallel X-rays cast **sharp, deep dips** in the transmitted intensity profile behind denser internal structures. When oblique **Compton-scattered** photons crisscross the beam, they lift the baseline transmitted intensity and smooth those dips flat.',
          'Crucially, an X-ray detector **cannot tell straight primary photons apart from bounced scattered photons** [N1 p2]. The result is a milky gray veil—**"film fog"**—dramatically shown on the washed-out **$75\\text{ kV}$ pelvis** radiograph before scatter removal [L1 s18].',
        ],
        analogy: {
          title: 'High Beams in Thick Fog',
          body: 'Straight headlights reveal sharp roadside edges, whereas fog scatters light in every direction and blankets your view in uniform glare. Even though the true road contrast is still out there, the bright scattered floor washes it out.',
        },
        memoryHook:
          '**Two B\'s of Scatter (`[L1 s19]`):** **B**urden (unwanted ionizing dose to patient & physician) and **B**lurred/washed-out contrast (film fog).',
        sourceTag: '[L1 s17–s19 · N1 p1–p2]',
        examFocus:
          'Always list BOTH consequences of scattered radiation from `[L1 s19]` and cite the **$75\\text{ kV}$ pelvis** comparison (`[L1 s18]`).',
      },
    ],
    technical: [
      {
        heading: 'Diagnostic X-Ray Spectral Parameters & Matter Interactions',
        highlights: [
          {
            label: 'General X-Ray Band',
            value: '$42\\text{ eV–}500\\text{ keV}$',
            note: 'Full X-ray spectrum [L1 s16]',
            tone: 'accent',
          },
          {
            label: 'Medical Imaging',
            value: '$20\\text{–}150\\text{ keV}$',
            note: 'Clinical operating window [L1 s16]',
            tone: 'sky',
          },
          {
            label: 'Wavelength $\\lambda$',
            value: '$3{\\times}10^{-8}\\text{–}3{\\times}10^{-11}\\text{ m}$',
            note: 'Printed slide range [L1 s16]',
            tone: 'amber',
          },
          {
            label: 'Frequency $f$',
            value: '$10^5\\text{–}10^{10}\\text{ GHz}$',
            note: 'Printed slide range [L1 s16]',
            tone: 'amber',
          },
        ],
        paragraphs: [
          'Slide 16 summarizes the physical properties of diagnostic X-rays and the three matter interactions that determine whether a photon is absorbed, deflected, or transmitted cleanly:',
        ],
        miniTable: {
          caption: 'Three core interactions of diagnostic X-rays with matter [L1 s16 · N1 p1]',
          headers: ['Interaction', 'Physical Mechanism', 'Role in CT & Safety'],
          rows: [
            [
              '**Photoelectric effect**',
              'Photon transfers all its energy to a bound electron and disappears',
              'Primary driver of strong bone vs. soft-tissue absorption contrast',
            ],
            [
              '**Compton scattering**',
              'Photon deflects obliquely off an electron and continues at reduced energy',
              'Flagged in `[N1 p1]` as *"really important! might harm nearby people"* — main cause of film fog & staff dose',
            ],
            [
              '**Interaction-free passage**',
              'Photon traverses the atom untouched along its straight path',
              'Carries the clean primary transmission signal to the detector',
            ],
          ],
        },
        clinicalPearl:
          'Interaction strength is **highly material-dependent**: dense bone absorbs X-rays far more strongly than soft tissue [L1 s16 · N1 p1]. Because X-rays deeply ionize living tissue, legal dose regulations set strict limits that must never be exceeded.',
        sourceTag: '[L1 s16 · N1 p1]',
      },
      {
        heading: 'Physical Beam Geometry & Scatter Sources',
        paragraphs: [
          'The beam-path schematic on Lecture 1 slide 19 maps every physical structure between the X-ray tube and the rear shield—including two distinct scatter sources and two protective barriers:',
        ],
        steps: [
          '**X-Ray Tube & Off-Focal Wall Rays (*Wandstrahlen*)**: Primary X-rays exit the focal spot while unwanted stray *Wandstrahlen* emanate from the tube housing.',
          '**Base Plate & Aperture (Pinhole)**: Shapes the primary beam cone and stops *Wandstrahlen* above the aperture before they reach the patient.',
          '**Patient Object & Table Top**: Primary photons scatter obliquely both inside the patient\'s body and off the underlying **table top** (*scattered radiation of the table*).',
          '**Focused Anti-Scatter Grid (ASG)**: Angled absorbing lamellae—matched to the exact source-to-grid distance—let straight primary rays pass while absorbing oblique scattered photons.',
          '**X-Ray Detector & Rear Lead Plate**: The detector records the cleaned primary profile; a **lead plate** behind the detector stops residual transmitted X-rays for radiation protection.',
        ],
        keyTerms: [
          {
            term: 'Wandstrahlen',
            germanTerm: 'Wandstrahlen',
            note: 'Off-focal stray rays from the X-ray tube blocked by the aperture/base plate [L1 s19]',
          },
          {
            term: 'Table scatter',
            note: 'Secondary scattered radiation generated inside the patient table top beneath the body [L1 s19]',
          },
          {
            term: 'Anti-Scatter Grid (ASG)',
            germanTerm: 'Streustrahlenraster',
            note: 'Focused mechanical lamellae placed directly ahead of the detector [L1 s19–s20]',
          },
          {
            term: 'Scattered radiation',
            germanTerm: 'Streustrahlung',
            note: 'Obliquely deflected photons causing dose burden and film fog [L1 s18–s19]',
          },
        ],
        sourceTag: '[L1 s19 · N1 p2]',
        examFocus:
          'Do not forget the **table top** as a secondary scatter source and the **rear lead plate** behind the detector when labeling the `[L1 s19]` beam diagram.',
      },
      {
        heading: '1D Linear vs. 2D Crossed Anti-Scatter Grids',
        highlights: [
          {
            label: 'Scatter Removal',
            value: 'Up to $70\\text{–}80\\%$',
            note: 'Never 100% complete [N1 p2]',
            tone: 'emerald',
          },
          {
            label: 'Lamella Focus',
            value: 'Aimed at tube',
            note: 'Depends on source distance [N1 p2]',
            tone: 'sky',
          },
          {
            label: 'Design Ceiling',
            value: 'Rotation stability',
            note: 'Limits lamella count & height [N1 p2]',
            tone: 'amber',
          },
        ],
        paragraphs: [
          'All ASG lamellae must be **oriented straight toward the X-ray tube focus**, meaning grid geometry depends on the source-to-detector distance [N1 p2]. Lecture 1 slide 20 contrasts linear 1D grids against cellular 2D grids:',
        ],
        miniTable: {
          caption: 'Mechanical Anti-Scatter Grid designs compared [L1 s20 · N1 p2]',
          headers: ['Design Feature', '1D Linear ASG (Fig. a)', '2D Crossed ASG (Figs. b, c)'],
          rows: [
            [
              '**Lamella Layout**',
              'Parallel linear absorbing strips oriented along one axis',
              'Crossed cellular/honeycomb channels — *"a true grid"* `[N1 p2]`',
            ],
            [
              '**Scatter Rejection**',
              'Blocks oblique scatter perpendicular to strips; scatter parallel to channels slips through',
              'Blocks oblique scatter in **both** orthogonal spatial planes',
            ],
            [
              '**Alignment & Mechanics**',
              'Simpler fabrication; requires source-distance alignment in one axis',
              'Strict 2D focal alignment, higher primary-ray interception, and mechanical stability limits under fast CT rotation',
            ],
          ],
        },
        memoryHook:
          'Picture a **1D ASG** as Venetian blinds (blocks angles up/down, open sideways) and a **2D ASG** as a honeycomb ice-cube tray (blocks tilted rays from every direction).',
        sourceTag: '[L1 s20 · N1 p2]',
        checkWithLecturer:
          'Handwritten notes `[N1 p2]` state that adding taller/more lamellae is "limited due to stability during rotation" alongside a phrase reading "decreases primary radiation absorption". Physically, denser lamellae intercept more primary photons (reducing primary *transmission* and raising dose), unless septum thickness is reduced—verify the intended wording with the lecturer.',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Exact Wave–Particle Equations, Unit Conversions & Worked Check',
        paragraphs: [
          'Master the three exact slide 16 relations and their combined wavelength–energy form, paying special attention to the **MeV vs. keV** unit trap:',
        ],
        formulas: [
          {
            label: 'Electromagnetic Wave Relation',
            latex: 'c = \\lambda \\cdot f',
            caption: 'Wave speed $c \\approx 3 \\times 10^8\\text{ m/s}$ connects wavelength $\\lambda$ and frequency $f$ [L1 s16]',
          },
          {
            label: 'Photon Energy Relation',
            latex: 'E = h \\cdot f, \\qquad h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}',
            caption: 'Medical imaging operates at $20\\text{ keV} \\dots 150\\text{ keV}$ [L1 s16]',
          },
          {
            label: 'Electron-Volt Conversion',
            latex: '1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ C}\\cdot\\text{V} = 1.602 \\times 10^{-19}\\text{ J}',
            caption: 'Particle-physics energy unit (`CV` = Coulomb-Volt) used throughout CT [L1 s16]',
          },
          {
            label: 'Combined Energy–Wavelength Relation',
            latex: 'E = \\frac{h \\cdot c}{\\lambda}',
            caption: 'Doubling photon energy doubles frequency $f$ and halves wavelength $\\lambda$ [L1 s16]',
          },
        ],
        steps: [
          '**Example — Find $f$ and $\\lambda$ for a $60\\text{ keV}$ CT photon**: First convert energy from $\\text{keV}$ to $\\text{MeV}$ so units match $h$: $E = 60\\text{ keV} = 0.060\\text{ MeV}$.',
          '**Compute frequency**: $f = \\frac{E}{h} = \\frac{0.060\\text{ MeV}}{4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}} \\approx 1.45 \\times 10^{19}\\text{ Hz} = 1.45 \\times 10^{10}\\text{ GHz}$.',
          '**Compute wavelength**: $\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8\\text{ m/s}}{1.45 \\times 10^{19}\\text{ Hz}} \\approx 2.07 \\times 10^{-11}\\text{ m}$ ($0.021\\text{ nm}$, atomic scale).',
        ],
        memoryHook:
          '**Divide keV by $1{,}000$ before dividing by $h$**—slide 16 gives Planck\'s constant $h$ in $\\text{MeV}\\cdot\\text{s}$, NOT $\\text{keV}\\cdot\\text{s}$ or $\\text{J}\\cdot\\text{s}$!',
        examFocus:
          'Be ready to convert between $\\text{eV}$, $\\text{keV}$, $\\text{MeV}$, and $\\text{J}$ cleanly using $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$.',
        checkWithLecturer:
          'Slide `[L1 s16]` prints $\\lambda \\approx 3 \\times 10^{-8}\\text{–}3 \\times 10^{-11}\\text{ m}$ beside $f \\approx 10^5\\text{–}10^{10}\\text{ GHz}$ and $E = 42\\text{ eV–}500\\text{ keV}$. Strictly via $c = \\lambda f$, $\\lambda = 3 \\times 10^{-8}\\text{ m}$ yields $f = 10^7\\text{ GHz}$ ($41.4\\text{ eV}$), whereas $10^5\\text{ GHz}$ lies in the infrared and $500\\text{ keV}$ corresponds to $\\lambda \\approx 2.5 \\times 10^{-12}\\text{ m}$. Know the printed slide ranges, and use exact $c = \\lambda f$ and $E = h f$ for calculations.',
        sourceTag: '[L1 s16 · N1 p2]',
      },
    ],
  },
  compareTables: [
    {
      title: 'Soft X-Rays vs. Hard X-Rays in Medical Imaging',
      caption: 'Clinical energy subdivision within the 20–150 keV diagnostic band [L1 s16 · N1 p2]',
      columns: ['Soft X-Rays', 'Hard X-Rays'],
      rows: [
        {
          criterion: 'Photon Energy Range',
          values: ['$\\sim 15\\text{–}60\\text{ keV}$', '$\\sim 60\\text{–}150\\text{ keV}$'],
          sourceTag: '[L1 s16]',
        },
        {
          criterion: 'Frequency & Wavelength',
          values: ['Lower frequency $f$, longer wavelength $\\lambda$', 'Higher frequency $f$, shorter wavelength $\\lambda$'],
          sourceTag: '[L1 s16]',
        },
        {
          criterion: 'Tissue Penetration & Absorption',
          values: [
            'Strong absorption, shallow penetration; raises patient dose without reaching detector in thick anatomy',
            'Deep penetration through dense bone and torso to reach detector array',
          ],
          sourceTag: '[L1 s16 · N1 p2]',
        },
        {
          criterion: 'Typical Clinical Role',
          values: [
            'Mostly filtered out at X-ray source in general CT; deliberately used in mammography',
            'Primary diagnostic band for body and head CT imaging',
          ],
          sourceTag: '[N1 p2]',
        },
      ],
    },
    {
      title: 'Scatter Management: No Grid vs. 1D ASG vs. 2D ASG',
      caption: 'Mechanical anti-scatter grid trade-offs [L1 s18–s20 · N1 p2]',
      columns: ['No ASG', '1D Linear ASG', '2D Crossed ASG'],
      rows: [
        {
          criterion: 'Geometry',
          values: [
            'Open path between patient/table and detector',
            'Parallel absorbing lamellae focused straight toward the tube',
            'Crossed cellular ("true grid") absorbing lamellae in both axes',
          ],
          sourceTag: '[L1 s19–s20 · N1 p2]',
        },
        {
          criterion: 'Scatter Rejection',
          values: [
            '0% (severe "film fog" & washed-out contrast)',
            'Blocks oblique scatter perpendicular to strips (up to ~70%)',
            'Blocks oblique scatter in both orthogonal planes (up to ~80%)',
          ],
          sourceTag: '[L1 s18–s20 · N1 p2]',
        },
        {
          criterion: 'Alignment & Mechanical Constraints',
          values: [
            'No grid alignment needed',
            'Must match focus distance to X-ray source; mechanically simpler',
            'Strict alignment in both directions; higher primary-ray interception and mechanical stability limits during fast rotation',
          ],
          sourceTag: '[L1 s19–s20 · N1 p2]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'ex-xray-1',
      question:
        'State the wave–particle equations and photon energy range of medical X-rays, and explain how soft and hard X-rays are treated clinically.',
      sourceTag: '[L1 s16 · N1 p2]',
      oneSentence:
        'Medical X-rays span $20\\text{–}150\\text{ keV}$ obeying $c = \\lambda f$ and $E = h f$, where weakly penetrating soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$) are mostly filtered out in CT while penetrating hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$) form the image.',
      fiveLines:
        '- Electromagnetic relations: $c = \\lambda f$ and photon energy $E = h f$ ($h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$; $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$).\n- Diagnostic window: $20\\text{–}150\\text{ keV}$ (subset of general X-rays from $42\\text{ eV}$ to $500\\text{ keV}$).\n- Soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$): strongly absorbed in tissue, raising harm without aiding deep imaging, so tubes filter them out (exception: mammography).\n- Hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$): penetrate deep anatomy to reach the detector.\n- Because X-rays are ionizing radiation, strict dose limits and regulations apply.',
      fullParagraph:
        'X-rays are high-frequency electromagnetic waves obeying $c = \\lambda f$ that exhibit strong wave–particle dualism and interact with matter predominantly as discrete photons of energy $E = h f$ (with $h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$ and $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$). Although the general X-ray band spans $42\\text{ eV}$ to $500\\text{ keV}$, medical imaging operates between $20$ and $150\\text{ keV}$. Real X-ray tubes emit a polychromatic mix of soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$) and hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$). Because soft photons are strongly absorbed and increase ionizing radiation harm without effectively penetrating thick anatomy, CT systems filter them out at the source—leaving hard X-rays for penetration—whereas low-energy soft X-rays remain useful in specialized exams such as mammography.',
      keyTerms: ['c = λf', 'E = hf', '20–150 keV', 'Soft vs. Hard X-rays', 'Polychromatic spectrum', 'Ionizing radiation'],
    },
    {
      id: 'ex-xray-2',
      question:
        'What are the two major detrimental effects of scattered radiation in X-ray and CT imaging, and where does scattered radiation originate?',
      sourceTag: '[L1 s17–s19 · N1 p1–p2]',
      oneSentence:
        'Scattered radiation—originating mainly from Compton interactions in the patient and table top—both increases radiation burden on the patient and nearby staff and creates contrast-destroying image noise ("film fog").',
      fiveLines:
        '- Origin: Primary photons deflect inside the patient (primarily via Compton scattering) and off the patient table top.\n- Effect 1 (Dose burden): Deflected photons reach non-irradiated body regions of the patient as well as nearby physicians/staff.\n- Effect 2 (Image quality): Detectors cannot distinguish primary from scattered photons; oblique scatter lifts and flattens the attenuation profile ("film fog"), degrading contrast (as on the $75\\text{ kV}$ pelvis).\n- Mitigation: Beam collimation (aperture) and a focused Anti-Scatter Grid (ASG) directly ahead of the detector.',
      fullParagraph:
        'As primary X-rays pass through the patient and underlying table top, Compton scattering deflects a large fraction of photons away from their original straight-line paths. This scattered radiation produces two critical problems. First, deflected photons travel outside the primary beam, exposing unexamined organs of the patient as well as nearby physicians and staff to unnecessary ionizing radiation burden. Second, because X-ray detectors cannot tell primary photons apart from obliquely arriving scattered photons, scatter superimposes an unstructured background ("film fog") that lifts and flattens the transmitted attenuation profile. This drastically degrades image contrast—as seen in the washed-out $75\\text{ kV}$ pelvis radiograph before scatter removal—requiring beam collimation and a mechanical Anti-Scatter Grid.',
      keyTerms: ['Compton scattering', 'Patient burden', 'Physician burden', 'Film fog', 'Contrast loss', 'Table scatter'],
    },
    {
      id: 'ex-xray-3',
      question:
        'Explain how an Anti-Scatter Grid (ASG) works, how much scatter it removes, and compare 1D vs. 2D ASG designs.',
      sourceTag: '[L1 s19–s20 · N1 p2]',
      oneSentence:
        'An Anti-Scatter Grid places focused absorbing lamellae in front of the detector to transmit aligned primary rays while blocking ~70–80% of oblique scatter, with 2D crossed grids rejecting scatter in both axes at higher alignment and primary-beam cost than 1D linear grids.',
      fiveLines:
        '- Principle: Thin absorbing lamellae are angled toward the X-ray focal spot according to the source-to-grid distance.\n- Selectivity: Primary rays travel parallel to the lamella channels and reach the detector, while oblique scattered photons hit the walls and are absorbed.\n- Efficiency: Removes up to 70–80% of scattered radiation (never 100%).\n- 1D ASG: Parallel linear strips oriented toward the source; stops scatter perpendicular to the strips.\n- 2D ASG: Crossed cellular "true grid" stopping scatter in both axes, but harder to align, mechanically constrained during gantry rotation, and intercepts more primary rays.',
      fullParagraph:
        'An Anti-Scatter Grid (ASG) is a mechanical array of thin, X-ray-absorbing lamellae positioned directly in front of the detector. Because the lamellae are angled toward the X-ray tube focal spot based on the source distance, straight primary photons pass cleanly through the inter-lamellar channels to record true anatomical attenuation, whereas obliquely deflected scattered photons strike the absorbing walls and are eliminated. Although an ASG cannot achieve 100% removal, it typically eliminates 70–80% of scatter and markedly restores diagnostic contrast. A 1D ASG uses parallel linear lamellae to suppress scatter along one axis, whereas a 2D ASG uses a crossed cellular grid to block scatter in both orthogonal directions—at the cost of stricter focal alignment, greater primary-ray interception, and mechanical stability limits under CT gantry rotation.',
      keyTerms: ['Focused lamellae', '70–80% scatter removal', '1D linear ASG', '2D crossed ASG', 'Alignment sensitivity'],
    },
    {
      id: 'ex-xray-4',
      question:
        'Name the three main interactions of diagnostic X-rays with matter listed in Lecture 1 and explain why bone appears much more prominent than soft tissue.',
      sourceTag: '[L1 s16]',
      oneSentence:
        'Diagnostic X-rays undergo photoelectric absorption, Compton scattering, or interaction-free passage, and because interaction strength is highly material-dependent, dense high-atomic-number bone attenuates far more strongly than soft tissue.',
      fiveLines:
        '- Photoelectric effect: Photon transfers all energy to a bound atomic electron and is absorbed.\n- Compton scattering: Photon deflects off an electron at an oblique angle, creating scattered radiation.\n- Interaction-free passage: Photon traverses the atom without interacting and reaches the detector.\n- Material dependence: Attenuation depends strongly on tissue composition and density, causing bones to absorb much more strongly than surrounding soft tissue.',
      fullParagraph:
        'Within the $20\\text{–}150\\text{ keV}$ medical imaging window, X-ray photons undergo three principal interactions with matter: complete absorption via the photoelectric effect, oblique deflection via Compton scattering, and interaction-free passage straight through atoms. Crucially, the probability of photoelectric absorption and Compton scattering is highly material-dependent. Because bone has higher physical density and higher effective atomic number than soft tissue, bone absorbs a much larger fraction of incident X-rays, casting a stark attenuation contrast against soft organs and air.',
      keyTerms: ['Photoelectric effect', 'Compton scattering', 'Interaction-free passage', 'Material dependence'],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-xray-1',
      misconception: 'An Anti-Scatter Grid (ASG) removes 100% of scattered radiation without affecting primary X-rays.',
      correction:
        'An ASG removes roughly **70–80%** of scattered photons (never 100%) and inevitably absorbs some primary photons hitting the front faces of the lamellae.',
      sourceTag: '[L1 s19–s20 · N1 p2]',
    },
    {
      id: 'cm-xray-2',
      misconception: 'The X-ray detector electronically filters out scattered photons by recognizing their deflected direction.',
      correction:
        'Standard X-ray detectors **cannot distinguish** primary photons from scattered photons—mechanical suppression via an ASG in front of the detector is required.',
      sourceTag: '[L1 s19 · N1 p2]',
    },
    {
      id: 'cm-xray-3',
      misconception: 'Medical X-ray tubes emit a single monochromatic photon energy (e.g., exactly $75\\text{ keV}$).',
      correction:
        'X-ray tubes emit a broad **polychromatic spectrum** containing both soft and hard photons; low-energy soft photons are filtered out before the patient in CT because they increase harm without aiding deep imaging.',
      sourceTag: '[L1 s16 · N1 p2]',
    },
    {
      id: 'cm-xray-4',
      misconception: 'Plugging photon energy in $\\text{keV}$ directly into $f = E / h$ with $h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$.',
      correction:
        'Slide `[L1 s16]` states $h$ in **$\\text{MeV}\\cdot\\text{s}$**, not $\\text{keV}\\cdot\\text{s}$—always divide $\\text{keV}$ by $1{,}000$ to convert to $\\text{MeV}$ before computing $f = E/h$.',
      sourceTag: '[L1 s16]',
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
        'Slide [L1 s16] explicitly specifies medical imaging X-rays in the range of 20–150 keV (within the wider 42 eV–500 keV general X-ray band).',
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
        'What are the TWO primary negative effects of scattered radiation listed on Lecture 1 slide 19?',
      options: [
        'Unnecessary radiation burden (patient & physician) and image noise ("film fog") lowering contrast',
        'Improved edge sharpness and reduced patient exposure',
        'Pair generation in bone and elimination of soft X-rays',
        'Complete blockage of primary rays and zero detector signal',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L1 s19] explicitly highlights two consequences: (1) reaching other objects causing patient and physician burden, and (2) generating image noise ("film fog") that washes out contrast.',
      sourceTag: '[L1 s18–s19]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-xray-4',
      topicId: 'xray-physics-scatter',
      type: 'fill-term',
      prompt:
        'Name the mechanical device placed in front of the detector to absorb obliquely arriving scattered photons while letting aligned primary rays pass.',
      acceptedAnswers: [
        'anti-scatter grid',
        'anti scatter grid',
        'asg',
        'streustrahlenraster',
        'anti-scattering grid',
      ],
      hint: 'Abbreviated ASG in Lecture 1 [L1 s19–s20]',
      explanation:
        'Mechanical Anti-Scatter Grids (ASGs, German: Streustrahlenraster) use focused absorbing lamellae to block ~70–80% of oblique scatter.',
      sourceTag: '[L1 s19–s20 · N1 p2]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-xray-5',
      topicId: 'xray-physics-scatter',
      type: 'mcq',
      prompt:
        'Approximately what percentage of scattered radiation can a typical Anti-Scatter Grid remove according to the lecture notes?',
      options: ['Up to 70%–80%', '100% completely', 'Less than 10%', 'Exactly 50% only for 2D grids'],
      correctIndex: 0,
      explanation:
        'Lecture notes [N1 p2] emphasize that ASGs do not remove 100% of scatter, but block up to roughly 70%–80%.',
      sourceTag: '[L1 s19–s20 · N1 p2]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-xray-6',
      topicId: 'xray-physics-scatter',
      type: 'match-pairs',
      prompt: 'Match each physical component from Lecture 1 slide 19 to its role in the X-ray beam path.',
      pairs: [
        { left: 'Aperture / Base Plate', right: 'Collimates beam and blocks off-focal Wandstrahlen' },
        { left: 'Patient & Table Top', right: 'Sources of oblique Compton scattered radiation' },
        { left: 'Anti-Scatter Grid (ASG)', right: 'Focused lamellae absorbing oblique scatter ahead of detector' },
        { left: 'Rear Lead Plate', right: 'Shielding behind the detector absorbing residual X-rays' },
      ],
      explanation:
        'Slide [L1 s19] diagrams the full chain from X-ray tube (Wandstrahlen) → aperture/base plate → object & table scatter → ASG → detector → lead plate.',
      sourceTag: '[L1 s19]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-xray-7',
      topicId: 'xray-physics-scatter',
      type: 'true-false',
      prompt:
        'True or False: In standard CT imaging, soft X-rays (~15–60 keV) are deliberately boosted because they penetrate dense bone with minimal patient harm.',
      correctAnswer: false,
      justificationKey:
        'Soft X-rays are strongly absorbed near the surface and increase patient harm without aiding deep imaging, so CT systems filter them out at the source [N1 p2].',
      explanation:
        'False. Lecture notes [N1 p2] explain that soft photons cause more harm while contributing little to deep imaging and are filtered out at the source (whereas mammography uses predominantly soft radiation).',
      sourceTag: '[L1 s16 · N1 p2]',
      bloomLevel: 'Analyze',
    },
    {
      id: 'q-xray-8',
      topicId: 'xray-physics-scatter',
      type: 'order-steps',
      prompt: 'Order the components encountered by a primary X-ray photon from generation to final rear shielding [L1 s19].',
      correctOrder: [
        'X-ray tube (with Wandstrahlen)',
        'Aperture / pinhole and base plate',
        'Patient object and table top',
        'Anti-scatter grid (angled lamellae)',
        'X-ray detector and rear lead plate',
      ],
      explanation:
        'This follows the exact top-to-bottom physical stack drawn on Lecture 1 slide 19.',
      sourceTag: '[L1 s19]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-xray-9',
      topicId: 'xray-physics-scatter',
      type: 'mcq',
      prompt:
        'Compared with a 1D Anti-Scatter Grid, what distinguishes a 2D Anti-Scatter Grid?',
      options: [
        'Crossed lamellae form a true 2D grid suppressing oblique scatter in both orthogonal planes, with tighter alignment and primary-ray trade-offs',
        'It eliminates the need to orient lamellae toward the X-ray source',
        'It electronically tags primary vs. scattered photons inside the detector',
        'It only works for soft X-rays below 20 keV',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L1 s20] and [N1 p2] contrast 1D parallel strips against 2D crossed "true grids" that block scatter in both axes at higher alignment and primary-transmission cost.',
      sourceTag: '[L1 s20 · N1 p2]',
      bloomLevel: 'Analyze',
    },
  ],
  explainBack: [
    {
      id: 'eb-xray-1',
      prompt:
        'Walk through the physics of an X-ray beam from the tube to the detector: define soft vs. hard X-rays, explain why scattered radiation degrades the 75 kV pelvis image, and describe how an ASG fixes it.',
      sourceTag: '[L1 s16–s20 · N1 p1–p2]',
      modelAnswer:
        'Medical X-rays occupy 20–150 keV (obeying c = λf and E = hf) and are emitted as a polychromatic mix of soft X-rays (~15–60 keV, strongly absorbed and mostly filtered out in CT except mammography) and hard X-rays (~60–150 keV, deeply penetrating). Inside the patient and table top, photons undergo photoelectric absorption, Compton scattering, or interaction-free passage. Compton-scattered photons deflect at oblique angles, creating radiation burden for patient and staff while landing on incorrect detector pixels as "film fog" that washes out contrast (as in the low-contrast 75 kV pelvis image). Because the detector cannot distinguish primary from scattered photons, a focused 1D or 2D Anti-Scatter Grid with absorbing lamellae aimed at the source is placed directly before the detector to pass straight primary rays and block ~70–80% of oblique scatter.',
      rubricPoints: [
        'States 20–150 keV medical range and distinguishes soft (~15–60 keV) vs. hard (~60–150 keV)',
        'Names photoelectric effect and Compton scattering as core interactions',
        'States both scatter consequences: patient/physician burden and film fog / contrast loss',
        'Explains focused ASG lamellae removing ~70–80% of oblique scatter because the detector cannot separate them',
      ],
    },
    {
      id: 'eb-xray-2',
      prompt:
        'Compare 1D linear and 2D crossed Anti-Scatter Grids, and explain why grid design cannot simply pack infinitely many tall lamellae.',
      sourceTag: '[L1 s19–s20 · N1 p2]',
      modelAnswer:
        'A 1D ASG arranges parallel absorbing lamellae aimed straight toward the X-ray source, suppressing oblique scatter perpendicular to the strips while still allowing scatter travelling along the strip channels to pass. A 2D ASG adds an orthogonal set of lamellae ("a true grid"), blocking oblique scatter in both planes and improving contrast further. However, grid geometry cannot be scaled indefinitely: lamella focus must match the exact source distance, alignment tolerances become tighter, dense septa intercept more primary photons, and mechanical stability limits restrict lamella height and density during high-speed CT gantry rotation.',
      rubricPoints: [
        'Distinguishes 1D parallel strips vs. 2D crossed cellular grid',
        'Explains directional scatter rejection advantage of 2D over 1D',
        'Notes source-focus alignment requirement and 70–80% practical ceiling',
        'Mentions mechanical stability during rotation and primary-beam attenuation constraints',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L1 s16]',
      issue:
        'Slide prints λ ≈ 3×10⁻⁸–3×10⁻¹¹ m alongside f ≈ 10⁵–10¹⁰ GHz and E = 42 eV–500 keV. Via exact c = λf, λ = 3×10⁻⁸ m gives f = 10⁷ GHz (41.4 eV), while 500 keV corresponds to λ ≈ 2.5×10⁻¹² m (1.2×10¹¹ GHz).',
    },
    {
      sourceTag: '[N1 p2]',
      issue:
        'Handwritten notes state that increasing ASG lamellae is "limited due to stability during rotation" alongside a phrase reading "decreases primary radiation absorption". Physically, adding denser lamellae increases primary-beam interception (reducing primary transmission), unless reducing septum thickness was meant—verify phrasing with the lecturer.',
    },
  ],
};
