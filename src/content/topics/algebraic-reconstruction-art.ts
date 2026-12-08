import type { TopicData } from '../../types/study';

export const topicAlgebraicReconstructionArt: TopicData = {
  meta: {
    id: 'algebraic-reconstruction-art',
    order: 6,
    title: 'Algebraic Reconstruction Technique (ART) & Kaczmarz Method',
    shortTitle: 'Algebraic Reconstruction (ART)',
    goal: 'Formulate CT reconstruction as a sparse linear system $A\\mu = \\varepsilon$, explain why direct matrix inversion fails at $512 \\times 512$, derive the Kaczmarz update for arbitrary ray lengths $d_{ki} \\neq 1$, and evaluate ART’s strengths and computational limits.',
    skimMinutes: 10,
    deepMinutes: 35,
    importance: 3,
    accent: 'indigo',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['math-foundations-inverse', 'attenuation-lambert-beer'],
    sourceLectures: ['L2A', 'N2', 'T3'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: 'CT discretizes the patient into slices of thickness $s$ and cubical **voxels** (*volume elements*, displayed as 2D **pixels**); each ray defines one linear extinction equation $\\varepsilon_k = \\sum_{i=1}^N d_{ki}\\mu_{ki}$, forming $\\mathbf{p} = A\\boldsymbol{\\mu}$ (or $A\\boldsymbol{\\mu} = \\boldsymbol{\\varepsilon}$).',
        sourceTag: '[L2A s4, s8–s10, s25]',
      },
      {
        text: 'Direct inversion $\\boldsymbol{\\mu} = A^{-1}\\boldsymbol{\\varepsilon}$ is impossible in practice: for a $512 \\times 512$ slice ($512^2 \\approx 1/4\\text{ million}$ pixels), a dense matrix $A$ has $512^4$ entries requiring $512^4 \\times 8\\text{ B} = 2^{39}\\text{ B} = \\mathbf{512\\text{ GB}}$ of memory, and real systems are overdetermined and noisy ($|A\\mu - \\varepsilon| = \\min$).',
        sourceTag: '[L2A s11, s15]',
      },
      {
        text: '**ART** solves the system iteratively via **Kaczmarz’s method**: for each ray $k$, compute the forward projection $p_k^i = \\sum_j d_{kj}\\mu_{kj}^i$, compare with measured $P_k$, and distribute the residual $\\delta_k = P_k - p_k^i$ back along that ray (typically **10–50 iterations**).',
        sourceTag: '[L2A s16–s22, s25 · N2 p3–p5]',
      },
      {
        text: 'When voxel crossing lengths $d_{ki} \\neq 1$, normalizing the update by $\\sum_j d_{kj}$ fails because $\\sum_i d_{ki}\\delta_{ki} \\neq \\delta_k$; normalizing by the squared norm $\\sum_j d_{kj}^2 = \\mathbf{d}_k^2$ yields the exact Kaczmarz update: $\\boldsymbol{\\mu}_k^{i+1} = \\boldsymbol{\\mu}_k^i + \\frac{P_k - \\sum_{j=1}^N d_{kj}\\mu_{kj}^i}{\\mathbf{d}_k^2}\\mathbf{d}_k$.',
        sourceTag: '[L2A s23–s25 · N2 p4]',
      },
      {
        text: 'The projection matrix $A$ is **sparse** (mostly zeros, allowing efficient storage) and encodes scanner **geometry factors**; mechanical instabilities require frequent recalibration. Real rays are not zero-thickness needle rays but **conical beams** whose thickness is set by detector pixel size (approximated by ray–voxel overlap area).',
        sourceTag: '[L2A s26–s27 · N2 p4–p5]',
      },
      {
        text: '**ART trade-off**: high computational cost (historically rarely used; FBP is ~100× faster) and requires **regularization** for fast, reliable convergence — but ART works for **any beam geometry** and can compensate for measurement/computation errors, gaining adoption as compute grows.',
        sourceTag: '[L2A s22 · N2 p5]',
      },
    ],
    mustRemember: [
      {
        text: '$512 \\times 512$ memory proof: $512^2$ unknowns $\\implies A$ has $512^4$ elements $\\implies 512^4 \\times 8\\text{ Byte} = 2^{39}\\text{ Byte} = 512\\text{ GB}$, making direct $\\mu = A^{-1}\\varepsilon$ infeasible.',
        sourceTag: '[L2A s11]',
      },
      {
        text: 'Complete ART (Kaczmarz) update divides by $\\mathbf{d}_k^2 = \\sum_j d_{kj}^2$ (NOT $\\sum_j d_{kj}$) so the updated forward projection strictly satisfies $\\sum_i d_{ki}\\delta_{ki} = \\delta_k$.',
        sourceTag: '[L2A s23–s25]',
      },
      {
        text: 'ART advantages over analytical methods: applicable to **any beam geometry** and able to incorporate error/physical models; main disadvantage: very high computational effort (10–50 iterations, needs regularization).',
        sourceTag: '[L2A s21–s22]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-voxel-pixel',
      topicId: 'algebraic-reconstruction-art',
      name: 'Voxel vs. Pixel',
      definition:
        'A **voxel** (volume element) is a discrete 3D cubical sub-volume inside a CT slice of thickness $s$ whose attenuation $\\mu$ is estimated; a **pixel** (picture element) is its 2D grey-value display.',
      prerequisiteIds: ['c-ct-slice-imaging'],
      sourceTags: ['[L2A s4]', '[T3 p2]'],
    },
    {
      id: 'c-projection-matrix-sparse',
      topicId: 'algebraic-reconstruction-art',
      name: 'Sparse Projection Matrix $A$ (Geometry Factors)',
      definition:
        'Matrix in $\\mathbf{p} = A\\boldsymbol{\\mu}$ where each row specifies one ray’s crossing lengths (or overlap areas) across all voxels; mostly zeros (sparse) and must be recalibrated against mechanical gantry drift.',
      prerequisiteIds: ['c-voxel-pixel', 'c-linear-system-least-squares'],
      sourceTags: ['[L2A s10–s11, s25–s27]'],
    },
    {
      id: 'c-art-kaczmarz',
      topicId: 'algebraic-reconstruction-art',
      name: 'Algebraic Reconstruction Technique (ART / Kaczmarz)',
      definition:
        'Iterative ray-by-ray linear solver that compares real measured projection $P_k$ with current forward projection $p_k^i$ and back-projects the normalized discrepancy along ray $k$ over 10–50 iterations.',
      prerequisiteIds: ['c-projection-matrix-sparse'],
      sourceTags: ['[L2A s16–s25]', '[N2 p2–p5]', '[T3 p2–p3]'],
    },
    {
      id: 'c-art-d2-normalization',
      topicId: 'algebraic-reconstruction-art',
      name: 'Squared Path-Length Normalization ($\\sum_j d_{kj}^2$)',
      definition:
        'Normalization denominator in $\\delta_{ki} = \\frac{\\delta_k}{\\sum_j d_{kj}^2} d_{ki}$ required when $d_{ki} \\neq 1$ so the weighted correction $\\sum_i d_{ki}\\delta_{ki}$ equals the true projection error $\\delta_k$.',
      prerequisiteIds: ['c-art-kaczmarz'],
      sourceTags: ['[L2A s23–s25]', '[N2 p4]'],
    },
    {
      id: 'c-finite-ray-thickness',
      topicId: 'algebraic-reconstruction-art',
      name: 'Finite Ray Thickness & Conical Beam Area Weights',
      definition:
        'Realistic X-ray beams are conical with finite thickness determined by detector pixel width (not zero-thickness needle rays), so matrix weights $d_{ki}$ are better estimated via the area of ray–voxel overlap.',
      prerequisiteIds: ['c-projection-matrix-sparse'],
      sourceTags: ['[L2A s27]', '[N2 p4–p5]'],
    },
  ],
  quiz: [
    {
      id: 'q-art-1',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      prompt:
        'In Lecture 2, how much memory is required to store a dense projection matrix $A$ (8 bytes per entry) for a $512 \\times 512$ CT image?',
      options: ['512 GB ($512^4 \\times 8$ bytes $= 2^{39}$ bytes)', '512 MB', '2 GB', '64 KB'],
      correctIndex: 0,
      explanation:
        'With $512^2$ pixels, a square matrix $A$ has $512^2 \\times 512^2 = 512^4$ elements; multiplying by 8 bytes gives $(2^9)^4 \\cdot 2^3 = 2^{39}\\text{ B} = 512\\text{ GB}$.',
      sourceTag: '[L2A s11]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-art-2',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      prompt:
        'When extending ART to arbitrary voxel crossing lengths $d_{ki} \\neq 1$, why must we normalize the discrepancy $\\delta_k$ by $\\sum_j d_{kj}^2$ instead of $\\sum_j d_{kj}$?',
      options: [
        'Because the forward-projection change is $\\sum_i d_{ki}\\delta_{ki}$, and normalizing by $\\sum_j d_{kj}$ yields $\\frac{\\delta_k}{\\sum_j d_{kj}}\\sum_i d_{ki}^2 \\neq \\delta_k$',
        'Because $\\sum_j d_{kj}$ is always zero for diagonal rays',
        'Because squaring $d_{kj}$ converts attenuation units directly into Hounsfield Units',
        'Because $\\sum_j d_{kj}^2$ eliminates the need for more than one iteration',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L2A s24] proves that inserting $\\delta_{ki} = \\frac{\\delta_k}{\\sum d_{kj}}d_{ki}$ into $\\delta_k = \\sum_i d_{ki}\\delta_{ki}$ leaves a mismatch factor $\\sum d_{ki}^2 / \\sum d_{kj}$; dividing by $\\sum_j d_{kj}^2$ makes the sum equal $\\delta_k$ exactly.',
      sourceTag: '[L2A s23–s24 · N2 p4]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-art-3',
      topicId: 'algebraic-reconstruction-art',
      type: 'true-false',
      prompt:
        'True or False: One key advantage of ART over analytical FBP is that ART can be applied to virtually any beam geometry and can help compensate for certain measurement or modeling errors.',
      correctAnswer: true,
      justificationKey:
        'Slide [L2A s22] explicitly lists two ART advantages: applicable for any beam geometry, and able to compensate for some errors due to incorrect measurements or computations.',
      explanation:
        'True. While ART has much higher computational cost and needs regularization for reliable convergence, its flexible system matrix $A$ supports arbitrary geometries and physics models.',
      sourceTag: '[L2A s22]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-art-4',
      topicId: 'algebraic-reconstruction-art',
      type: 'fill-term',
      prompt:
        'Whose iterative linear-equation solving method provides the mathematical foundation of ART?',
      acceptedAnswers: ['kaczmarz', 'kaczmarz method', 'stefan kaczmarz'],
      hint: 'Named on Lecture 2 slide 22 ("Iterative reconstruction - Comments")',
      explanation:
        'ART is mathematically based on the iterative row-action method for linear systems due to Kaczmarz.',
      sourceTag: '[L2A s22 · N2 p3]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-art-5',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      prompt:
        'In real CT scanners, why do the "geometry factors" stored in matrix $A$ need frequent re-estimation (calibration) even though the scanner geometry is fixed in principle?',
      options: [
        'Mechanical instabilities cause continuous slight maladjustment of the CT scanner',
        'Every patient changes the sparse structure of matrix $A$ randomly',
        'Kaczmarz’s algorithm erases matrix $A$ after each iteration',
        'Detector pixel sizes double during each gantry rotation',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L2A s26] notes that although geometry factors in $A$ ideally need estimation only once, mechanical instabilities cause continuous maladjustment requiring frequent calibration.',
      sourceTag: '[L2A s26]',
      bloomLevel: 'Analyze',
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L2A s10, s11, s26]',
      issue:
        'In the $3 \\times 3$ linear system table, row `horiz3` / `Waag3` prints $\\varepsilon_{A2}$ instead of $\\varepsilon_{A3}$.',
    },
    {
      sourceTag: '[L2A s15]',
      issue:
        'In the $6 \\times 4$ matrix for the $2 \\times 2$ example, row 6 (for $\\mu_{21} + \\mu_{12} = 13$) prints `(0 0 1 1)` instead of `(0 1 1 0)`, and diagonal lengths $\\sqrt{2}$ are approximated as $\\approx 1$.',
    },
    {
      sourceTag: '[L2A s23–s25]',
      issue:
        'Minor notation typos on slides: s23 prints $\\varepsilon_{A1}$ twice and $\\varepsilon_{A3}$ for row 4; s24 repeats $\\delta_{k1}$ in $\\Delta_k = (\\delta_{k1}, \\delta_{k1}, \\dots, \\delta_{kN})$; s25 prints superscript $\\mu_k^{i+i}$ instead of $\\mu_k^{i+1}$.',
    },
    {
      sourceTag: '[N2 p1]',
      issue:
        'Handwritten student note writes "$512^2 \\approx 1.4$ million" — this misreads Prof. Rose’s slide [L2A s11], which correctly writes "$512^2 = \\sim 1/4$ mill." ($262{,}144$ pixels).',
    },
  ],
};
