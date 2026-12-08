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
        text: 'X-rays are high-frequency electromagnetic waves obeying $c = \\lambda \\cdot f$ ($\\lambda \\approx 3 \\times 10^{-8}$ to $3 \\times 10^{-11}\\text{ m}$, $f \\approx 10^5$ to $10^{10}\\text{ GHz}$) and exhibiting strong wave–particle dualism as **photons** with $E = h \\cdot f$ ($h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$).',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'While general X-rays span $42\\text{ eV}$ to $500\\text{ keV}$, **medical imaging uses $20\\text{–}150\\text{ keV}$**, divided clinically into **soft X-rays** ($\\sim 15\\text{–}60\\text{ keV}$) and **hard X-rays** ($\\sim 60\\text{–}150\\text{ keV}$).',
        sourceTag: '[L1 s16 · N1 p1–p2]',
      },
      {
        text: 'Because X-rays deeply penetrate and strongly ionize atoms and molecules (**ionizing radiation**), they endanger living organisms and require strict dose limits and regulations.',
        sourceTag: '[L1 s16]',
      },
      {
        text: 'The three key X-ray interactions with matter in medical imaging are the **photoelectric effect**, **Compton scattering**, and **interaction-free passage**; interaction strength is strongly material-dependent (bones absorb more strongly than soft tissue).',
        sourceTag: '[L1 s16 · N1 p1]',
      },
      {
        text: '**Scattered radiation** (*Streustrahlung*) has two major negative effects: (1) unnecessary **patient and physician radiation burden** outside the primary beam, and (2) **image noise ("film fog")** that severely lowers contrast (as shown on the 75 kV pelvis radiograph).',
        sourceTag: '[L1 s17–s19 · N1 p1–p2]',
      },
      {
        text: 'Because the detector cannot distinguish primary from scattered photons, a focused mechanical **Anti-Scatter Grid (ASG)** (*Streustrahlenraster*)—built as a **1D linear** or **2D crossed** grid of angled lamellae—removes roughly **70–80%** of oblique scatter before it reaches the detector.',
        sourceTag: '[L1 s19–s20 · N1 p2]',
      },
    ],
    mustRemember: [
      {
        text: 'Medical X-rays span $20\\text{–}150\\text{ keV}$ ($E = hf$, $c = \\lambda f$, $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$): soft X-rays ($15\\text{–}60\\text{ keV}$) are strongly absorbed and mostly filtered out in CT; hard X-rays ($60\\text{–}150\\text{ keV}$) penetrate the body.',
        sourceTag: '[L1 s16 · N1 p2]',
      },
      {
        text: 'Scattered radiation causes both radiation burden (patient & physician) and image contrast degradation ("film fog"); mechanical ASGs eliminate ~70–80% of oblique scatter.',
        sourceTag: '[L1 s17–s19 · N1 p2]',
      },
      {
        text: '1D ASGs use parallel lamellae aimed at the source; 2D ASGs ("true grids") suppress scatter in both orthogonal axes but face tighter alignment and mechanical/primary-transmission constraints.',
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
        'Electromagnetic radiation with $\\lambda \\approx 3 \\times 10^{-8}$ to $3 \\times 10^{-11}\\text{ m}$ and $f \\approx 10^5$ to $10^{10}\\text{ GHz}$, behaving largely like photons with $c = \\lambda f$ and $E = h f$ ($1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$).',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L1 s16]'],
    },
    {
      id: 'c-soft-hard-xrays',
      topicId: 'xray-physics-scatter',
      name: 'Soft vs. Hard X-Rays',
      definition:
        'Clinical subdivision of diagnostic polychromatic X-rays ($20\\text{–}150\\text{ keV}$) into soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$, low penetration, high patient dose, filtered out except in e.g. mammography) and hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$, deep penetration).',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s16]', '[N1 p2]'],
    },
    {
      id: 'c-ionizing-burden',
      topicId: 'xray-physics-scatter',
      name: 'Ionizing Radiation & Dose Burden',
      germanTerm: 'Ionisierende Strahlung',
      definition:
        'Deeply penetrating X-rays strongly ionize atoms and molecules in living organisms, requiring dose regulations and creating both patient and physician exposure burdens when scattered.',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s16, s19]', '[N1 p1]'],
    },
    {
      id: 'c-scattered-radiation',
      topicId: 'xray-physics-scatter',
      name: 'Scattered Radiation',
      germanTerm: 'Streustrahlung',
      definition:
        'Photons deflected from their straight primary trajectory inside the patient or table top (especially via Compton scattering) that strike wrong detector pixels and create contrast-destroying "film fog".',
      prerequisiteIds: ['c-xray-em-wave'],
      sourceTags: ['[L1 s17–s19]', '[N1 p1–p2]'],
    },
    {
      id: 'c-asg',
      topicId: 'xray-physics-scatter',
      name: 'Anti-Scatter Grid (ASG)',
      germanTerm: 'Streustrahlenraster',
      definition:
        'Mechanical array of angled absorbing lamellae placed between patient and detector, focused on the X-ray source to pass straight primary rays while blocking up to 70–80% of oblique scatter.',
      prerequisiteIds: ['c-scattered-radiation'],
      sourceTags: ['[L1 s19–s20]', '[N1 p2]'],
    },
    {
      id: 'c-asg-1d-2d',
      topicId: 'xray-physics-scatter',
      name: '1D vs. 2D Anti-Scatter Grids',
      definition:
        '1D ASGs align parallel lamellae straight toward the tube to reject scatter in one plane; 2D ASGs form a crossed "true grid" suppressing scatter in both orthogonal planes.',
      prerequisiteIds: ['c-asg'],
      sourceTags: ['[L1 s20]', '[N1 p2]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'X-Rays as Tiny High-Energy Bullets (Photons)',
        paragraphs: [
          'Although X-rays sit on the same electromagnetic spectrum as visible light and radio waves, their frequencies are so high ($10^5\\text{–}10^{10}\\text{ GHz}$) and wavelengths so tiny ($3 \\times 10^{-8}$ to $3 \\times 10^{-11}\\text{ m}$) that they usually behave less like gentle ripples and more like discrete energy packets called **photons**.',
          'Each photon carries energy $E = hf$. Because an X-ray tube emits a broad **polychromatic spectrum** rather than a single energy, every beam contains both **soft X-rays** ($\\sim 15\\text{–}60\\text{ keV}$, easily stopped in shallow tissue—mostly filtered out before reaching the patient except in specialized exams like mammography) and **hard X-rays** ($\\sim 60\\text{–}150\\text{ keV}$, penetrating deep enough to reach the detector).',
        ],
        keyTerms: [
          {
            term: 'Wave–particle dualism',
            note: 'X-rays obey wave relations (c = λf) yet interact with tissue mainly as discrete photons (E = hf)',
          },
          {
            term: 'Polychromatic spectrum',
            note: 'Real X-ray tubes emit a mix of soft and hard photon energies simultaneously [N1 p2]',
          },
        ],
        sourceTag: '[L1 s16 · N1 p1–p2]',
      },
      {
        heading: 'Why Scattered Radiation Ruins Contrast Like Headlights in Fog',
        paragraphs: [
          'In an ideal radiograph, every photon travels straight from the tube focal spot through the patient to the detector, so a dense bone casts a sharp dark shadow in the transmitted intensity profile. In reality, **Compton scattering** bounces photons sideways inside the patient and the table top.',
          'Because the X-ray detector simply counts arriving photons and **cannot tell whether a photon arrived straight or bounced at an angle**, those oblique scattered photons pile on top of the true shadow as a smooth hazy floor—called **"film fog"**. Just like bright fog washes out the silhouette of a tree, scattered radiation dramatically flattens contrast, as dramatically demonstrated by the 75 kV pelvis radiographs on slide 18.',
        ],
        sourceTag: '[L1 s17–s19 · N1 p2]',
        examFocus:
          'Always list BOTH consequences of scattered radiation from [L1 s19]: (1) radiation burden to patient & nearby physician/staff, and (2) image noise / contrast loss ("film fog").',
      },
    ],
    technical: [
      {
        heading: 'Diagnostic X-Ray Parameters & Matter Interactions',
        paragraphs: [
          'Lecture 1 slide 16 establishes the exact physical numbers and three core matter interactions needed for the rest of the CT course:',
        ],
        bullets: [
          '**General vs. Medical Energy Range**: X-rays span $42\\text{ eV}$ to $500\\text{ keV}$ overall, while **medical imaging uses $20\\text{ keV} \\dots 150\\text{ keV}$**.',
          '**Ionization Hazard**: Deep penetration causes strong ionization of atoms and molecules (**ionizing radiation**), necessitating legal dose limits, measurements, and radiation protection protocols.',
          '**Three Core Interactions with Matter**: (1) **Photoelectric effect** (photon completely absorbed by an inner electron), (2) **Compton scattering** (photon deflected off an electron—flagged in [N1 p1] as *"really important! might harm nearby people"*), and (3) **Interaction-free passage** of an atom.',
          '**Material Dependence**: Interaction strength varies strongly by material (bones absorb far more strongly than soft tissue), creating anatomical image contrast.',
        ],
        sourceTag: '[L1 s16 · N1 p1]',
      },
      {
        heading: 'Physical Beam Geometry & Scatter Sources in Radiography / CT',
        paragraphs: [
          'Slide 19 maps every physical component along the beam path that either generates or blocks unwanted radiation:',
        ],
        steps: [
          '**X-Ray Tube & Off-Focal Wall Rays (*Wandstrahlen*)**: Stray radiation originates from the tube housing outside the primary focal spot.',
          '**Base Plate & Aperture (Pinhole)**: Collimates the primary beam and stops *Wandstrahlen* before they reach the patient.',
          '**Object & Table Top Scatter**: Primary photons scatter both inside the patient\'s body and off the underlying patient **table top** (*scattered radiation of the table*).',
          '**Focused Anti-Scatter Grid (ASG)**: Sits immediately ahead of the detector; thin absorbing lamellae are angled toward the source focus (depending on source-to-grid distance) so straight primary rays slip through the gaps while oblique scattered photons strike the lamella walls and are absorbed.',
          '**X-Ray Detector & Lead Plate**: The detector records the cleaned transmitted signal; a **lead plate** behind the detector absorbs remaining transmitted photons for radiation protection.',
        ],
        keyTerms: [
          {
            term: 'Wandstrahlen',
            germanTerm: 'Wandstrahlen',
            note: 'Off-focal stray radiation from the X-ray tube blocked by the aperture/base plate [L1 s19]',
          },
          {
            term: 'Anti-Scatter Grid (ASG)',
            germanTerm: 'Streustrahlenraster',
            note: 'Focused lamella grid blocking ~70–80% of oblique scatter [L1 s19–s20 · N1 p2]',
          },
        ],
        sourceTag: '[L1 s19 · N1 p2]',
      },
      {
        heading: '1D Linear vs. 2D Crossed Anti-Scatter Grids',
        paragraphs: [
          'Lecture 1 slide 20 and [N1 p2] contrast two mechanical grid designs:',
        ],
        bullets: [
          '**1D ASG (Parallel / Linear Lamellae)**: Thin absorbing strips run parallel along one direction, always oriented straight toward the X-ray tube focus. Rejects oblique scatter perpendicular to the strips, while scatter travelling parallel to the strip channels can still slip through.',
          '**2D ASG (Crossed / Cellular "True Grid")**: Adds a second orthogonal set of lamellae to create a 2D honeycomb/cell matrix, blocking oblique scattered photons in **both** spatial planes.',
          '**Practical Limits**: An ASG never eliminates 100% of scatter (typical removal is up to **70–80%**). Adding taller or denser lamellae improves scatter rejection, but is physically bounded by mechanical stability during rapid CT gantry rotation, tighter alignment sensitivity to the focal spot, and primary-beam interception.',
        ],
        sourceTag: '[L1 s20 · N1 p2]',
        checkWithLecturer:
          'In handwritten lecture notes [N1 p2], the bullet on increasing ASG lamellae notes "not unlimited — limited due to stability during rotation" alongside a phrase reading "decreases primary radiation absorption". In standard X-ray physics, denser/more lamellae actually increase primary-beam attenuation (requiring higher dose), unless referring to reducing lamella thickness. Confirm the intended wording with the lecturer.',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Exact X-Ray Wave–Particle Equations & Constants',
        paragraphs: [
          'Know all three exact equations and both numerical constants printed on Lecture 1 slide 16:',
        ],
        formulas: [
          {
            label: 'Electromagnetic Wave Relation',
            latex: 'c = \\lambda \\cdot f',
            caption: 'λ ≈ 3×10⁻⁸ m to 3×10⁻¹¹ m; f ≈ 10⁵ GHz to 10¹⁰ GHz [L1 s16]',
          },
          {
            label: 'Photon Energy Relation',
            latex: 'E = h \\cdot f, \\qquad h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}',
            caption: 'Medical imaging window: 20 keV … 150 keV [L1 s16]',
          },
          {
            label: 'Electron-Volt Unit Conversion',
            latex: '1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ CV} = 1.602 \\times 10^{-19}\\text{ J}',
            caption: 'Standard particle-physics energy unit used in CT [L1 s16]',
          },
        ],
        bullets: [
          '**Combining $c = \\lambda f$ and $E = hf$**: Yields $E = hc / \\lambda$, so doubling photon energy cuts wavelength in half and doubles frequency.',
          '**Beam Filtration Edge Case ([N1 p2])**: Because tubes emit a polychromatic beam, soft photons ($< 60\\text{ keV}$) contribute heavily to patient skin dose while barely penetrating the torso; pre-patient filtration removes soft photons in CT, whereas **mammography** intentionally retains soft X-rays to differentiate low-density breast tissue.',
        ],
        sourceTag: '[L1 s16 · N1 p2]',
        examFocus:
          'Quick unit trap: slide 16 writes Planck\'s constant $h$ in $\\text{MeV}\\cdot\\text{s}$ ($4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$), NOT $\\text{J}\\cdot\\text{s}$! Convert $\\text{keV} \\to \\text{MeV}$ (divide by 1000) before plugging into $f = E/h$.',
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
          values: ['~15–60 keV', '~60–150 keV'],
          sourceTag: '[L1 s16]',
        },
        {
          criterion: 'Frequency & Wavelength',
          values: ['Lower frequency, longer wavelength λ', 'Higher frequency, shorter wavelength λ'],
          sourceTag: '[L1 s16]',
        },
        {
          criterion: 'Tissue Penetration & Absorption',
          values: [
            'Strong absorption, shallow penetration; contributes heavily to patient dose without reaching detector in thick anatomy',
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
        'Medical X-rays span 20–150 keV obeying c = λf and E = hf, where weakly penetrating soft X-rays (~15–60 keV) are mostly filtered out in CT while penetrating hard X-rays (~60–150 keV) form the image.',
      fiveLines:
        '- Electromagnetic relations: c = λf and photon energy E = hf (h = 4.136 × 10⁻²¹ MeV·s; 1 eV = 1.602 × 10⁻¹⁹ J).\n- Diagnostic window: 20–150 keV (subset of general X-rays from 42 eV to 500 keV).\n- Soft X-rays (~15–60 keV): absorbed strongly in tissue, raising harm without aiding deep imaging, so tubes filter them out (exception: mammography).\n- Hard X-rays (~60–150 keV): penetrate deep anatomy to reach the detector.\n- Because X-rays are ionizing radiation, strict dose limits and regulations apply.',
      fullParagraph:
        'X-rays are high-frequency electromagnetic waves obeying c = λf that exhibit strong wave–particle dualism and interact with matter predominantly as discrete photons of energy E = hf (with h = 4.136 × 10⁻²¹ MeV·s and 1 eV = 1.602 × 10⁻¹⁹ J). Although the general X-ray band spans 42 eV to 500 keV, medical imaging operates between 20 and 150 keV. Real X-ray tubes emit a polychromatic mix of soft X-rays (~15–60 keV) and hard X-rays (~60–150 keV). Because soft photons are strongly absorbed and increase ionizing radiation harm without effectively penetrating thick anatomy, CT systems filter them out at the source—leaving hard X-rays for penetration—whereas low-energy soft X-rays remain useful in specialized exams such as mammography.',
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
        '- Origin: Primary photons deflect inside the patient (primarily via Compton scattering) and off the patient table top.\n- Effect 1 (Dose burden): Deflected photons reach non-irradiated body regions of the patient as well as nearby physicians/staff.\n- Effect 2 (Image quality): Detectors cannot distinguish primary from scattered photons; oblique scatter adds an unstructured background ("film fog") that flattens contrast (demonstrated on the 75 kV pelvis).\n- Mitigation: Beam collimation (aperture) and a focused Anti-Scatter Grid (ASG) directly ahead of the detector.',
      fullParagraph:
        'As primary X-rays pass through the patient and underlying table top, Compton scattering deflects a large fraction of photons away from their original straight-line paths. This scattered radiation produces two critical problems. First, deflected photons travel outside the primary beam, exposing unexamined organs of the patient as well as nearby physicians and staff to unnecessary ionizing radiation burden. Second, because X-ray detectors cannot tell primary photons apart from obliquely arriving scattered photons, scatter superimposes a smooth, uninformative background ("film fog") onto the transmitted attenuation profile. This drastically degrades image contrast—as seen in the washed-out 75 kV pelvis radiograph before scatter removal—requiring beam collimation and a mechanical Anti-Scatter Grid.',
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
        'Within the 20–150 keV medical imaging window, X-ray photons undergo three principal interactions with matter: complete absorption via the photoelectric effect, oblique deflection via Compton scattering, and interaction-free passage straight through atoms. Crucially, the probability of photoelectric absorption and Compton scattering is highly material-dependent. Because bone has higher physical density and higher effective atomic number than soft tissue, bone absorbs a much larger fraction of incident X-rays, casting a stark attenuation contrast against soft organs and air.',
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
      misconception: 'Medical X-ray tubes emit a single monochromatic photon energy (e.g., exactly 75 keV).',
      correction:
        'X-ray tubes emit a broad **polychromatic spectrum** containing both soft and hard photons; low-energy soft photons are filtered out before the patient in CT because they increase harm without aiding deep imaging.',
      sourceTag: '[L1 s16 · N1 p2]',
    },
    {
      id: 'cm-xray-4',
      misconception: 'Plugging photon energy in keV directly into $f = E / h$ with $h = 4.136 \\times 10^{-21}\\text{ MeV}\\cdot\\text{s}$.',
      correction:
        'Slide [L1 s16] states $h$ in **MeV·s**, not keV·s—always divide keV by $1000$ to convert to MeV before computing $f = E/h$.',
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
      sourceTag: '[N1 p2]',
      issue:
        'Handwritten notes state that increasing ASG lamellae is "limited due to stability during rotation" alongside a phrase reading "decreases primary radiation absorption". Physically, adding denser lamellae increases primary-beam interception (higher dose), unless reducing septum thickness was meant—verify phrasing with the lecturer.',
    },
  ],
};
