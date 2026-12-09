import type { TopicData } from '../../types/study';

export const topicAlgebraicReconstructionArt: TopicData = {
  meta: {
    id: 'algebraic-reconstruction-art',
    order: 6,
    title: 'Algebraic Reconstruction Technique (ART)',
    shortTitle: 'Algebraic Reconstruction (ART)',
    goal: 'Derive voxel discretization, the 512 GB direct-inversion barrier, 2×2 and 3×3 iterative ART sweeps, Kaczmarz’s squared-norm update rule, sparsity, conical beam overlap weights, and the MATLAB ART pipeline.',
    skimMinutes: 6,
    deepMinutes: 40,
    importance: 3,
    accent: 'rose',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['attenuation-lambert-beer', 'math-foundations-inverse'],
    sourceLectures: ['L2A s1–s28', 'N2 p1–p5', 'T3 p3', 'MATLAB Bonus'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'A slice of thickness $s$ is split into cubical **voxels** (displayed as 2D **pixels**), turning each ray’s extinction into $\\varepsilon_k = \\sum_i d_{ki}\\mu_i$ and stacking all rays into $\\boldsymbol{\\varepsilon} = A\\boldsymbol{\\mu}$.',
        sourceTag: '[L2A s4–s10]',
      },
      {
        text: 'For a $512\\times 512$ slice ($262{,}144 \\approx 1/4\\text{ mill.}$ unknowns), a dense matrix $A$ needs $512^4 \\times 8\\text{ B} = 2^{39}\\text{ B} = \\mathbf{512\\text{ GB}}$. Noisy overdetermined data and numerical underflow also block direct $\\boldsymbol{\\mu} = A^{-1}\\boldsymbol{\\varepsilon}$.',
        sourceTag: '[L2A s11–s15 · N2 p2]',
      },
      {
        text: 'The $2\\times 2$ ART grid (`[[5,7],[6,2]]`) finishes in 1 sweep; the $3\\times 3$ grid (`[[2,9,4],[4,9,2],[1,5,0]]`) is close after 1 sweep (`[[2.21,8.87,3.91],[4,9.08,1.92],[1,4.88,0.13]]`) and typically needs **10–50 iterations**.',
        sourceTag: '[L2A s13–s21]',
      },
      {
        text: 'Complete ART / Kaczmarz update for arbitrary weights $d_{ki}$: $\\boldsymbol{\\mu}_k^{i+1} = \\boldsymbol{\\mu}_k^i + \\frac{P_k - \\sum_{j=1}^N d_{kj}\\mu_{kj}^i}{\\mathbf{d}_k^2}\\mathbf{d}_k$ with $\\mathbf{d}_k^2 = \\sum_{j=1}^N d_{kj}^2$ (dividing by $\\sum d_{kj}$ fails when $d_{ki}\\neq 1$).',
        sourceTag: '[L2A s23–s25 · N2 p4–p5]',
      },
      {
        text: 'Two ART strengths: works for **any beam geometry** and **compensates measurement/computation errors**. Trade-offs: needs regularization and runs **~100× slower than FBP**.',
        sourceTag: '[L2A s22 · N2 p3]',
      },
      {
        text: 'Real matrix $A$ is **sparse** (mostly zeros), needs frequent **recalibration** for mechanical drift, and models **finite-width conical beams** via ray–voxel overlap area. In MATLAB, `P = D * VO` needs $R \\ge N^2$ rays and $0 < \\lambda < 2$.',
        sourceTag: '[L2A s26–s28 · CT1_matlab_ART · ART_Bonus_Task_Notes]',
      },
    ],
    mustRemember: [
      {
        text: '$512^2 = 262{,}144$ voxels $\\implies 512^4 \\times 8\\text{ B} = 512\\text{ GB}$ proves why dense direct inversion $\\boldsymbol{\\mu} = A^{-1}\\boldsymbol{\\varepsilon}$ is impossible.',
        sourceTag: '[L2A s11]',
      },
      {
        text: 'ART divides the ray residual $\\delta_k$ by the **squared norm** $\\mathbf{d}_k^2 = \\sum d_{kj}^2$ (NOT $\\sum d_{kj}$) so that $\\sum_i d_{ki}\\delta_{ki} = \\delta_k$ holds identically.',
        sourceTag: '[L2A s23–s24]',
      },
      {
        text: 'ART (Kaczmarz) works for **any beam geometry** and **compensates errors**, but needs 10–50 iterations + regularization (~100× slower than FBP).',
        sourceTag: '[L2A s21–s22 · N2 p3]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-voxel-pixel',
      topicId: 'algebraic-reconstruction-art',
      name: 'Slice Discretization: Voxels vs. Pixels',
      germanTerm: 'Volumenelement (Voxel) & Bildelement (Pixel)',
      definition:
        'A slice of thickness $s$ is decomposed into cubical 3D volume elements (voxels) whose reconstructed attenuation coefficients $\\mu_i$ are displayed as 2D picture elements (pixels).',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L2A s4]'],
    },
    {
      id: 'c-direct-inversion-barrier',
      topicId: 'algebraic-reconstruction-art',
      name: 'The 512 GB Direct-Inversion Barrier',
      germanTerm: 'Direkte Matrixinvertierung',
      definition:
        'A $512\\times 512$ slice has $262{,}144$ unknowns, so a dense system matrix $A$ requires $512^4\\times 8\\text{ B} = 512\\text{ GB}$; together with noise and numerical underflow, this forbids $\\boldsymbol{\\mu} = A^{-1}\\boldsymbol{\\varepsilon}$.',
      prerequisiteIds: ['c-linear-system-lsq'],
      sourceTags: ['[L2A s11 · N2 p2]'],
    },
    {
      id: 'c-art-overdetermined',
      topicId: 'algebraic-reconstruction-art',
      name: 'Overdetermined Noisy Systems & |Aμ − ε| = min',
      germanTerm: 'Überbestimmtes Gleichungssystem',
      definition:
        'CT acquires more noisy rays than voxels (overdetermined), so no exact solution exists and ART iteratively minimizes the residual $|A\\boldsymbol{\\mu} - \\boldsymbol{\\varepsilon}|$.',
      prerequisiteIds: ['c-direct-inversion-barrier'],
      sourceTags: ['[L2A s12–s15]'],
    },
    {
      id: 'c-kaczmarz-update',
      topicId: 'algebraic-reconstruction-art',
      name: 'Kaczmarz / ART Squared-Norm Update Rule',
      germanTerm: 'Kaczmarz-Verfahren / ART-Korrekturformel',
      definition:
        'Updates voxels along ray $k$ via $\\boldsymbol{\\mu}_k^{i+1} = \\boldsymbol{\\mu}_k^i + \\frac{P_k - \\sum_j d_{kj}\\mu_{kj}^i}{\\mathbf{d}_k^2}\\mathbf{d}_k$ where $\\mathbf{d}_k^2 = \\sum_j d_{kj}^2$, guaranteeing exact ray satisfaction for $d_{ki}\\neq 1$.',
      prerequisiteIds: ['c-art-overdetermined'],
      sourceTags: ['[L2A s22–s25 · N2 p4–p5]'],
    },
    {
      id: 'c-art-tradeoffs',
      topicId: 'algebraic-reconstruction-art',
      name: 'ART Advantages, Regularization & Compute Trade-off',
      germanTerm: 'Konvergenz & Regularisierung',
      definition:
        'ART needs 10–50 iterations and regularization (~100× slower than FBP), but works for any beam geometry and can compensate for measurement or computation errors.',
      prerequisiteIds: ['c-kaczmarz-update'],
      sourceTags: ['[L2A s21–s22 · N2 p3]'],
    },
    {
      id: 'c-sparse-conical-rays',
      topicId: 'algebraic-reconstruction-art',
      name: 'Sparse Matrix A, Recalibration & Conical Beam Overlap',
      germanTerm: 'Dünnbesetzte Matrix & Kegelstrahl-Überlappung',
      definition:
        'Matrix $A$ is mostly zeros (sparse), stores mechanical geometry factors requiring frequent recalibration, and weights real finite-thickness conical beams by ray–voxel overlap area.',
      prerequisiteIds: ['c-kaczmarz-update'],
      sourceTags: ['[L2A s25–s27]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Solving a Giant X-Ray Sudoku One Ray at a Time',
        highlights: [
          {
            label: 'Clinical Slice Voxels',
            value: '262,144',
            note: '$512 \\times 512$ unknowns [L2A s11]',
            tone: 'accent',
          },
          {
            label: 'Dense Matrix A Size',
            value: '512 GB',
            note: '$512^4 \\times 8\\text{ B} = 2^{39}\\text{ B}$ [L2A s11]',
            tone: 'rose',
          },
          {
            label: 'ART Sweep Budget',
            value: '10–50 iterations',
            note: 'Full sweep across all rays [L2A s21]',
            tone: 'amber',
          },
          {
            label: 'Speed vs. FBP',
            value: '~100× slower',
            note: 'Trade-off for arbitrary geometry [L2A s22 · N2 p3]',
            tone: 'sky',
          },
        ],
        paragraphs: [
          'Computing $A^{-1}$ directly fails because storing $512^4$ 8-byte entries takes **512 GB**, and noisy overdetermined rays have no exact intersection point anyway [L2A s11, s15].',
          'As Prof. Rose’s slide notes, engineers had to wait for powerful computers before building the first CT scanner [L2A s11].',
        ],
        analogy: {
          title: 'Noisy X-ray Sudoku fixed one ray at a time',
          body: 'Picture a CT slice as a Sudoku grid where you know the sum along every row, column, and diagonal—except there are **262,144 voxels** and every ray sum carries X-ray noise. Instead of inverting all equations at once, **ART (Kaczmarz’s method)** starts from a guess, checks **one ray** at a time for mismatch $\\delta_k$, and nudges only the voxels hit by that ray in proportion to each voxel’s crossing length [L2A s4, s14, s16, s21–s24].',
        },
        keyTerms: [
          { term: 'Algebraic Reconstruction Technique (ART)', germanTerm: 'Algebraische Rekonstruktionstechnik', note: 'Iterative ray-by-ray solver for Aμ = ε [L2A s3, s22]' },
          { term: 'Voxel vs. Pixel', germanTerm: 'Volumenelement / Bildelement', note: '3D cubical slice unit displayed as 2D gray pixel [L2A s4]' },
        ],
        examFocus:
          'When a ray crosses one voxel by $1.15\\,d$ and barely clips another by $0.11\\,d$ [L2A s25], dividing the residual by $\\sum d_{kj}^2$ (NOT $\\sum d_{kj}$) guarantees the updated ray sum matches $P_k$ identically [L2A s23–s24].',
        sourceTag: '[L2A s4–s25 · N2 p3]',
      },
    ],
    technical: [
      {
        heading: 'Voxel Discretization & The 512 GB Memory Proof',
        paragraphs: [
          'Decomposing a slice of thickness $s$ into cubical voxels turns Lambert-Beer extinction into $\\varepsilon_k = \\sum_{i=1}^N d_{ki}\\mu_i$ [L2A s4–s8]. A $3\\times 3$ grid needs 9 linearly independent equations (3 horizontal, 3 vertical, 3 diagonal with $\\sqrt{2}\\,d$) [L2A s9–s10].',
          'Standard radiography only shows the total sum $\\varepsilon$ (so single $\\mu_i$ values cannot be separated, though high-attenuation bone stands out) [L2A s5]. Scaling algebraic inversion to a $512\\times 512$ slice breaks direct solving:',
        ],
        steps: [
          '**Count unknowns (`L2A s11`)**: A $512 \\times 512$ slice has $N = 512^2 = 262{,}144 \\approx 1/4\\text{ million}$ unknown voxel values $\\mu_i$.',
          '**Count dense matrix entries (`L2A s11`)**: A square system matrix $A$ has $512^2$ rows and $512^2$ columns $\\implies 512^4 = (2^9)^4 = 2^{36}$ elements.',
          '**Convert to bytes (`L2A s11`)**: At 8 bytes per floating-point entry, $2^{36} \\times 2^3\\,\\text{B} = 2^{39}\\,\\text{B} = 2^{10+10+10+9}\\,\\text{B} = \\mathbf{512\\,\\text{GB}}$.',
          '**Two extra blockers (`L2A s15 · N2 p2`)**: Direct $\\boldsymbol{\\mu} = A^{-1}\\boldsymbol{\\varepsilon}$ also suffers **numerical underflow**, and noisy overdetermined data ($m > n$) have no exact solution—so CT minimizes $|A\\boldsymbol{\\mu} - \\boldsymbol{\\varepsilon}|$ iteratively.',
        ],
        formulas: [
          {
            label: '512 × 512 Dense Matrix Memory Proof [L2A s11]',
            latex:
              'N = 512^2 = 262{,}144 \\implies \\text{Memory}(A) = 512^4 \\times 8\\,\\text{B} = (2^9)^4\\cdot 2^3 = 2^{39}\\,\\text{B} = 512\\,\\text{GB}',
            caption: 'Dense A⁻¹ is impossible; also note the green callout on s8: "Do we really know I₀?" (air calibration!).',
          },
        ],
        keyTerms: [
          { term: 'Overdetermined system', germanTerm: 'Überbestimmtes Gleichungssystem', note: 'More noisy rays than unknowns → solve |Aμ − ε| = min [L2A s15]' },
          { term: 'Numerical underflow', germanTerm: 'Numerischer Unterlauf', note: 'Values become too small for direct inversion A⁻¹ [N2 p2]' },
        ],
        sourceTag: '[L2A s4–s15 · N2 p1–p2]',
      },
      {
        heading: 'Exact Derivation of Kaczmarz / ART Update for d_ki ≠ 1',
        paragraphs: [
          'For an arbitrary ray $k$, the forward projection is $p_k = \\varepsilon_k = \\sum_{i=1}^N d_{ki}\\mu_{ki} = \\mathbf{d}_k\\boldsymbol{\\mu}_k$, and the residual against the real measurement $P_k$ is $\\delta_k = P_k - p_k$ [L2A s23, s25].',
          'Updating each voxel along ray $k$ by $\\delta_{ki}$ must increase the ray sum by exactly $\\delta_k$—which forces squared-norm normalization:',
        ],
        steps: [
          '**Consistency requirement (`L2A s23`, eq. 2–3)**: Enforcing $\\varepsilon_k + \\delta_k = \\sum_i d_{ki}(\\mu_{ki} + \\delta_{ki})$ yields the exact constraint $\\delta_k = \\sum_i d_{ki}\\delta_{ki}$.',
          '**Unit-weight special case (`L2A s23`)**: If every hit voxel has $d_{ki} = 1$, simply split equally: $\\delta_{ki} = \\delta_k / N$.',
          '**Why naive $\\sum d_{kj}$ FAILS (`L2A s23–s24`)**: Trying $\\delta_{ki} = \\frac{\\delta_k}{\\sum_j d_{kj}}d_{ki}$ gives $\\sum_i d_{ki}\\delta_{ki} = \\delta_k \\frac{\\sum_i d_{ki}^2}{\\sum_j d_{kj}} \\neq \\delta_k$ whenever $d_{ki} \\neq 1$.',
          '**Why squared norm $\\mathbf{d}_k^2$ SUCCEEDS (`L2A s24`, eq. 5)**: Dividing by $\\mathbf{d}_k^2 = \\sum_j d_{kj}^2$ gives $\\sum_i d_{ki}\\delta_{ki} = \\frac{\\delta_k}{\\mathbf{d}_k^2}\\sum_i d_{ki}^2 = \\delta_k$ identically!',
        ],
        formulas: [
          {
            label: 'Naive Guess Fails vs. Kaczmarz Squared-Norm Cancellation [L2A s23–s24]',
            latex:
              '\\sum_i d_{ki}\\!\\left(\\frac{\\delta_k}{\\sum_j d_{kj}}d_{ki}\\right) = \\delta_k\\frac{\\sum_i d_{ki}^2}{\\sum_j d_{kj}} \\neq \\delta_k, \\qquad \\sum_i d_{ki}\\!\\left(\\frac{\\delta_k}{\\mathbf{d}_k^2}d_{ki}\\right) = \\delta_k\\frac{\\mathbf{d}_k^2}{\\mathbf{d}_k^2} = \\delta_k',
            caption: 'Mirko’s concrete 5-voxel check [N2 p4]: for weights [2, 3, 5, 1, 2], voxel 1 divides by 2²+3²+5²+1²+2² = 43, NOT 2+3+5+1+2 = 13.',
          },
          {
            label: 'Complete ART / Kaczmarz Vector Update [L2A s24–s25]',
            latex:
              '\\boldsymbol{\\mu}_k^{i+1} = \\boldsymbol{\\mu}_k^{i} + \\frac{P_k - p_k^i}{\\mathbf{d}_k^2}\\,\\mathbf{d}_k = \\boldsymbol{\\mu}_k^{i} + \\frac{P_k - \\sum_{j=1}^{N} d_{kj}\\mu_{kj}^{i}}{\\mathbf{d}_k^2}\\,\\mathbf{d}_k, \\qquad \\mathbf{d}_k^2 = \\sum_{j=1}^{N} d_{kj}^2',
            caption: 'Applied ray by ray across all angles for 10–50 iterations; a slice historically took ~1 hour (~100× slower than FBP) [L2A s21 · N2 p3].',
          },
        ],
        memoryHook:
          'Squared-norm sanity check: in $\\delta_{ki} = (\\delta_k / \\mathbf{d}_k^2)\\,d_{ki}$, the denominator MUST be $\\mathbf{d}_k^2 = \\sum d_{kj}^2$. Multiplying by $d_{ki}$ and summing over $i$ cancels $\\sum d_{ki}^2 / \\sum d_{kj}^2 = 1$, forcing the updated ray sum to hit $P_k$ identically [L2A s23–s24].',
        keyTerms: [
          { term: 'Kaczmarz method', germanTerm: 'Kaczmarz-Verfahren', note: 'Iterative row-action solver underlying ART [L2A s22]' },
          { term: 'Squared ray norm d_k²', germanTerm: 'Quadrierte Strahlnorm', note: 'Σ d_kj² denominator ensuring exact ray satisfaction [L2A s24]' },
          { term: 'Forward projection p_k', germanTerm: 'Vorwärtsprojektion', note: 'Current model ray sum Σ d_kj μ_kj^i [L2A s25]' },
          { term: 'Regularization', germanTerm: 'Regularisierung', note: 'Required for fast, reliable ART convergence [L2A s22 · N2 p3]' },
        ],
        sourceTag: '[L2A s21–s25 · N2 p3–p5]',
      },
      {
        heading: 'Oblique Rays, Sparsity, Calibration & Conical Beams',
        paragraphs: [
          'On a $5\\times 5$ grid (25 voxels total), a single $30^\\circ$ parallel ray intersects only **7 voxels** with unequal path lengths—leaving the other 18 entries in that row of $A$ equal to zero [L2A s25–s26].',
        ],
        miniTable: {
          caption: '30° oblique parallel ray weights across a 5 × 5 voxel grid [L2A s25]',
          headers: ['Intersected Voxel', 'Path Weight $d_{ki}$', 'Geometric Role'],
          rows: [
            ['$\\mu_{31}$', '$1.15\\,d$', 'Full oblique entry across voxel'],
            ['$\\mu_{32}$', '$0.42\\,d$', 'Partial corner clip'],
            ['$\\mu_{22}$', '$0.73\\,d$', 'Moderate oblique chord'],
            ['$\\mu_{23}$', '$1.15\\,d$', 'Full oblique transit'],
            ['$\\mu_{24}$', '$0.11\\,d$', 'Tiny grazing corner clip'],
            ['$\\mu_{14}$', '$1.04\\,d$', 'Near-full diagonal transit'],
            ['$\\mu_{15}$', '$0.96\\,d$', 'Exit transit across top-right voxel'],
          ],
        },
        bullets: [
          '**Sparsity (`L2A s26 · N2 p2`)**: Because one ray crosses only a small strip of voxels, matrix $A$ is mostly zeros (**sparse**) and stored compactly by saving only non-zero entries and positions.',
          '**Frequent Recalibration (`L2A s26`)**: In theory $A$’s geometry factors are estimated once, but mechanical scanner instabilities cause continuous maladjustment—requiring frequent recalibration.',
          '**Finite-Thickness Conical Beams (`L2A s27 · N2 p5`)**: Real rays are not zero-width needle lines; width is set by **detector pixel size** and the beam is **conical** (*Kegelstrahl*), so **ray–voxel overlap area** estimates $d_{ki}$.',
        ],
        clinicalPearl:
          'Unlike analytical FBP (which requires regular parallel or rebinned fan geometry), ART natively models **arbitrary beam geometries**—including diverging conical beams weighted by ray–voxel overlap area—and compensates measurement/computation errors, at the cost of frequent mechanical recalibration and ~100× slower compute time [L2A s22, s26–s27 · N2 p3].',
        keyTerms: [
          { term: 'Sparse matrix', germanTerm: 'Dünnbesetzte Matrix', note: 'Mostly zeros; stores only non-zero entries & indices [L2A s26 · N2 p2]' },
          { term: 'Conical beam', germanTerm: 'Kegelstrahl', note: 'Real finite-thickness beam weighted by voxel overlap area [L2A s27]' },
          { term: 'Ray row labels', germanTerm: 'Strahl (Waag / Senk / Diag)', note: 'German matrix labels on L2A s26 (horiz / vert / diag)' },
          { term: 'Recalibration', germanTerm: 'Rekalibrierung', note: 'Re-estimates geometry factors after mechanical drift [L2A s26]' },
        ],
        sourceTag: '[L2A s25–s27 · N2 p2, p5]',
      },
      {
        heading: 'MATLAB ART Pipeline & Bonus Task Experimental Findings',
        highlights: [
          {
            label: '10 × 10 Phantom',
            value: '4.88% error',
            note: '270 rays (18 × 15), λ = 0.5, 25 loops',
            tone: 'sky',
          },
          {
            label: '50 × 50 Phantom',
            value: '2.63% error',
            note: '5,625 rays (75 × 75), λ = 0.5, 25 loops',
            tone: 'emerald',
          },
          {
            label: 'Step Size λ',
            value: '0 < λ < 2',
            note: 'λ = 1.0 fastest; λ ≥ 2 diverges',
            tone: 'amber',
          },
          {
            label: 'Ray Order',
            value: 'Shuffled wins',
            note: 'Loop 1 residual ~97 vs. ~320 sequential',
            tone: 'rose',
          },
        ],
        paragraphs: [
          'The MATLAB ART assignment simulates a complete CT scan from a known phantom $O$, then hides $O$ and $V_O$ so the solver reconstructs $V_{\\text{ART}}$ using only $P$ and $D$ [L2A s28 · CT1_matlab_ART p1–p2].',
        ],
        steps: [
          '**Load & flatten phantom (`O` → `VO`)**: Load $N\\times N$ attenuation phantom `O` (`phantom.m`, inspect via `imshow`) and vectorize sequentially into $V_O \\in \\mathbb{R}^{N^2}$ [CT1_matlab_ART p1].',
          '**Build sparse projection matrix `D`**: Compute $D \\in \\mathbb{R}^{R\\times N^2}$ storing ray–voxel intersection lengths $d_{ij}$ across $0^\\circ\\text{–}180^\\circ$ (since $180^\\circ\\text{–}360^\\circ$ repeats the same parallel rays backwards) and beam width $\\sqrt{2}N$ to hit corners at $45^\\circ$ [CT1_matlab_ART p1 · ART_Bonus_Task_Notes p2].',
          '**Simulate measurement (`P = D * VO`)**: Compute synthetic sinogram vector $P = D V_O$, then **hide `O` and `VO`** (no cheating during ART!) [L2A s28 · CT1_matlab_ART p1].',
          '**Initialize & iterate (`VART`)**: Set `VART = zeros(N^2, 1)` and sweep through rays $i = 1\\dots R$ updating $V_{\\text{ART}}$ with relaxation step size $\\lambda$ using only `P` and `D` [CT1_matlab_ART p2 · ART_Bonus_Task_Notes p1].',
        ],
        formulas: [
          {
            label: 'MATLAB Forward Model & Relaxed ART Update [CT1_matlab_ART p1 · ART_Bonus_Task_Notes p1]',
            latex:
              'P = D V_O, \\qquad V_{\\text{ART}} \\leftarrow V_{\\text{ART}} + \\lambda\\,\\frac{P_i - (d_i \\cdot V_{\\text{ART}})}{\\sum_j d_{ij}^2}\\,d_i',
            caption: 'Relaxation factor λ ∈ (0, 2) controls convergence speed vs. noise sensitivity (λ = 0.5 used in baseline runs).',
          },
        ],
        miniTable: {
          caption: 'Bonus Task Q1–Q3 verification, ray-count, and convergence benchmarks [ART_Bonus_Task_Notes p1–p2]',
          headers: ['Bonus Question', 'Key Quantitative Result & Takeaway'],
          rows: [
            ['**Q1: Verification**', '(1) Compare visually & % error vs. $O$ (`4.88%` on $10\\times 10$, `2.63%` on $50\\times 50$); (2) Check data residual $\\|D\\cdot V_{\\text{ART}} - P\\|_2$ without $O$ (`0.11` & `2.09`); (3) **All-ones test** (all pixels $=1 \\implies$ output equals chord length, max `13.05` $< 10\\sqrt{2} = 14.14$).'],
            ['**Q2: Ray Count ($50\\times 50$, $N^2 = 2{,}500$)**', 'Need $R \\ge N^2$: `750` rays $\\to 35.4\\%$ error (streaks); `2,520` rays $\\to 12.4\\%$; `5,625` rays ($75\\times 75$) $\\to 2.9\\%$ clean image. Use $0^\\circ\\text{–}180^\\circ$ and width $\\sqrt{2}N$.'],
            ['**Q3: Convergence & $\\lambda$**', 'Error drops sharply in loops 1–5 (`~30% → 8–12%`), then refines edges in loops 10–25. $\\lambda = 1.0$ (`~2%`) beats $\\lambda = 0.5$ (`~3%`) and $\\lambda = 0.2$ (`~5%`); $\\lambda \\ge 2$ diverges.'],
            ['**Q3: Ray Ordering**', 'Shuffled ray order cuts loop-1 residual dramatically (`~97` vs. `~320` sequential, which repeats adjacent parallel rays back-to-back); both catch up by loops 12–15.'],
          ],
        },
        keyTerms: [
          { term: 'Projection matrix D', germanTerm: 'Projektionsmatrix', note: 'Sparse R × N² matrix of crossing lengths d_ij [CT1_matlab_ART p1]' },
          { term: 'Relaxation parameter λ', germanTerm: 'Relaxationsparameter', note: 'Step size 0 < λ < 2; λ ≥ 2 diverges [ART_Bonus_Task_Notes p2]' },
          { term: 'Data residual', germanTerm: 'Residuum', note: '||D · V_ART − P||₂ checks fit without ground truth O [ART_Bonus_Task_Notes p1]' },
        ],
        sourceTag: '[L2A s28 · CT1_matlab_ART p1–p3 · ART_Bonus_Task_Notes p1–p2]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Exact Lecture 2×2 ART Hand Walkthrough (Exact Convergence in 1 Sweep)',
        paragraphs: [
          'With vertical sums $[11, 9]$, horizontal sums $[12, 8]$, and diagonal sums $\\searrow = 7$, $\\swarrow = 13$ (simplified $d = 1\\text{ mm}$), three sequential projection steps recover the exact $2\\times 2$ ground truth in a single sweep [L2A s12–s16]:',
        ],
        matrixWalkthrough: {
          title: '2 × 2 ART Voxel Grid Progression [L2A s13–s16]',
          grids: [
            {
              label: '1. Init from verticals [11, 9]',
              values: [
                ['5.5', '4.5'],
                ['5.5', '4.5'],
              ],
              caption: 'Split col sums evenly across 2 rows; horiz sums are [10, 10]',
            },
            {
              label: '2. Horizontal update [12, 8]',
              values: [
                ['6.5', '5.5'],
                ['4.5', '3.5'],
              ],
              caption: 'Diff [+2, −2] → add +1 to top row, −1 to bottom row',
            },
            {
              label: '3. Diagonal update (↘ 7, ↙ 13)',
              values: [
                ['5', '7'],
                ['6', '2'],
              ],
              caption: '↘ diff −3 (−1.5 each) & ↙ diff +3 (+1.5 each) → exact truth!',
            },
          ],
        },
        sourceTag: '[L2A s12–s16]',
      },
      {
        heading: 'Exact Lecture 3×3 ART Grid & Why 10–50 Iterations Are Needed',
        paragraphs: [
          'For the $3\\times 3$ lecture grid (horizontal sums $[15, 15, 6]$, vertical sums $[7, 23, 6]$, all $d = 1$), one full pass across all four directions approaches the truth—but leaves residual errors requiring **10–50 sweeps** [L2A s17–s21]:',
        ],
        matrixWalkthrough: {
          title: '3 × 3 Ground Truth vs. After 1 Full ART Sweep [L2A s17–s21]',
          grids: [
            {
              label: 'True Object (3 × 3)',
              values: [
                ['2', '9', '4'],
                ['4', '9', '2'],
                ['1', '5', '0'],
              ],
              caption: 'Row sums [15, 15, 6]; col sums [7, 23, 6]',
            },
            {
              label: 'After Iteration 1 (4 directions)',
              values: [
                ['2.21', '8.87', '3.91'],
                ['4', '9.08', '1.92'],
                ['1', '4.88', '0.13'],
              ],
              caption: 'Close, but needs 10–50 iterations to eliminate residual error [s21]',
            },
          ],
        },
        steps: [
          '**Sweep sequence (`L2A s18–s21`)**: Init from horiz `[15,15,6]` $\\to$ update diag $\\searrow$ `[1,9,11,11,4]` $\\to$ update vert `[7,23,6]` $\\to$ update diag $\\swarrow$ `[2,13,14,7,0]` $\\to$ repeat horiz `[15,15,6]`.',
          '**ART vs. FBP trade-off (`L2A s22 · N2 p3`)**: ART works for any beam geometry and compensates measurement/computation errors, but runs **~100× slower than FBP** and requires regularization against noise.',
        ],
        checkWithLecturer:
          'Student notes N2 p2 misread L2A s11 ("≈ 1/4 mill." = 262,144 voxels) as "1.4 million". Always use 512² = 262,144 so 512⁴ × 8 B = 512 GB stays exact [L2A s11 · N2 p2].',
        sourceTag: '[L2A s17–s22 · N2 p2–p3]',
      },
      {
        heading: 'Tutorial 3 Binary 2×2 ART Exercise & Missing-Diagonal Rank Drop',
        paragraphs: [
          'Tutorial 3 p3 tests a binary $2\\times 2$ model ($a_{ij} \\in \\{0, 1\\}$) with vertical sums `[0.7, 1.0]`, horizontal sums `[0.3, 1.4]`, and one main diagonal `0.9` [T3 p3].',
          'Without the `0.9` diagonal, the remaining four equations satisfy $\\text{Row}_1 + \\text{Row}_2 = \\text{Col}_1 + \\text{Col}_2 = 1.7$, dropping rank from 4 to 3 and leaving an unresolvable checkerboard nullspace [T3 p3].',
        ],
        matrixWalkthrough: {
          title: 'Tutorial 3 Binary 2×2 System: Exact Solution vs. Missing Diagonal [T3 p3]',
          grids: [
            {
              label: 'Exact Solution (5 rays, rank 4)',
              values: [
                ['0.1', '0.2'],
                ['0.6', '0.8'],
              ],
              caption: 'Rows [0.3, 1.4], cols [0.7, 1.0], diag ↘ 0.1 + 0.8 = 0.9',
            },
            {
              label: 'Missing 0.9 Diag (rank 3)',
              values: [
                ['t', '0.3 − t'],
                ['0.7 − t', '0.7 + t'],
              ],
              caption: 'Infinitely many solutions for any t (checkerboard nullspace ±c)!',
            },
          ],
        },
        sourceTag: '[T3 p3]',
      },
    ],
  },
  compareTables: [
    {
      title: 'Direct Inversion vs. ART (Algebraic) vs. FBP (Analytical)',
      columns: ['Direct Inversion μ = A⁻¹ε', 'ART (Kaczmarz)', 'Filtered Backprojection (FBP)'],
      rows: [
        {
          criterion: 'Memory (512 × 512)',
          values: ['Impossible: 512 GB dense + underflow', 'Feasible via sparse matrix A', 'Very low memory'],
          sourceTag: '[L2A s11, s26 · N2 p2]',
        },
        {
          criterion: 'Compute speed',
          values: ['Infeasible', 'Slow: 10–50 cycles (~100× slower than FBP)', 'Fast: single pass filter + backproject'],
          sourceTag: '[L2A s21–s22 · N2 p3]',
        },
        {
          criterion: 'Beam geometry',
          values: ['Arbitrary in theory', 'Any beam geometry (including conical overlap)', 'Needs regular parallel/rebinned geometry'],
          sourceTag: '[L2A s22, s27]',
        },
        {
          criterion: 'Error & noise handling',
          values: ['Fails on noisy inconsistent data', 'Compensates model/measurement errors + regularization', 'Windowed ramp filters (Shepp-Logan)'],
          sourceTag: '[L2A s15, s22]',
        },
      ],
    },
    {
      title: 'Why ART Divides by Squared Norm Σ d_kj² Instead of Σ d_kj',
      columns: ['Resulting Ray Change Σ d_ki δ_ki', 'Valid When d_ki ≠ 1?'],
      rows: [
        {
          criterion: 'Naive: δ_ki = (δ_k / Σ d_kj) · d_ki',
          values: ['δ_k · (Σ d_ki² / Σ d_kj) ≠ δ_k', 'No — mis-scales oblique and conical rays'],
          sourceTag: '[L2A s23–s24]',
        },
        {
          criterion: 'Kaczmarz: δ_ki = (δ_k / Σ d_kj²) · d_ki',
          values: ['δ_k · (Σ d_ki² / Σ d_kj²) = δ_k', 'Yes — satisfies ray k identically'],
          sourceTag: '[L2A s24]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'eq-art-512gb',
      question:
        'Show quantitatively why direct matrix inversion μ = A⁻¹ε is impractical for a 512×512 CT slice, and state two additional practical reasons why CT uses iterative algebraic methods instead.',
      sourceTag: '[L2A s11–s15, s26 · N2 p2]',
      keyTerms: ['512² = 262,144', '512⁴ × 8 bytes', '512 GB', 'sparse', 'overdetermined / noise', 'underflow'],
      oneSentence:
        'A 512×512 slice has 512² = 262,144 voxels, so a dense system matrix has 512⁴ × 8 B = 512 GB (plus noisy overdetermined data and numerical underflow block exact inversion), whereas ART exploits A’s sparsity iteratively [L2A s11–s15, s26 · N2 p2].',
      fiveLines:
        '1. A 512×512 CT slice has 512² = 262,144 (≈ 1/4 million) unknown voxel attenuations.\n2. A square dense system matrix A has 512⁴ = (2⁹)⁴ = 2³⁶ entries.\n3. At 8 bytes per double, storing A or A⁻¹ requires 2³⁶ × 2³ = 2³⁹ B = 512 GB — memory-prohibitive.\n4. Moreover, noisy overdetermined CT measurements have no exact solution and suffer numerical underflow during direct inversion.\n5. ART exploits the sparsity of A (mostly zeros) to minimize |Aμ − ε| iteratively [L2A s11, s15, s26 · N2 p2].',
      fullParagraph:
        'Discretizing a clinical 512×512 CT slice produces N = 512² = 262,144 unknown voxel attenuation values [L2A s11]. Forming a dense matrix A for 262,144 equations requires 512⁴ = 2³⁶ elements; at 8 bytes per floating-point entry, storing A or A⁻¹ consumes 2³⁹ bytes = 512 GB of memory [L2A s11]. Even apart from memory, direct inversion fails because CT measurements are noisy and typically overdetermined, making Aμ = ε inconsistent with no exact solution, while floating-point inversion suffers numerical underflow [L2A s14–s15 · N2 p2]. Because each ray intersects only a tiny fraction of voxels, A is very sparse, allowing iterative algebraic methods like ART to minimize |Aμ − ε| without ever forming A⁻¹ [L2A s15, s26].',
    },
    {
      id: 'eq-art-kaczmarz-proof',
      question:
        'Derive the ART (Kaczmarz) update formula for arbitrary ray–voxel path lengths d_ki ≠ 1, and prove why dividing by Σ d_kj fails.',
      sourceTag: '[L2A s23–s25 · N2 p4–p5]',
      keyTerms: ['δ_k = Σ d_ki δ_ki', 'naive Σ d_kj fails', 'squared norm d_k² = Σ d_kj²', 'μ_k^(i+1) formula'],
      oneSentence:
        'To satisfy δ_k = Σ d_ki δ_ki when path lengths d_ki ≠ 1, the correction must be δ_ki = (δ_k / d_k²) d_ki with d_k² = Σ d_kj², because dividing by Σ d_kj leaves a mismatch factor (Σ d_ki²)/(Σ d_kj) ≠ 1 [L2A s23–s24].',
      fiveLines:
        '1. Let P_k be measured extinction and Σ d_kj μ_kjⁱ be the current forward estimate, leaving residual δ_k = P_k − Σ d_kj μ_kjⁱ.\n2. Exact ray consistency ε_k + δ_k = Σ d_ki(μ_ki + δ_ki) requires Σ d_ki δ_ki = δ_k.\n3. Trying naive δ_ki = (δ_k / Σ d_kj) d_ki gives Σ d_ki δ_ki = δ_k (Σ d_ki² / Σ d_kj) ≠ δ_k whenever d_ki ≠ 1.\n4. Choosing δ_ki = (δ_k / d_k²) d_ki with d_k² = Σ d_kj² gives Σ d_ki δ_ki = (δ_k / d_k²) Σ d_ki² = δ_k identically.\n5. Thus μ_k^(i+1) = μ_k^i + [(P_k − Σ d_kj μ_kj^i) / d_k²] d_k [L2A s23–s25].',
      fullParagraph:
        'In ART, when ray k intersects voxels with unequal geometric weights d_ki (e.g., oblique or finite-width rays), updating the voxel estimates from μ_ki^i to μ_ki^i + δ_ki must increase the predicted ray sum by the exact residual δ_k = P_k − Σ_{j=1}^N d_kj μ_kj^i, meaning Σ_i d_ki δ_ki = δ_k [L2A s23]. If one naively normalizes by the linear sum δ_ki = (δ_k / Σ_j d_kj) d_ki, substituting back yields Σ_i d_ki δ_ki = δ_k (Σ_i d_ki² / Σ_j d_kj), which fails to equal δ_k whenever nonzero weights differ from 1 [L2A s24]. Replacing the denominator with the squared norm d_k² = Σ_{j=1}^N d_kj² gives δ_ki = (δ_k / d_k²) d_ki, so Σ_i d_ki δ_ki = δ_k (d_k² / d_k²) = δ_k identically [L2A s24]. In vector notation, this yields the complete Kaczmarz/ART update μ_k^{i+1} = μ_k^i + [(P_k − Σ_{j=1}^N d_kj μ_kj^i) / d_k²] d_k [L2A s25].',
    },
    {
      id: 'eq-art-pros-cons-geometry',
      question:
        'State the two main advantages and main limitation of ART compared to FBP, and explain how real X-ray beam geometry is modeled in system matrix A.',
      sourceTag: '[L2A s22, s26–s27 · N2 p3]',
      keyTerms: ['any beam geometry', 'compensate errors', '10–50 iterations / slow', 'regularization', 'sparse', 'conical / overlap area', 'recalibration'],
      oneSentence:
        'ART works for any beam geometry and can compensate for measurement or computation errors (modeling finite-width conical rays via voxel-overlap areas in sparse recalibrated matrix A), but needs 10–50 iterations and regularization, making it ~100× slower than FBP [L2A s22, s26–s27 · N2 p3].',
      fiveLines:
        '1. Advantage 1: ART applies to any beam geometry (parallel, fan, cone-beam, irregular views).\n2. Advantage 2: ART can compensate for certain measurement or computational errors in the system model.\n3. Limitation: ART requires 10–50 iterations plus regularization for reliable convergence (~100× slower than FBP).\n4. System matrix A is sparse (mostly zeros), encodes scanner geometry factors, and requires frequent recalibration due to mechanical instabilities.\n5. Because real rays are conical with finite thickness set by detector pixel size, the ray–voxel overlap area estimates weights d_ki [L2A s22, s26–s27 · N2 p3].',
      fullParagraph:
        'Compared with analytical Filtered Backprojection, ART (based on Kaczmarz’s algorithm) offers two decisive strengths: it applies to virtually any X-ray beam geometry without rebinning assumptions, and it can compensate for systematic measurement or computational errors embedded in the forward model [L2A s22]. Its primary drawback is computational cost — reliable convergence typically requires 10–50 iterations and regularization, making ART historically ~100× slower than FBP [L2A s21–s22 · N2 p3]. In practical scanners, system matrix A is sparse (mostly zero entries) and stores scanner-specific geometry factors that require frequent recalibration against mechanical drift [L2A s26]. Moreover, because physical X-ray beams are conical and have finite thickness set by the detector pixel size, the overlap area between each conical ray and voxel gives a much better weight estimate than idealized zero-width line intersections [L2A s27].',
    },
  ],
  commonMistakes: [
    {
      id: 'cm-t6-14m',
      misconception: 'Writing 1.4 million voxels for a 512×512 CT slice (copying the N2 p2 typo).',
      correction:
        '512² = 262,144 ≈ 1/4 million (0.25 million), NOT 1.4 million! That is why 512⁴ × 8 B = 2³⁹ B = 512 GB [L2A s11 · N2 p2].',
      sourceTag: '[L2A s11 · N2 p2]',
    },
    {
      id: 'cm-t6-denom',
      misconception: 'Dividing the ART residual δ_k by Σ d_kj instead of d_k² = Σ d_kj².',
      correction:
        'Dividing by Σ d_kj only works when every nonzero weight is 1. For real oblique/conical weights d_ki ≠ 1, you MUST divide by the sum of squares d_k² = Σ d_kj² [L2A s23–s24].',
      sourceTag: '[L2A s23–s24]',
    },
    {
      id: 'cm-t6-one-iter',
      misconception: 'Assuming ART converges to the exact solution after a single iteration for any grid size.',
      correction:
        'Only the toy 2×2 noise-free grid finishes in 1 sweep; already on the 3×3 grid, 1 sweep leaves residual errors, and real CT typically needs 10–50 iterations plus regularization [L2A s16, s21–s22].',
      sourceTag: '[L2A s16, s21–s22]',
    },
    {
      id: 'cm-t6-needle',
      misconception: 'Treating real CT rays in matrix A as zero-width parallel lines that never need recalibration.',
      correction:
        'Physical rays are conical with finite width determined by detector pixel size (weighted by ray–voxel overlap area), and mechanical instabilities require frequent recalibration of A [L2A s26–s27].',
      sourceTag: '[L2A s26–s27]',
    },
  ],
  quiz: [
    {
      id: 'q-t6-512gb',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      bloomLevel: 'Apply',
      prompt: 'For a $512 \\times 512$ CT slice using 8-byte floating-point values, how much memory does a dense system matrix $A$ ($512^4$ elements) require?',
      options: ['512 MB', '64 GB', '512 GB', '4 TB'],
      correctIndex: 2,
      explanation:
        '$512 = 2^9$, so $512^4 \\times 8\\text{ B} = 2^{36} \\times 2^3\\text{ B} = 2^{39}\\text{ B} = 512\\text{ GB}$ [L2A s11].',
      sourceTag: '[L2A s11]',
    },
    {
      id: 'q-t6-2x2-step',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      bloomLevel: 'Apply',
      prompt: 'In Prof. Rose’s $2\\times 2$ ART walkthrough (`L2A s16`), after initializing from vertical sums `[11, 9]` to `[[5.5, 4.5], [5.5, 4.5]]`, the measured horizontal sums are `[12, 8]`. What is the matrix after the horizontal update step?',
      options: [
        '[[6.5, 5.5], [4.5, 3.5]]',
        '[[7.5, 6.5], [3.5, 2.5]]',
        '[[5.0, 7.0], [6.0, 2.0]]',
        '[[6.0, 6.0], [4.0, 4.0]]',
      ],
      correctIndex: 0,
      explanation:
        'Current row sums are both 10 vs. measured `[12, 8]`, giving differences `[+2, -2]`. Splitting over 2 unit-weight voxels adds `+1` to the top row and `-1` to the bottom row, giving `[[6.5, 5.5], [4.5, 3.5]]` [L2A s16].',
      sourceTag: '[L2A s16]',
    },
    {
      id: 'q-t6-denom-proof',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      bloomLevel: 'Understand',
      prompt: 'Why must the ART correction for ray $k$ divide the residual $\\delta_k$ by $\\mathbf{d}_k^2 = \\sum_j d_{kj}^2$ instead of $\\sum_j d_{kj}$?',
      options: [
        'Because $\\sum_j d_{kj}$ can be negative for oblique angles',
        'Because substituting $\\delta_{ki} = (\\delta_k / \\mathbf{d}_k^2)d_{ki}$ into $\\sum_i d_{ki}\\delta_{ki}$ cancels $\\sum d_{ki}^2$ and equals $\\delta_k$ exactly',
        'Because $\\mathbf{d}_k^2$ converts Hounsfield Units into linear attenuation',
        'Because squaring eliminates measurement noise completely',
      ],
      correctIndex: 1,
      explanation:
        'We require $\\sum_i d_{ki}\\delta_{ki} = \\delta_k$. Setting $\\delta_{ki} = (\\delta_k / \\sum_j d_{kj}^2)d_{ki}$ yields $\\sum_i d_{ki}\\delta_{ki} = \\delta_k (\\sum_i d_{ki}^2 / \\sum_j d_{kj}^2) = \\delta_k$ identically [L2A s23–s24].',
      sourceTag: '[L2A s23–s24]',
    },
    {
      id: 'q-t6-kaczmarz-name',
      topicId: 'algebraic-reconstruction-art',
      type: 'fill-term',
      bloomLevel: 'Remember',
      prompt: 'What is the surname of the mathematician whose iterative row-action algorithm forms the basis of ART (`L2A s22`)?',
      acceptedAnswers: ['kaczmarz', 'kaczmarz method', 'kaczmarz algorithm'],
      hint: 'Starts with K; named on Slide 22.',
      explanation:
        'Slide `L2A s22` explicitly states that ART is "based on Kaczmarz" — an iterative row-action projection method.',
      sourceTag: '[L2A s22]',
    },
    {
      id: 'q-t6-sparse-tf',
      topicId: 'algebraic-reconstruction-art',
      type: 'true-false',
      bloomLevel: 'Understand',
      prompt: 'In real CT scanners, the ART system matrix $A$ is dense (almost all entries nonzero) and never needs recalibration once manufactured.',
      correctAnswer: false,
      justificationKey: 'matrix A is sparse (mostly zeros) and needs frequent recalibration due to mechanical instabilities',
      explanation:
        'False on both counts! Matrix $A$ is **sparse** (mostly zeros), and its geometry factors must be **recalibrated frequently** because of mechanical instabilities [L2A s26].',
      sourceTag: '[L2A s26]',
    },
    {
      id: 'q-t6-conical',
      topicId: 'algebraic-reconstruction-art',
      type: 'mcq',
      bloomLevel: 'Understand',
      prompt: 'Because real X-ray beams are conical and have finite thickness set by the detector pixel size, how does Slide 27 recommend estimating each voxel weight $d_{ki}$?',
      options: [
        'Use $d_{ki} = 1$ for every voxel in the slice',
        'Compute the overlap area between the conical ray and the voxel',
        'Discard all oblique rays and keep only horizontal and vertical rays',
        'Replace the cone with a Fourier ramp filter $|\\omega|$',
      ],
      correctIndex: 1,
      explanation:
        'Slide `L2A s27` explains that real rays are conical with finite thickness set by detector pixel size, and the **area of overlap** between ray and voxel provides a good weight estimate.',
      sourceTag: '[L2A s27]',
    },
    {
      id: 'q-t6-match',
      topicId: 'algebraic-reconstruction-art',
      type: 'match-pairs',
      bloomLevel: 'Understand',
      prompt: 'Match each ART property or quantity to its verified Lecture 2 fact.',
      pairs: [
        { left: 'Typical ART iteration count', right: '10–50 full cycles (much slower than FBP)' },
        { left: 'Key ART geometric advantage', right: 'Applicable to any beam geometry' },
        { left: 'Voxel vs. Pixel', right: '3D cubical volume element vs. 2D display element' },
        { left: 'MATLAB system matrix D size', right: 'R × N² (R rays by N² reshaped voxels)' },
      ],
      explanation:
        'All four facts come directly from Lecture 2 Part A: voxel/pixel (s4), 10–50 iterations (s21), any beam geometry (s22), and MATLAB matrix D of size R × N² (s28).',
      sourceTag: '[L2A s4, s21–s22, s28]',
    },
    {
      id: 'q-t6-order',
      topicId: 'algebraic-reconstruction-art',
      type: 'order-steps',
      bloomLevel: 'Apply',
      prompt: 'Order the steps executed inside a single ray-k update of the ART / Kaczmarz algorithm.',
      correctOrder: [
        'Compute forward estimate Σ d_kj μ_kjⁱ along ray k using current voxel values',
        'Compute residual δ_k = P_k − Σ d_kj μ_kjⁱ against the measured extinction',
        'Scale residual by each voxel weight divided by squared norm: δ_ki = (δ_k / d_k²) d_ki',
        'Update voxels μ_ki^(i+1) = μ_ki^i + δ_ki and advance to ray k + 1',
      ],
      explanation:
        'This four-step loop executes the exact Kaczmarz update μ_k^(i+1) = μ_k^i + [(P_k − Σ d_kj μ_kj^i) / d_k²] d_k ray by ray [L2A s23–s25].',
      sourceTag: '[L2A s23–s25]',
    },
  ],
  explainBack: [
    {
      id: 'eb-t6-why-art',
      prompt:
        'Explain why we cannot simply solve μ = A⁻¹ε for a clinical 512×512 CT slice, and explain intuitively how ART/Kaczmarz solves the problem instead.',
      sourceTag: '[L2A s11–s16, s23–s26 · N2 p2]',
      modelAnswer:
        'A 512×512 slice has 512² = 262,144 voxels, so a dense system matrix A requires 512⁴ × 8 B = 512 GB, while noisy overdetermined measurements make Aμ = ε inconsistent and prone to numerical underflow. Because A is actually sparse, ART starts from an initial guess and updates only the voxels crossed by each ray k one ray at a time, repeating 10–50 cycles to minimize |Aμ − ε|.',
      rubricPoints: [
        'Shows 512⁴ × 8 B = 512 GB (with 512² = 262,144 unknowns).',
        'Mentions noisy/overdetermined inconsistency and sparsity of A.',
        'Describes iterative ray-by-ray updating over 10–50 cycles.',
      ],
    },
    {
      id: 'eb-t6-sq-norm',
      prompt:
        'Walk through the proof of why ART divides by Σ d_kj² rather than Σ d_kj when rays cross voxels obliquely.',
      sourceTag: '[L2A s23–s25 · N2 p4–p5]',
      modelAnswer:
        'After adding voxel corrections δ_ki along ray k, the total ray change must equal the residual: Σ d_ki δ_ki = δ_k. Weighting each correction proportionally to d_ki with naive denominator Σ d_kj produces δ_k · (Σ d_ki² / Σ d_kj), which fails whenever d_ki ≠ 1. Dividing by the squared norm d_k² = Σ d_kj² instead makes Σ d_ki δ_ki = δ_k · (Σ d_ki² / Σ d_kj²) = δ_k identically.',
      rubricPoints: [
        'States ray consistency requirement δ_k = Σ d_ki δ_ki.',
        'Shows why naive denominator Σ d_kj fails when d_ki ≠ 1.',
        'Shows exact cancellation with d_k² = Σ d_kj².',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L2A s11 · N2 p2]',
      issue:
        'Mirko’s handwritten notes (N2 p2) misread "≈ 1/4 mill." on L2A s11 as "1.4 millions" unknowns for 512×512. The exact count is 512² = 262,144 (≈ 0.25 million), matching 512⁴ × 8 B = 512 GB.',
    },
    {
      sourceTag: '[L2A s10, s15, s20, s26]',
      issue:
        'Minor slide typos verified visually: s10/s11/s26 print ε_A2 instead of ε_A3 on horiz3/Waag3; s15’s matrix prints last row [0 0 1 1] instead of [0 1 1 0] for μ₂₁+μ₁₂=13; s20 copies bottom-left −0.47 from s19 as −0.57.',
    },
    {
      sourceTag: '[L2A s24–s25]',
      issue:
        'Slide L2A s24 prints Δ_k = (δ_{k1}, δ_{k1}, …, δ_{kN}) (duplicate index k1) and s25 prints superscript μ_k^{i+i} instead of μ_k^{i+1}.',
    },
  ],
};
