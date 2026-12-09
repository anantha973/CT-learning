import type { TopicData } from '../../types/study';

export const topicHounsfieldWindowing: TopicData = {
  meta: {
    id: 'hounsfield-windowing',
    order: 4,
    title: 'Hounsfield Scale (HU) & Gray-Scale Windowing',
    shortTitle: 'Hounsfield Scale & Windowing',
    goal: 'Define relative attenuation in Hounsfield Units anchored to water, recall key anatomical HU ranges in English and German, explain what CT voxel gray values encode, and demonstrate why gray-scale windowing is essential for soft-tissue contrast.',
    skimMinutes: 7,
    deepMinutes: 20,
    importance: 3,
    accent: 'emerald',
    pipelineStage: 'display',
    prerequisiteTopicIds: ['attenuation-lambert-beer'],
    sourceLectures: ['L1', 'T3'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'Because raw $\\mu$ ($\\text{cm}^{-1}$) shifts with photon energy and the human body is ~60% water, CT uses the normalized **Hounsfield Scale**: $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$ [HU].',
        sourceTag: '[L1 s27]',
      },
      {
        text: 'Two calibration anchors fix the scale: **Water (*Wasser*) = $0\\text{ HU}$** ($\\pm 4\\text{ HU}$ on s29) and **Air (*Luft*) $\\approx -1000\\text{ HU}$** ($-990$ to $-1000\\text{ HU}$, since $\\mu_{\\text{Air}} \\approx 0$).',
        sourceTag: '[L1 s27–s29]',
      },
      {
        text: 'Tissues attenuating LESS than water sit in the negative range: **Fat (*Fett*)** $-80$ to $-100\\text{ HU}$ and **Lung (*Lunge*)** $-550$ to $-950\\text{ HU}$.',
        sourceTag: '[L1 s28–s29]',
      },
      {
        text: 'Positive HU spans **soft organs** ($+20$ to $+70\\text{ HU}$: Kidney, Pancreas, Blood, Liver), **Spongy bone** ($+50$ to $+200\\text{ HU}$), and **Compact bone** ($+250$ to $>+1000\\text{ HU}$, up to $+3000\\text{ HU}$ on s28).',
        sourceTag: '[L1 s28–s29]',
      },
      {
        text: 'Each CT pixel (3D **voxel**) gray value encodes local attenuation relative to water, directly reflecting physical density $\\rho$ and atomic composition $Z$.',
        sourceTag: '[L1 s21, s27 · T3 p3]',
      },
      {
        text: '**Windowing** (*Fensterung*) maps a narrow target interval (e.g., **$0\\text{–}80\\text{ HU}$** on s29) across the entire black-to-white display so soft organs become clearly distinguishable.',
        sourceTag: '[L1 s29]',
      },
    ],
    mustRemember: [
      {
        text: 'Hounsfield formula: $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$ — anchors Water at $0\\text{ HU}$ and Air at $-1000\\text{ HU}$.',
        sourceTag: '[L1 s27]',
      },
      {
        text: 'Anatomical HU order: Air ($-1000$) < Lung ($-950..-550$) < Fat ($-100..-80$) < Water ($0$) < Kidney ($20..40$) < Pancreas ($30..50$) < Blood ($50..60$) < Liver ($50..70$) < Spongy bone ($50..200$) < Compact bone ($250..>1000$).',
        sourceTag: '[L1 s28–s29]',
      },
      {
        text: 'Narrow Windowing (e.g., $0\\text{–}80\\text{ HU}$) stretches subtle soft-organ differences across all monitor gray shades while clipping tissues below the window to pure black and above to pure white.',
        sourceTag: '[L1 s29]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-hounsfield-scale',
      topicId: 'hounsfield-windowing',
      name: 'Hounsfield Scale (HU / CT Number)',
      germanTerm: 'Hounsfield-Skala (CT-Zahl)',
      definition:
        'Standardized relative attenuation scale defined as $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$, placing water at $0\\text{ HU}$ and air at $-1000\\text{ HU}$.',
      prerequisiteIds: ['c-tissue-mu-60kev'],
      sourceTags: ['[L1 s27–s28]'],
    },
    {
      id: 'c-hu-water-reference',
      topicId: 'hounsfield-windowing',
      name: 'Water as Reference Material',
      germanTerm: 'Wasser als Referenz',
      definition:
        'Water anchors $0\\text{ HU}$ because the human body consists of roughly 60% water and almost all non-bone biological tissues have $\\mu$ values very close to $\\mu_{\\text{Water}}$.',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L1 s27]'],
    },
    {
      id: 'c-hu-tissue-ranges',
      topicId: 'hounsfield-windowing',
      name: 'Anatomical Tissue HU Reference Ranges (EN/DE)',
      definition:
        'Canonical HU intervals from Lecture 1: Air ($-1000$), Lung ($-550..-950$), Fat ($-80..-100$), Water ($0$), Kidney ($20..40$), Pancreas ($30..50$), Blood ($50..60$), Liver ($50..70$), Spongy Bone ($50..200$), Compact Bone ($250..>1000$).',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L1 s28–s29]'],
    },
    {
      id: 'c-windowing',
      topicId: 'hounsfield-windowing',
      name: 'Gray-Scale Windowing',
      germanTerm: 'Fensterung',
      definition:
        'Display mapping that assigns a selected diagnostic HU interval (such as $0\\text{–}80\\text{ HU}$ for abdominal soft tissue) to the entire black-to-white grayscale so small attenuation differences become visually distinct.',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L1 s29]'],
    },
    {
      id: 'c-window-center-width',
      topicId: 'hounsfield-windowing',
      name: 'Window Center (C) & Window Width (W)',
      germanTerm: 'Fensterlage & Fensterbreite',
      definition:
        'Parameters defining the displayed interval $[C - W/2, C + W/2]$: narrowing $W$ increases local contrast while clipping lower HU values to black and higher HU values to white.',
      prerequisiteIds: ['c-windowing'],
      sourceTags: ['[L1 s29]'],
      beyondSlides: true,
    },
    {
      id: 'c-voxel-gray-value',
      topicId: 'hounsfield-windowing',
      name: 'Voxel Gray Values & Tissue Composition',
      definition:
        'Each reconstructed pixel (voxel in 3D) gray value encodes the local linear attenuation coefficient (expressed in HU), reflecting physical density $\\rho$ and atomic number $Z$ of the tissue at that coordinate.',
      prerequisiteIds: ['c-hounsfield-scale'],
      sourceTags: ['[L1 s21, s27]', '[T3 p3]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Why Doctors Use Hounsfield Units Instead of Raw cm⁻¹',
        highlights: [
          {
            label: 'Air (Luft)',
            value: '−1000 HU',
            note: 'Ideal $\\mu \\approx 0$ ($-990$ to $-1000$ on s29)',
            tone: 'sky',
          },
          {
            label: 'Water (Wasser)',
            value: '0 HU',
            note: 'Calibration anchor ($-4$ to $+4\\text{ HU}$)',
            tone: 'accent',
          },
          {
            label: 'Soft Organs',
            value: '+20 to +70 HU',
            note: 'Kidney, Pancreas, Blood, Liver',
            tone: 'emerald',
          },
          {
            label: 'Compact Bone',
            value: '+250 to >+1000 HU',
            note: 'Upper scale reaches $+3000\\text{ HU}$ (s28)',
            tone: 'amber',
          },
        ],
        paragraphs: [
          'Physical attenuation $\\mu$ ($\\text{cm}^{-1}$) shifts whenever X-ray photon energy changes. Worse, soft tissues like Blood ($0.2150$), Brain ($0.2100$), and Water ($0.2030\\text{ cm}^{-1}$) are tiny decimals crammed right on top of each other.',
          'Because humans are roughly **60% water**, Godfrey Hounsfield anchored CT numbers to water ($0\\text{ HU}$) and scaled the relative difference by $1000$. A subtle $+5\\%$ shift above $\\mu_{\\text{Water}}$ becomes a crisp integer: **$+50\\text{ HU}$**.',
        ],
        keyTerms: [
          {
            term: 'Hounsfield Unit (HU) / CT number',
            germanTerm: 'CT-Zahl [HU]',
            note: 'Water-normalized relative attenuation scaled by 1000 [L1 s27–s29]',
          },
          {
            term: 'Water anchor (0 HU)',
            germanTerm: 'Wasser = 0 HU',
            note: 'Chosen because the human body is ~60% water [L1 s27]',
          },
        ],
        memoryHook:
          'Two-second sign check: anything less attenuating than water (Air, Lung, Fat) MUST be **negative HU**; anything more attenuating than water (soft organs, Blood, Bone) MUST be **positive HU**—and every $+1\\%$ step above $\\mu_{\\text{Water}}$ equals $+10\\text{ HU}$ [L1 s27–s29].',
        sourceTag: '[L1 s26–s27]',
        examFocus:
          'Check any quick HU calculation with two sanity rules: if $\\mu < \\mu_{\\text{Water}}$ (like Fat, Lung, or Air), HU MUST be negative; if $\\mu > \\mu_{\\text{Water}}$ (soft organs, Blood, Bone), HU MUST be positive.',
      },
      {
        heading: 'Why Windowing Is Like Zooming a Magnifying Glass onto Grayscale',
        paragraphs: [
          'A CT slice spans from **$-1000\\text{ HU}$ (Air)** to **$+1000\\text{–}3000\\text{ HU}$ (Compact Bone)**—over $2{,}000$ steps. Standard displays output only $256$ gray levels, and the human eye resolves far fewer at once.',
        ],
        analogy: {
          title: 'A grayscale magnifying glass over a 2,000-step scale',
          body: 'Spreading all $2000+\\text{ HU}$ linearly from black to white squashes the entire $20\\text{–}70\\text{ HU}$ soft-organ band (Kidney, Pancreas, Blood, Liver) into roughly **6 gray steps**—an unreadable uniform gray blob. **Windowing** (*Fensterung*) clamps everything below the window to pure black and above it to pure white, stretching a chosen slice like **$0\\text{–}80\\text{ HU}$** across all $256$ monitor shades [L1 s29].',
        },
        clinicalPearl:
          'Radiologists toggle window presets continuously on the exact same reconstructed CT scan: a narrow **$0\\text{–}80\\text{ HU}$** abdominal window separates Kidney ($20\\text{–}40$), Pancreas ($30\\text{–}50$), Blood ($50\\text{–}60$), and Liver ($50\\text{–}70$), whereas lung or bone windows intentionally trade soft-tissue contrast to inspect air-filled alveoli ($-550$ to $-950\\text{ HU}$) or cortical bone ($+250$ to $>+1000\\text{ HU}$) [L1 s28–s29].',
        sourceTag: '[L1 s29]',
      },
    ],
    technical: [
      {
        heading: 'Primary Anatomical HU Reference Table (Slide 29 Anchors)',
        paragraphs: [
          'Lecture 1 slide 29 pairs the full $-1000$ to $+1000+\\text{ HU}$ spectrum with a zoomed **$0\\text{–}80\\text{ HU}$** soft-tissue window in English and German. Memorize these ten primary landmarks first:',
        ],
        miniTable: {
          caption: 'Primary anatomical CT numbers from Lecture 1 slide 29 (EN & DE)',
          headers: ['Tissue (EN)', 'German (DE)', 'HU Range', 'Diagnostic Note'],
          rows: [
            ['Air', 'Luft', '$-990$ to $-1000$', 'Ideal $\\mu = 0 \\implies -1000\\text{ HU}$ [s29]'],
            ['Lung', 'Lunge', '$-550$ to $-950$', 'Air-filled alveoli lower mean $\\rho$ [s29]'],
            ['Fat', 'Fett', '$-80$ to $-100$', 'Negative HU; s28 bar extends toward $-200$ [s28–s29]'],
            ['Water', 'Wasser', '$0$ ($-4$ to $+4$)', 'Primary scanner calibration anchor [s27, s29]'],
            ['Kidney', 'Niere', '$+20$ to $+40$', 'Lowest of the four zoomed s29 organs [s29]'],
            ['Pancreas', 'Pankreas', '$+30$ to $+50$', 'Mid soft-organ band [s29]'],
            ['Blood', 'Blut', '$+50$ to $+60$', 'Matches $60\\text{ keV}$ check ($+59.1\\text{ HU}$) [s26, s29]'],
            ['Liver', 'Leber', '$+50$ to $+70$', 'Highest of the four zoomed s29 organs [s29]'],
            ['Spongy bone', 'spongiöser Knochen', '$+50$ to $+200$', 'Trabecular bone interior [s29]'],
            ['Compact bone', 'kompakter Knochen', '$+250$ to $>+1000$', 'Broken upper axis reaches $+3000\\text{ HU}$ on s28 [s28–s29]'],
          ],
        },
        sourceTag: '[L1 s28–s29]',
        checkWithLecturer:
          'Minor numerical range differences exist between the bar chart on `[L1 s28]` (e.g., fat drawn down toward $-200\\text{ HU}$, lung near $-200$ above the axis break, liver $\\sim 20\\text{–}65\\text{ HU}$) and the zoomed numeric scale on `[L1 s29]` (fat $-80$ to $-100\\text{ HU}$, lung $-550$ to $-950\\text{ HU}$, liver $50\\text{–}70\\text{ HU}$). Cite the explicit printed numbers on `[L1 s29]` as primary exam values.',
      },
      {
        heading: 'Additional Soft-Tissue Bar-Chart Landmarks (Slide 28)',
        paragraphs: [
          'The full bar chart on Lecture 1 slide 28 includes seven additional anatomical soft tissues alongside the primary slide 29 landmarks—all sitting near or inside the narrow soft-tissue window:',
        ],
        miniTable: {
          caption: 'Additional soft-tissue HU bars shown on Lecture 1 slide 28 (EN & DE)',
          headers: ['Tissue (EN)', 'German (DE)', 'Approx. s28 Bar Range', 'Relative Position'],
          rows: [
            ['Breast', 'Mamma', '$-50$ to $-100\\text{ HU}$', 'Fat-rich tissue; negative HU below water'],
            ['Colon', 'Darm', '$+10$ to $+30\\text{ HU}$', 'Low positive soft-tissue band'],
            ['Adrenal gland', 'Nebenniere', '$+10$ to $+25\\text{ HU}$', 'Low positive soft-tissue band'],
            ['Bladder', 'Blase', '$+15$ to $+35\\text{ HU}$', 'Fluid/soft-wall overlap above water'],
            ['Heart', 'Herz', '$+20$ to $+50\\text{ HU}$', 'Overlaps Pancreas & Kidney ranges'],
            ['Tumor', 'Tumor', '$+20$ to $+55\\text{ HU}$', 'Sits right inside soft-organ band (needs narrow window)'],
            ['Spleen', 'Milz', '$+35$ to $+50\\text{ HU}$', 'Just below Blood and Liver'],
          ],
        },
        clinicalPearl:
          'Notice that **Tumor** ($\\sim +20$ to $+55\\text{ HU}$) overlaps directly with healthy Liver, Kidney, and Pancreas—making narrow soft-tissue windowing (and often contrast agents) essential for detecting lesions `[L1 s28–s29]`.',
        sourceTag: '[L1 s28]',
      },
      {
        heading: 'What CT Voxel Gray Values Encode (Tutorial 3 Exercise 2c)',
        paragraphs: [
          'Tutorial 3 Exercise 2(c) asks what information is encoded in CT pixel/voxel gray values and how they relate to tissue density and composition:',
        ],
        bullets: [
          '**Physical Quantity Encoded**: Each 2D pixel represents a 3D **voxel** storing the reconstructed local linear attenuation $\\mu(x,y)$, normalized into **Hounsfield Units (HU)**.',
          '**Density ($\\rho$) & Atomic Number ($Z$)**: Since $\\mu = \\mu(x, E, \\rho, Z)$ (`[L1 s21]`), denser and higher-$Z$ tissues (calcium-rich bone) attenuate strongly and yield high positive HU values (bright/white).',
          '**Low-Density Tissues**: Lipid-rich fat or air-filled lung attenuate less than water, producing negative HU values displayed dark/black.',
          '**Display Lookup**: Screen brightness is not raw photon count—it is the **windowed mapping** of each voxel\'s HU value onto the monitor grayscale.',
        ],
        clinicalPearl:
          'Bright pixels on a CT image always represent **high X-ray attenuation** (dense or high-$Z$ structures like calcium-rich bone or metal), never high transmitted photon count. Air and lung transmit the most photons yet appear darkest because their local $\\mu$ is lowest [L1 s21, s27–s29 · T3 p3].',
        sourceTag: '[L1 s21, s27–s29 · T3 p3]',
        examFocus:
          'For Tutorial 3 Exercise 2(c), explicitly link all three levels: voxel gray level → windowed Hounsfield Unit (HU) → local attenuation coefficient $\\mu(E, \\rho, Z)$ driven by tissue density $\\rho$ and atomic number $Z$.',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Hounsfield Equation, 60 keV Cross-Check & Windowing Transfer Ramp',
        highlights: [
          {
            label: '60 keV Blood Check',
            value: '+59.1 HU',
            note: 'Matches $50\\text{–}60\\text{ HU}$ [L1 s26, s29]',
            tone: 'rose',
          },
          {
            label: '60 keV Fat Check',
            value: '−88.7 HU',
            note: 'Matches $-80$ to $-100\\text{ HU}$ [L1 s26, s29]',
            tone: 'amber',
          },
          {
            label: '60 keV Bone Check',
            value: '+970.4 HU',
            note: 'Matches compact bone [L1 s26, s29]',
            tone: 'sky',
          },
          {
            label: 'Slide 29 Soft Window',
            value: 'C = 40, W = 80 HU',
            note: 'Spans $[0, 80]\\text{ HU}$ ($3.19$ gray/HU)',
            tone: 'accent',
          },
        ],
        paragraphs: [
          'Plug the $60\\text{ keV}$ tissue table from `[L1 s26]` straight into the Hounsfield formula to cross-check slide 29, then map the result onto the $0\\text{–}80\\text{ HU}$ display window:',
        ],
        steps: [
          '**Verify Blood ($0.2150\\text{ cm}^{-1}$)**: $\\frac{0.2150 - 0.2030}{0.2030} \\cdot 1000 = +59.1\\text{ HU}$ — lands squarely inside slide 29’s $50\\text{–}60\\text{ HU}$ Blood band.',
          '**Verify Fat ($0.1850\\text{ cm}^{-1}$) & Bone ($0.4000\\text{ cm}^{-1}$)**: Fat yields $-88.7\\text{ HU}$ (inside $-80$ to $-100\\text{ HU}$); Bone yields $+970.4\\text{ HU}$ (compact bone).',
          '**Map onto the slide 29 Soft Window ($C = 40, W = 80\\text{ HU}$)**: Window spans $[C - W/2, C + W/2] = [0, 80]\\text{ HU}$, giving $255 / 80 \\approx 3.19$ gray levels per HU.',
          '**Check clipping & contrast**: Blood ($+59.1\\text{ HU}$) renders bright mid-gray ($G \\approx 188$), Fat ($-88.7\\text{ HU}$) clips pure black ($G = 0$), and Bone ($+970\\text{ HU}$) clips pure white ($G = 255$).',
        ],
        formulas: [
          {
            label: 'Hounsfield Scale (CT Number)',
            latex: '\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000\\quad [\\text{HU}]',
            caption: 'Water ($\\mu = \\mu_{\\text{Water}}$) $\\to 0\\text{ HU}$; Air ($\\mu \\approx 0$) $\\to -1000\\text{ HU}$ [L1 s27]',
          },
          {
            label: 'Worked 60 keV Verification (Blood & Fat from L1 s26)',
            latex: '\\text{HU}_{\\text{Blood}} = \\frac{0.2150 - 0.2030}{0.2030}\\cdot 1000 \\approx +59.1\\text{ HU}, \\qquad \\text{HU}_{\\text{Fat}} = \\frac{0.1850 - 0.2030}{0.2030}\\cdot 1000 \\approx -88.7\\text{ HU}',
            caption: 'Matches slide 29 ranges directly: Blood $50\\text{–}60\\text{ HU}$, Fat $-80$ to $-100\\text{ HU}$ [L1 s26–s29]',
          },
          {
            label: 'Piecewise-Linear Windowing Transfer Function (Beyond Slides)',
            latex: 'G(\\text{HU}) = \\begin{cases} 0 & \\text{HU} \\le C - W/2 \\\\ 255 \\cdot \\dfrac{\\text{HU} - (C - W/2)}{W} & C - W/2 < \\text{HU} < C + W/2 \\\\ 255 & \\text{HU} \\ge C + W/2 \\end{cases}',
            caption: 'For the slide 29 soft-tissue window $[0, 80]\\text{ HU}$: Center $C = 40\\text{ HU}$, Width $W = 80\\text{ HU}$',
          },
        ],
        sourceTag: '[L1 s26–s29]',
        beyondSlides: true,
        beyondSlidesNote:
          'Slide `[L1 s29]` illustrates windowing visually using the zoomed $0\\text{–}80\\text{ HU}$ soft-tissue band; the explicit Center ($C$) / Width ($W$) piecewise-linear display formula is standard clinical CT notation added here to make the Interactive Lab transparent.',
        checkWithLecturer:
          'Slide `[L1 s27]` contains two minor spelling typos: "Human consists of about 60% from whater" and "$\\mu_{\\text{Watter}}$" in the equation text.',
      },
    ],
  },
  compareTables: [
    {
      title: 'Physical Linear Attenuation μ [cm⁻¹] vs. Hounsfield Units [HU]',
      caption: 'Why clinical CT standardizes voxel values relative to water [L1 s26–s28]',
      columns: ['Absolute μ [cm⁻¹]', 'Hounsfield Scale [HU]'],
      rows: [
        {
          criterion: 'Definition & Units',
          values: [
            'Linear attenuation coefficient in Lambert-Beer law; unit $\\text{cm}^{-1}$',
            'Relative attenuation $\\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$; dimensionless Hounsfield Units [HU]',
          ],
          sourceTag: '[L1 s21, s27]',
        },
        {
          criterion: 'Sensitivity to Scanner Energy',
          values: [
            'Changes substantially with X-ray photon energy $E$',
            'Largely stabilized across scanners for water-like soft tissues by dividing out $\\mu_{\\text{Water}}(E)$',
          ],
          sourceTag: '[L1 s23, s27]',
        },
        {
          criterion: 'Readability for Soft Tissues',
          values: [
            'Tight decimal cluster (Blood $0.215$, Brain $0.210$, Water $0.203\\text{ cm}^{-1}$)',
            'Clean integer spread (Water $0$, Kidney $20\\text{–}40$, Blood $50\\text{–}60$, Liver $50\\text{–}70\\text{ HU}$)',
          ],
          sourceTag: '[L1 s26, s29]',
        },
      ],
    },
    {
      title: 'Clinical Windowing Modes: Full Scale vs. Soft-Tissue vs. Lung vs. Bone',
      caption: 'Effect of Window Center (C) and Width (W) on organ visibility [L1 s29]',
      columns: ['Full Scale', 'Soft Tissue (L1 s29)', 'Lung Window', 'Bone Window'],
      rows: [
        {
          criterion: 'Displayed HU Span',
          values: ['$-1000$ to $+1000\\text{ HU}$', '$0$ to $+80\\text{ HU}$ ($C=40, W=80$)', '$-1200$ to $0\\text{ HU}$ ($C=-600, W=1200$)', '$-400$ to $+1200\\text{ HU}$ ($C=400, W=1600$)'],
          sourceTag: '[L1 s29]',
        },
        {
          criterion: 'Structures Resolved Clearly',
          values: [
            'Only gross extremes (Air vs. Tissue vs. Bone)',
            'Kidney, Pancreas, Blood, Liver, subtle soft-tissue lesions',
            'Aerated lung parenchyma ($-550$ to $-950\\text{ HU}$) and airways',
            'Spongy bone ($+50..+200$) vs. compact bone ($+250..>1000\\text{ HU}$)',
          ],
          sourceTag: '[L1 s28–s29]',
        },
        {
          criterion: 'Clipping Trade-Off',
          values: [
            'Minimal clipping, very poor soft-tissue contrast',
            'Air, Lung, and Fat clip pure black; Bone clips pure white',
            'All positive soft organs and bone clip pure white',
            'Soft-organ differences compressed; Air/Lung clip dark',
          ],
          sourceTag: '[L1 s29]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'ex-hu-1',
      question:
        'Define the Hounsfield Scale mathematically, explain why water is chosen as the reference material, and verify the HU values of Water, Air, and Blood at 60 keV.',
      sourceTag: '[L1 s26–s27, s29]',
      oneSentence:
        'The Hounsfield Scale normalizes linear attenuation relative to water via $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$ because the human body is ~60% water, anchoring Water at $0\\text{ HU}$, Air at $-1000\\text{ HU}$, and Blood ($0.215$ vs. $0.203\\text{ cm}^{-1}$) at $\\approx +59\\text{ HU}$.',
      fiveLines:
        '- Formula: $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$ [HU].\n- Motivation: Raw $\\mu$ [$\\text{cm}^{-1}$] varies with photon energy and clusters soft tissues closely around water, since the human body is ~60% water.\n- Water ($\\mu = \\mu_{\\text{Water}}$): $\\frac{\\mu_{\\text{Water}} - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000 = 0\\text{ HU}$.\n- Air ($\\mu \\approx 0$): $\\frac{0 - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000 = -1000\\text{ HU}$.\n- Blood at $60\\text{ keV}$ ($0.2150$ vs. $0.2030\\text{ cm}^{-1}$): $\\frac{0.2150 - 0.2030}{0.2030} \\cdot 1000 \\approx +59.1\\text{ HU}$ (matching slide 29 range $50\\text{–}60\\text{ HU}$).',
      fullParagraph:
        'Because physical linear attenuation coefficients $\\mu$ [$\\text{cm}^{-1}$] depend on photon energy and compress biological soft tissues into tiny decimal variations, clinical CT converts $\\mu$ to relative Hounsfield Units (CT numbers): $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$. Water is chosen as the $0\\text{ HU}$ anchor because the human body consists of roughly 60% water, placing most soft organs within a clean positive integer band near zero. Substituting $\\mu = \\mu_{\\text{Water}}$ directly gives $0\\text{ HU}$, while substituting ideal air ($\\mu \\approx 0$) yields $-1000\\text{ HU}$. Applying the formula to Lecture 1’s $60\\text{ keV}$ tissue table gives $+59.1\\text{ HU}$ for Blood and $-88.7\\text{ HU}$ for Fat, matching the anatomical ranges on slide 29.',
      keyTerms: ['μ_rel = ((μ − μ_Water)/μ_Water)·1000', '~60% water', 'Water = 0 HU', 'Air = −1000 HU', 'Blood ≈ +59 HU'],
    },
    {
      id: 'ex-hu-2',
      question:
        'Explain what information is encoded in the gray values of pixels (voxels in 3D) within a CT image, and how these values relate to tissue density and composition.',
      sourceTag: '[L1 s21, s27–s29 · T3 p3]',
      oneSentence:
        'Each CT voxel gray value displays the windowed Hounsfield Unit—encoding local X-ray attenuation $\\mu(x, E, \\rho, Z)$—so denser, higher-$Z$ tissues like bone appear bright (high positive HU) while low-density air, lung, and fat appear dark (negative HU).',
      fiveLines:
        '- Every 2D pixel corresponds to a 3D volume element (voxel) storing local reconstructed attenuation $\\mu(x, y)$, normalized to Hounsfield Units (HU).\n- Attenuation $\\mu = \\mu(x, E, \\rho, Z)$ increases with physical density $\\rho$ and effective atomic number $Z$.\n- High-density / high-$Z$ materials (compact bone, $+250$ to $>+1000\\text{ HU}$) strongly attenuate X-rays and display bright/white.\n- Soft organs ($20\\text{–}70\\text{ HU}$) sit slightly above water ($0\\text{ HU}$) as intermediate gray levels.\n- Low-density tissues (fat $-80$ to $-100\\text{ HU}$, lung $-550$ to $-950\\text{ HU}$, air $-1000\\text{ HU}$) attenuate weakly and display dark/black.',
      fullParagraph:
        'In a reconstructed CT image, each 2D pixel represents a 3D tissue voxel whose numerical value encodes the local linear attenuation coefficient $\\mu$ normalized relative to water in Hounsfield Units (HU). Because linear attenuation depends directly on physical density $\\rho$ and effective atomic number $Z$ (as well as photon energy $E$), voxel gray values map tissue composition onto display brightness via gray-scale windowing. Dense, high-$Z$ structures such as compact bone ($+250$ to $>+1000\\text{ HU}$) absorb X-rays strongly and appear bright white; water-like soft organs (kidney $20\\text{–}40\\text{ HU}$, pancreas $30\\text{–}50\\text{ HU}$, blood $50\\text{–}60\\text{ HU}$, liver $50\\text{–}70\\text{ HU}$) appear in intermediate gray tones; and low-density materials such as fat ($-80$ to $-100\\text{ HU}$), aerated lung ($-550$ to $-950\\text{ HU}$), and air ($-1000\\text{ HU}$) attenuate weakly and appear dark to pure black.',
      keyTerms: ['Voxel', 'Local attenuation μ(E, ρ, Z)', 'Hounsfield Units', 'Density ρ & atomic number Z', 'Windowed gray value'],
    },
    {
      id: 'ex-hu-3',
      question:
        'Why is gray-scale windowing necessary in CT display, and what happens to tissues inside and outside a 0–80 HU soft-tissue window?',
      sourceTag: '[L1 s29]',
      oneSentence:
        'Windowing maps a narrow HU sub-range (e.g., $0\\text{–}80\\text{ HU}$) onto the entire black-to-white display scale so closely spaced soft organs become visually distinguishable, while clipping values below $0\\text{ HU}$ to pure black and above $80\\text{ HU}$ to pure white.',
      fiveLines:
        '- Full CT datasets span $>2000\\text{ HU}$ ($-1000\\text{ HU}$ air to $>+1000\\text{ HU}$ compact bone), far exceeding human eye and monitor gray-level discrimination.\n- Displaying the full range linearly squeezes Kidney ($20\\text{–}40$), Pancreas ($30\\text{–}50$), Blood ($50\\text{–}60$), and Liver ($50\\text{–}70\\text{ HU}$) into nearly identical mid-gray shades.\n- Soft-tissue windowing ($0\\text{–}80\\text{ HU}$ on slide 29) stretches this $80\\text{ HU}$ interval across all $0\\text{–}255$ display shades.\n- Trade-off: Everything $\\le 0\\text{ HU}$ (Water/Fat/Lung/Air) clips to pure black, and everything $\\ge 80\\text{ HU}$ (Spongy/Compact Bone) clips to pure white.\n- Windowing alters ONLY the display lookup, never the underlying reconstructed HU values.',
      fullParagraph:
        'A reconstructed CT slice spans over $2000$ Hounsfield Units from air ($-1000\\text{ HU}$) to dense compact bone ($>+1000\\text{ HU}$), whereas standard monitors and the human visual system can distinguish only a limited number of gray levels simultaneously. If the full HU span is mapped linearly onto black-to-white grayscale, vital abdominal organs—kidney ($20\\text{–}40\\text{ HU}$), pancreas ($30\\text{–}50\\text{ HU}$), blood ($50\\text{–}60\\text{ HU}$), and liver ($50\\text{–}70\\text{ HU}$)—occupy only a few percent of the scale and appear almost indistinguishable. Gray-scale windowing resolves this by mapping a narrow diagnostic band, such as $0\\text{–}80\\text{ HU}$ on slide 29, across the entire display grayscale. Organs inside the window gain dramatic visual contrast, while tissues below the lower edge (fat, lung, air) clip to solid black and tissues above the upper edge (bone) clip to solid white without modifying the underlying HU data.',
      keyTerms: ['Gray-scale bottleneck', '0–80 HU soft-tissue window', 'Contrast stretching', 'Black/white clipping', 'Non-destructive display mapping'],
    },
    {
      id: 'ex-hu-4',
      question:
        'Order Air, Lung, Fat, Water, Kidney, Liver, Spongy Bone, and Compact Bone from lowest to highest Hounsfield Unit with their approximate slide 29 ranges.',
      sourceTag: '[L1 s28–s29]',
      oneSentence:
        'From lowest to highest HU: Air ($-1000$) < Lung ($-950$ to $-550$) < Fat ($-100$ to $-80$) < Water ($0$) < Kidney ($20\\text{–}40$) < Liver ($50\\text{–}70$) < Spongy Bone ($50\\text{–}200$) < Compact Bone ($250$ to $>1000\\text{ HU}$).',
      fiveLines:
        '- Negative HU (less attenuating than water): Air ($-990$ to $-1000$), Lung ($-550$ to $-950$), Fat ($-80$ to $-100$).\n- Reference zero: Water ($-4$ to $+4\\text{ HU}$, exact $0\\text{ HU}$).\n- Soft organs ($0\\text{–}80\\text{ HU}$ window): Kidney ($20\\text{–}40$), Pancreas ($30\\text{–}50$), Blood ($50\\text{–}60$), Liver ($50\\text{–}70$).\n- Calcified bone: Spongy bone ($+50$ to $+200\\text{ HU}$) and Compact bone ($+250$ to $>+1000\\text{ HU}$).',
      fullParagraph:
        'Along the Hounsfield Scale of Lecture 1 slide 29, tissues below water carry negative CT numbers: Air ($-990$ to $-1000\\text{ HU}$), Lung ($-550$ to $-950\\text{ HU}$), and Fat ($-80$ to $-100\\text{ HU}$). Water defines the reference zero ($-4$ to $+4\\text{ HU}$). Above water lie the soft organs resolved inside the $0\\text{–}80\\text{ HU}$ window—Kidney ($20\\text{–}40\\text{ HU}$), Pancreas ($30\\text{–}50\\text{ HU}$), Blood ($50\\text{–}60\\text{ HU}$), and Liver ($50\\text{–}70\\text{ HU}$)—followed by Spongy Bone ($+50$ to $+200\\text{ HU}$) and dense Compact Bone ($+250$ to $>+1000\\text{ HU}$).',
      keyTerms: ['Air −1000', 'Lung −950..−550', 'Fat −100..−80', 'Water 0', 'Kidney/Pancreas/Blood/Liver 20..70', 'Spongy/Compact Bone'],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-hu-1',
      misconception: 'Assuming Fat (*Fett*) has a small positive HU value like soft organs.',
      correction:
        'Fat is LESS dense and attenuates LESS than water ($0.185 < 0.203\\text{ cm}^{-1}$ at 60 keV), so Fat is always **negative** ($-80$ to $-100\\text{ HU}$ on s29).',
      sourceTag: '[L1 s26, s28–s29]',
    },
    {
      id: 'cm-hu-2',
      misconception: 'Thinking that changing the CT window setting re-runs reconstruction or changes the patient’s radiation dose.',
      correction:
        'Windowing is purely a **post-reconstruction display lookup** on the already-computed HU image; radiologists switch freely between Soft Tissue, Lung, and Bone windows from the exact same scan.',
      sourceTag: '[L1 s29]',
    },
    {
      id: 'cm-hu-3',
      misconception: 'Thinking Air is $0\\text{ HU}$ because its attenuation coefficient $\\mu_{\\text{Air}} \\approx 0$.',
      correction:
        '**Water** is $0\\text{ HU}$ (numerator $\\mu_{\\text{Water}} - \\mu_{\\text{Water}} = 0$); plugging $\\mu = 0$ for **Air** gives $\\frac{0 - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000 = -1000\\text{ HU}$.',
      sourceTag: '[L1 s27, s29]',
    },
    {
      id: 'cm-hu-4',
      misconception: 'Forgetting that narrowing Window Width $W$ makes contrast HIGHER (not lower) inside the window.',
      correction:
        'A narrower Window Width $W$ gives a **steeper** gray-scale slope ($255/W$ gray levels per HU), dramatically increasing contrast inside the window at the expense of clipping tissues outside it.',
      sourceTag: '[L1 s29]',
    },
  ],
  quiz: [
    {
      id: 'q-hu-1',
      topicId: 'hounsfield-windowing',
      type: 'mcq',
      prompt:
        'Using $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000$, what HU value corresponds to ideal Air ($\\mu = 0$)?',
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
        'Fat attenuates X-rays LESS than water ($\\mu_{\\text{Fat}} = 0.185 < \\mu_{\\text{Water}} = 0.203\\text{ cm}^{-1}$), placing it in the negative range around $-80$ to $-100\\text{ HU}$.',
      explanation:
        'False. Both the 60 keV table [L1 s26] and the Hounsfield scale [L1 s28–s29] place Fat (*Fett*) in the negative range around $-80$ to $-100\\text{ HU}$.',
      sourceTag: '[L1 s26, s28–s29]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-hu-3',
      topicId: 'hounsfield-windowing',
      type: 'match-pairs',
      prompt: 'Match each tissue (EN / DE) to its Hounsfield range on Lecture 1 slide 29.',
      pairs: [
        { left: 'Air (Luft)', right: '−990 to −1000 HU' },
        { left: 'Lung (Lunge)', right: '−550 to −950 HU' },
        { left: 'Fat (Fett)', right: '−80 to −100 HU' },
        { left: 'Liver (Leber)', right: '+50 to +70 HU' },
      ],
      explanation:
        'Slide [L1 s29] lists Air (−990 to −1000), Lung (−550 to −950), Fat (−80 to −100), Water (+4 to −4), Kidney (20–40), Pancreas (30–50), Blood (50–60), and Liver (50–70 HU).',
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
        'All four organs fall inside a narrow ~50 HU band that would collapse into nearly identical mid-gray shades if the entire −1000 to +1000 HU span were displayed linearly',
        'Narrow windowing physically alters the X-ray tube voltage during the scan',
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
    {
      id: 'q-hu-6',
      topicId: 'hounsfield-windowing',
      type: 'mcq',
      prompt:
        'At 60 keV, Bone has $\\mu = 0.4000\\text{ cm}^{-1}$ and Water has $\\mu = 0.2030\\text{ cm}^{-1}$ [L1 s26]. Using the Hounsfield formula, approximately what HU value does this Bone have?',
      options: ['+970 HU', '+197 HU', '-970 HU', '+1970 HU'],
      correctIndex: 0,
      explanation:
        '$\\frac{0.4000 - 0.2030}{0.2030} \\cdot 1000 = \\frac{0.1970}{0.2030} \\cdot 1000 \\approx +970\\text{ HU}$, squarely inside the compact bone range on [L1 s29].',
      sourceTag: '[L1 s26–s27, s29]',
      bloomLevel: 'Apply',
    },
    {
      id: 'q-hu-7',
      topicId: 'hounsfield-windowing',
      type: 'order-steps',
      prompt: 'Order these structures from LOWEST (most negative) to HIGHEST Hounsfield Unit [L1 s29].',
      correctOrder: [
        'Air / Luft (−1000 HU)',
        'Lung / Lunge (−950 to −550 HU)',
        'Fat / Fett (−100 to −80 HU)',
        'Water / Wasser (0 HU)',
        'Kidney / Niere (20 to 40 HU)',
        'Compact Bone / kompakter Knochen (250 to >1000 HU)',
      ],
      explanation:
        'This follows the exact bottom-to-top anatomical ordering of the Hounsfield Scale on Lecture 1 slide 29.',
      sourceTag: '[L1 s29]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-hu-8',
      topicId: 'hounsfield-windowing',
      type: 'true-false',
      prompt:
        'True or False: When displaying an axial CT image with the slide 29 soft-tissue window (0–80 HU), both Fat (−90 HU) and Air (−1000 HU) appear pure black.',
      correctAnswer: true,
      justificationKey:
        'Both Fat (−90 HU) and Air (−1000 HU) fall below the lower window edge of 0 HU and are therefore clipped to display black.',
      explanation:
        'True. In a 0–80 HU window, any voxel with HU ≤ 0 is mapped to pure black (0), and any voxel with HU ≥ 80 (such as bone) is mapped to pure white (255).',
      sourceTag: '[L1 s29]',
      bloomLevel: 'Analyze',
    },
    {
      id: 'q-hu-9',
      topicId: 'hounsfield-windowing',
      type: 'mcq',
      prompt:
        'In a CT image, what physical tissue properties primarily cause Compact Bone to display a much higher voxel gray value (HU) than Fat or Lung?',
      options: [
        'Higher physical density ρ and higher effective atomic number Z, producing a much larger linear attenuation coefficient μ',
        'Lower photon absorption and higher interaction-free passage',
        'Higher water content (>95% water) compared to soft organs',
        'Shorter gantry rotation time during reconstruction',
      ],
      correctIndex: 0,
      explanation:
        'Voxel HU values reflect local attenuation μ(x, E, ρ, Z): dense, calcium-rich compact bone has higher ρ and Z than fat or air-filled lung, yielding high positive HU values.',
      sourceTag: '[L1 s21, s27–s29 · T3 p3]',
      bloomLevel: 'Understand',
    },
  ],
  explainBack: [
    {
      id: 'eb-hu-1',
      prompt:
        'Explain why CT converts raw linear attenuation μ into Hounsfield Units, derive the anchor values for Water and Air from the formula, and explain how a voxel gray value relates to tissue density and composition (Tutorial 3 Exercise 2c).',
      sourceTag: '[L1 s21, s27–s29 · T3 p3]',
      modelAnswer:
        'Raw linear attenuation μ [cm⁻¹] changes with photon energy and packs soft tissues into tiny decimal variations around water. Because the human body is ~60% water, CT normalizes attenuation via μ_rel = ((μ − μ_Water)/μ_Water)·1000 [HU]. Setting μ = μ_Water immediately anchors Water at 0 HU, while setting μ = 0 anchors Air at −1000 HU. Each CT pixel (3D voxel) gray value displays this windowed HU number, which reflects local tissue density ρ and effective atomic number Z: dense, high-Z compact bone (+250 to >+1000 HU) strongly attenuates X-rays and appears bright, soft organs sit just above water (+20 to +70 HU), and low-density fat (−80 to −100 HU), lung (−550 to −950 HU), and air (−1000 HU) appear dark.',
      rubricPoints: [
        'Writes exact Hounsfield formula μ_rel = ((μ − μ_Water)/μ_Water)·1000',
        'Explains ~60% water body composition and energy-stabilizing normalization',
        'Derives Water = 0 HU and Air = −1000 HU',
        'Links voxel gray values directly to tissue density ρ and atomic composition Z',
      ],
    },
    {
      id: 'eb-hu-2',
      prompt:
        'Suppose a radiologist wants to inspect both a subtle liver lesion (+55 HU vs. +65 HU) and a rib fracture (+900 HU) from the same CT scan. Explain why two different windows are required and what happens to tissues outside each window.',
      sourceTag: '[L1 s28–s29]',
      modelAnswer:
        'The CT scan spans over 2000 HU from air (−1000 HU) to compact bone (>+1000 HU), which cannot all be resolved at once on a grayscale monitor. To separate a 10 HU liver difference (+55 vs. +65 HU), the radiologist selects a narrow soft-tissue window (such as 0–80 HU from slide 29), stretching 80 HU across all 256 gray shades; however, everything above +80 HU—including the +900 HU rib—clips to solid white, hiding bone detail, while fat, lung, and air clip to solid black. To inspect the rib fracture, the radiologist switches to a wide bone window centered higher (e.g., C = 400, W = 1600 HU) using the exact same reconstructed HU data—no second scan or extra radiation is needed.',
      rubricPoints: [
        'Explains why a full −1000 to +1000 HU display hides a 10 HU soft-tissue difference',
        'Explains narrow soft-tissue windowing (0–80 HU) and black/white clipping outside the window',
        'Explains switching to a wider/higher bone window to resolve bone detail',
        'Clarifies that windowing is purely a display operation on the same scan data (no extra dose)',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L1 s27]',
      issue:
        'Minor spelling typos on slide: "Human consists of about 60% from whater" and "$\\mu_{\\text{Watter}}$" in the Hounsfield equation.',
    },
    {
      sourceTag: '[L1 s28 vs. s29]',
      issue:
        'Slight range variations between the anatomical bar chart on s28 (e.g., fat drawn toward −200 HU, liver ~20–65 HU) and the zoomed numerical window diagram on s29 (fat −80 to −100 HU, liver 50–70 HU). Use the explicit numeric labels on s29 as primary exam reference.',
    },
  ],
};
