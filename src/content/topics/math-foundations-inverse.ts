import type { TopicData } from '../../types/study';

export const topicMathFoundationsInverse: TopicData = {
  meta: {
    id: 'math-foundations-inverse',
    order: 5,
    title: 'Mathematical Foundations & Inverse Problems',
    shortTitle: 'Math & Inverse Problems',
    goal: 'Connect linear operators, L² adjoints, Fourier & Convolution theorems, Hadamard ill-posedness, Riemann/Midpoint integration, and iterative least-squares for Au = f directly to CT reconstruction.',
    skimMinutes: 6,
    deepMinutes: 35,
    importance: 3,
    accent: 'amber',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['attenuation-lambert-beer'],
    sourceLectures: ['T1 p1–p3', 'T2 p1–p5', 'L2B s5'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'A linear operator $\\mathcal{A}[f] = g$ maps an attenuation function $f$ to measured data $g$. Its $L^2$ adjoint $\\mathcal{A}^*$ satisfies $\\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle$ (backprojection is the adjoint of Radon, not its inverse).',
        sourceTag: '[T1 p1]',
      },
      {
        text: 'Fourier scaling $g(x) = f(ax) \\implies \\tilde{g}(\\nu) = \\frac{1}{|a|}\\tilde{f}(\\nu/a)$ links narrow spatial detail to wide frequency spectra. Exact pairs: $e^{-a|x|} \\leftrightarrow \\frac{2a}{a^2+(2\\pi\\nu)^2}$ and $\\delta(x) \\leftrightarrow 1$.',
        sourceTag: '[T1 p2]',
      },
      {
        text: 'The Convolution Theorem $\\mathcal{F}[f * g] = \\mathcal{F}[f] \\cdot \\mathcal{F}[g]$ turns spatial projection filtering into simple frequency-domain multiplication.',
        sourceTag: '[T1 p2]',
      },
      {
        text: 'Hadamard well-posedness demands (1) existence, (2) uniqueness, and (3) stability. Even a bounded forward operator $\\|\\mathcal{A}[f]\\| \\le C\\|f\\|$ can have an unbounded inverse that amplifies noise.',
        sourceTag: '[T2 p1–p2]',
      },
      {
        text: 'Riemann sums and the Midpoint Rule $Q_n = \\sum_{i=1}^n f(t_i)\\Delta x$ discretize continuous integrals ($Q_4 = 2.625$ vs. exact $8/3 \\approx 2.6667$ for $\\int_0^2 x^2\\,dx$).',
        sourceTag: '[T2 p2–p3]',
      },
      {
        text: 'Discretizing CT gives $Au = f$ (row picture = intersecting lines; column picture = linear combination of columns). Huge noisy CT systems minimize $\\|Au - f\\|_2^2$ iteratively instead of forming $A^{-1}$.',
        sourceTag: '[T2 p3–p5]',
      },
    ],
    mustRemember: [
      {
        text: 'Bounded forward operator $\\mathcal{A}$ does NOT guarantee a bounded/stable inverse $\\mathcal{A}^{-1}$ — CT reconstruction is ill-posed and requires regularization.',
        sourceTag: '[T2 p1–p2]',
      },
      {
        text: 'Convolution Theorem $\\mathcal{F}[f * g] = \\mathcal{F}[f] \\cdot \\mathcal{F}[g]$ + Scaling duality (narrow in space = wide in frequency) drive analytical FBP filtering.',
        sourceTag: '[T1 p2]',
      },
      {
        text: 'When $\\operatorname{rank}(A) < \\operatorname{rank}([A|f])$, no exact solution exists — CT solves $\\min_u \\|Au - f\\|_2^2$ iteratively without forming $A^{-1}$.',
        sourceTag: '[T2 p4–p5]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-linear-operator-adjoint',
      topicId: 'math-foundations-inverse',
      name: 'Linear Operators, L² Inner Product & Adjoint A*',
      germanTerm: 'Linearer & Adjungierter Operator',
      definition:
        'An operator $\\mathcal{A}[f] = g$ maps a function to another function; it is linear when superposition holds, and its adjoint $\\mathcal{A}^*$ satisfies $\\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle$ in $L^2[a,b]$ (in CT, backprojection is the adjoint of the Radon forward operator).',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[T1 p1]'],
    },
    {
      id: 'c-fourier-convolution',
      topicId: 'math-foundations-inverse',
      name: '1D/2D Fourier Transform, Scaling & Convolution Theorem',
      germanTerm: 'Fourier-Transformation & Faltungssatz',
      definition:
        'Decomposes spatial signals into frequency components $\\tilde{f}(\\nu) = \\int f(x)e^{-2\\pi i\\nu x}\\,dx$; spatial compression widens the spectrum, and spatial convolution equals frequency multiplication $\\mathcal{F}[f * g] = \\mathcal{F}[f] \\cdot \\mathcal{F}[g]$.',
      prerequisiteIds: ['c-linear-operator-adjoint'],
      sourceTags: ['[T1 p2]'],
    },
    {
      id: 'c-inverse-hadamard',
      topicId: 'math-foundations-inverse',
      name: 'Forward vs. Inverse Problem & Hadamard Well-Posedness',
      germanTerm: 'Inverses Problem & Korrekt gestelltes Problem',
      definition:
        'An inverse problem $\\mathcal{A}[f]=g$ is well-posed only when a solution exists ($g \\in \\operatorname{Range}(\\mathcal{A})$), is unique ($\\mathcal{N}(\\mathcal{A})=\\{0\\}$), and is stable (bounded $\\mathcal{A}^{-1}$); CT violates these and requires regularization.',
      prerequisiteIds: ['c-linear-operator-adjoint'],
      sourceTags: ['[T2 p1–p2]'],
    },
    {
      id: 'c-boundedness-stability',
      topicId: 'math-foundations-inverse',
      name: 'Bounded Operator vs. Unbounded Inverse',
      germanTerm: 'Beschränkter Operator',
      definition:
        'Boundedness $\\|\\mathcal{A}[f]\\| \\le C\\|f\\|$ guarantees small object changes cause bounded data changes in the forward problem, yet smoothing integral operators still have unbounded, noise-amplifying inverses.',
      prerequisiteIds: ['c-inverse-hadamard'],
      sourceTags: ['[T2 p1–p2]'],
    },
    {
      id: 'c-riemann-midpoint',
      topicId: 'math-foundations-inverse',
      name: 'Riemann Sums & Midpoint Quadrature Rule',
      germanTerm: 'Riemann-Summe & Mittelpunktsregel',
      definition:
        'Approximates continuous definite integrals $\\int_a^b f(x)\\,dx$ via finite sums $Q_n = \\sum_{i=1}^n f(t_i)\\Delta x$ evaluated at subinterval midpoints $t_i = a + (i - \\tfrac{1}{2})\\Delta x$.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[T2 p2–p3]'],
    },
    {
      id: 'c-linear-system-lsq',
      topicId: 'math-foundations-inverse',
      name: 'Linear System Au = f, Row/Column Pictures & Least-Squares',
      germanTerm: 'Lineares Gleichungssystem & Kleinste Quadrate',
      definition:
        'Discretizing CT line integrals gives $Au = f$; because clinical CT matrices are huge and noisy measurements create inconsistent systems, iterative methods minimize $\\|Au - f\\|_2^2$ without forming $A^{-1}$.',
      prerequisiteIds: ['c-riemann-midpoint', 'c-inverse-hadamard'],
      sourceTags: ['[T2 p3–p5]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'Two Mathematical Languages for One CT Problem',
        highlights: [
          {
            label: 'Forward Model',
            value: 'A[f] = g',
            note: 'Object → scanner → smooth data [T2 p1]',
            tone: 'emerald',
          },
          {
            label: 'Inverse Problem',
            value: 'f = A⁻¹[g]',
            note: 'Noisy projections → hidden interior [T2 p1]',
            tone: 'rose',
          },
          {
            label: 'Hadamard Criteria',
            value: '3 Tests',
            note: 'Existence, uniqueness & stability [T2 p2]',
            tone: 'amber',
          },
          {
            label: 'Midpoint Quadrature',
            value: 'O(Δx²)',
            note: 'Q₄ = 2.625 vs. exact 8/3 [T2 p3]',
            tone: 'sky',
          },
        ],
        paragraphs: [
          'Predicting X-ray shadows $g$ from a known internal density $f(x,y)$ is the **forward problem** $\\mathcal{A}[f] = g$—smooth and predictable [T2 p1]. Recovering $f$ from noisy measurements is the **inverse problem**.',
          'Tutorials 1 and 2 build the exact two mathematical toolkits used for every CT reconstruction method that follows:',
        ],
        bullets: [
          '**Language 1 — Operators & Fourier (Tutorial 1)**: Model the scanner as a linear operator $\\mathcal{A}$, represent edges as spatial frequencies, and turn spatial filtering into multiplication via $\\mathcal{F}[f * g] = \\mathcal{F}[f] \\cdot \\mathcal{F}[g]$ [T1 p1–p2].',
          '**Language 2 — Quadrature & Matrices (Tutorial 2)**: Replace integrals with finite Midpoint sums to form $Au = f$, then solve noisy overdetermined systems via iterative least-squares $\\min_u \\|Au - f\\|_2^2$ [T2 p2–p5].',
        ],
        analogy: {
          title: 'Blending a smoothie vs. un-blending it',
          body: 'Forward X-ray integration acts like a blender: it mixes crisp internal densities into smooth projection totals. Reconstructing CT is trying to un-blend a noisy smoothie back into exact ingredients—tiny measurement ripples get magnified wildly unless you add **regularization** [T2 p1–p2].',
        },
        clinicalPearl:
          'These two tutorials directly split into the two pillars of clinical CT reconstruction: **Tutorial 1** (Fourier & Convolution) powers analytical **Filtered Backprojection (FBP)**, while **Tutorial 2** (Quadrature, $Au = f$, iterative least-squares) powers **Algebraic Reconstruction (ART)** [T1 p2 · T2 p3–p5].',
        examFocus:
          'Integration smooths fine wiggles, so inverting it amplifies high-frequency noise—that is the core reason CT is an ill-posed inverse problem requiring regularization [T2 p1–p2].',
        sourceTag: '[T1 p1–p2 · T2 p1–p5]',
      },
    ],
    technical: [
      {
        heading: 'Linear Operators, L² Inner Product & Adjoint A*',
        paragraphs: [
          'A function maps a scalar $x \\in [a,b]$ to a number $f(x)$. An **operator** $\\mathcal{A}[f] = g$ maps an entire function to another function—such as transforms, derivatives, filters, and integrals [T1 p1].',
          'Tomography works in $L^2[a,b]$, the space of **square-integrable functions** ($\\int_a^b |f(x)|^2\\,dx < \\infty$), equipped with an inner product, 2-norm, and adjoint operator $\\mathcal{A}^*$ [T1 p1].',
        ],
        formulas: [
          {
            label: 'Linearity of an operator [T1 p1]',
            latex: '\\mathcal{A}[\\alpha f_1 + \\beta f_2] = \\alpha \\mathcal{A}[f_1] + \\beta \\mathcal{A}[f_2]',
            caption: 'Examples: derivative, definite integral, Fourier transform, and Radon transform.',
          },
          {
            label: 'L² inner product, 2-norm & adjoint [T1 p1]',
            latex:
              '\\langle f, g\\rangle = \\int_a^b f(x)\\overline{g(x)}\\,dx, \\qquad \\|f\\|_2 = \\sqrt{\\langle f, f\\rangle}, \\qquad \\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle',
            caption: 'Keep the complex conjugate on g(x); in general A* ≠ A⁻¹.',
          },
        ],
        miniTable: {
          caption: 'Core operator building blocks from Tutorial 1 [T1 p1]',
          headers: ['Concept', 'Defining Rule', 'Direct CT Role'],
          rows: [
            ['Linearity', '$\\mathcal{A}[\\alpha f_1 + \\beta f_2] = \\alpha\\mathcal{A}[f_1] + \\beta\\mathcal{A}[f_2]$', 'Attenuation sums linearly across ray paths'],
            ['$L^2$ Inner Product', '$\\langle f, g\\rangle = \\int_a^b f(x)\\overline{g(x)}\\,dx$', 'Measures similarity between functions/data'],
            ['$L^2$ 2-Norm', '$\\|f\\|_2 = \\sqrt{\\langle f, f\\rangle}$', 'Quantifies signal energy and residual error'],
            ['Adjoint $\\mathcal{A}^*$', '$\\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle$', 'Backprojection is the adjoint of Radon (not $A^{-1}$!)'],
          ],
        },
        keyTerms: [
          { term: 'Linear operator', germanTerm: 'Linearer Operator', note: 'Preserves scaling and superposition [T1 p1]' },
          { term: 'L² space', germanTerm: 'Quadratintegrable Funktionen', note: 'Square-integrable functions on [a, b] [T1 p1]' },
          { term: 'Adjoint operator A*', germanTerm: 'Adjungierter Operator', note: 'Backprojection is Radon’s adjoint, not its inverse [T1 p1]' },
        ],
        sourceTag: '[T1 p1]',
      },
      {
        heading: 'Fourier Transform, Scaling Duality & Convolution Theorem',
        paragraphs: [
          'Tutorial 1 writes the Fourier transform as $\\mathcal{F}[f](\\nu) = \\tilde{f}(\\nu)$ using ordinary spatial frequency $\\nu$, matching Prof. Rose’s analytical CT reconstruction lectures [T1 p2].',
          'Because the Fourier transform is linear and converts spatial convolution into pointwise multiplication, it turns expensive integral filtering into fast spectral weighting [T1 p2].',
        ],
        formulas: [
          {
            label: '1D Fourier Transform & Inverse [T1 p2]',
            latex:
              '\\tilde{f}(\\nu) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi i\\nu x}\\,dx, \\qquad f(x) = \\int_{-\\infty}^{\\infty} \\tilde{f}(\\nu)e^{2\\pi i\\nu x}\\,d\\nu',
            caption: 'Decomposes spatial signal f(x) into complex frequency weights at ν.',
          },
          {
            label: '2D Fourier Transform & Inverse [T1 p2]',
            latex:
              '\\tilde{f}(\\nu_x, \\nu_y) = \\iint_{\\mathbb{R}^2} f(x,y)e^{-2\\pi i(\\nu_x x + \\nu_y y)}\\,dx\\,dy, \\qquad f(x,y) = \\iint_{\\mathbb{R}^2} \\tilde{f}(\\nu_x, \\nu_y)e^{2\\pi i(\\nu_x x + \\nu_y y)}\\,d\\nu_x\\,d\\nu_y',
            caption: 'Foundation for the 2D Fourier-Slice Theorem in CT.',
          },
          {
            label: 'Convolution & Convolution Theorem [T1 p2]',
            latex:
              '(f * g)(x) = \\int_{-\\infty}^{\\infty} f(t)g(x-t)\\,dt \\implies \\mathcal{F}[f * g] = \\mathcal{F}[f] \\cdot \\mathcal{F}[g]',
            caption: 'Spatial convolution with a filter kernel equals frequency multiplication.',
          },
        ],
        miniTable: {
          caption: 'Essential Fourier properties & exact transform pairs [T1 p2]',
          headers: ['Property / Signal', 'Exact Formula', 'Physical / CT Meaning'],
          rows: [
            ['Linearity', '$\\mathcal{F}[\\alpha f + \\beta g] = \\alpha\\tilde{f} + \\beta\\tilde{g}$', 'Superposition holds in frequency space'],
            ['Hermitian Symmetry', 'Real $f(x) \\implies \\tilde{f}(-\\nu) = \\overline{\\tilde{f}(\\nu)}$', 'Only $\\nu \\ge 0$ is needed for real CT images'],
            ['Scaling Duality', '$g(x)=f(ax) \\implies \\tilde{g}(\\nu) = \\frac{1}{|a|}\\tilde{f}(\\nu/a)$', 'Narrower in space $\\leftrightarrow$ broader in frequency'],
            ['Two-sided Exponential', '$e^{-a|x|}\\;(a>0) \\longleftrightarrow \\frac{2a}{a^2 + (2\\pi\\nu)^2}$', 'Faster decay (large $a$) widens the Lorentzian spectrum'],
            ['Dirac Delta', '$\\delta(x) \\longleftrightarrow 1$', 'Infinitely sharp spike contains all frequencies equally'],
            ['Convolution Theorem', '$\\mathcal{F}[f * g] = \\mathcal{F}[f] \\cdot \\mathcal{F}[g]$', 'Enables FBP ramp filtering in frequency or space'],
          ],
        },
        memoryHook:
          '**Squeeze in space $\\implies$ stretch in frequency.** Compressing a structure by $|a| > 1$ spreads its spectrum $\\tilde{f}(\\nu/a)$ across higher frequencies—so tiny lesions need high bandwidth, while low-pass noise filters blur sharp edges [T1 p2].',
        keyTerms: [
          { term: 'Fourier transform', germanTerm: 'Fourier-Transformation', note: 'Linear operator mapping space x to frequency ν [T1 p2]' },
          { term: 'Hermitian symmetry', germanTerm: 'Hermitesche Symmetrie', note: 'f̃(−ν) = conj(f̃(ν)) when f is real [T1 p2]' },
          { term: 'Scaling duality', germanTerm: 'Skalierungseigenschaft', note: 'Broader in space ↔ narrower in frequency [T1 p2]' },
          { term: 'Convolution theorem', germanTerm: 'Faltungssatz', note: 'F[f * g] = F[f] · F[g] [T1 p2]' },
        ],
        sourceTag: '[T1 p2]',
      },
      {
        heading: 'Bounded Operators & Hadamard Well-Posedness',
        highlights: [
          {
            label: '1. Existence',
            value: 'g ∈ Ran(A)',
            note: 'Broken by measurement noise [T2 p2]',
            tone: 'amber',
          },
          {
            label: '2. Uniqueness',
            value: 'Ker(A) = {0}',
            note: 'Broken by missing angles [T2 p2]',
            tone: 'sky',
          },
          {
            label: '3. Stability',
            value: 'Bounded A⁻¹',
            note: 'Broken by smoothing inverse [T2 p2]',
            tone: 'rose',
          },
        ],
        paragraphs: [
          'In Tutorial 2 Figure 1, the CT scanner maps `Object → Measurements` via $\\mathcal{A}[f] = g$, while reconstruction reverses `Measurements → Object` [T2 p1].',
          'A linear operator $\\mathcal{A}$ is **bounded** if $\\exists C > 0$ with $\\|\\mathcal{A}[f]\\| \\le C\\|f\\|$ [T2 p1]. Forward boundedness guarantees physical continuity, but it **never** guarantees a bounded inverse $\\mathcal{A}^{-1}$.',
        ],
        formulas: [
          {
            label: 'Operator Boundedness (Forward Only) [T2 p1]',
            latex: '\\exists\\, C > 0 : \\quad \\|\\mathcal{A}[f]\\| \\le C\\|f\\| \\quad \\forall f',
            caption: 'Small object changes give bounded projection changes—yet A⁻¹ can still blow up on noise.',
          },
        ],
        miniTable: {
          caption: 'Hadamard well-posedness criteria & why CT fails them [T2 p1–p2]',
          headers: ['Hadamard Condition', 'Operator Criterion', 'CT Failure Mode & Fix'],
          rows: [
            ['1. Existence', '$g \\in \\operatorname{Ran}(\\mathcal{A})$', 'Photon noise pushes $g$ outside exact range → least-squares fit'],
            ['2. Uniqueness', 'Trivial nullspace $\\operatorname{Ker}(\\mathcal{A}) = \\{0\\}$', 'Too few view angles leave phantom nullspace modes → acquire sufficient views'],
            ['3. Stability', 'Inverse $\\mathcal{A}^{-1}$ is bounded/continuous', 'Inverting smoothing line integrals amplifies noise → **regularization**'],
          ],
        },
        keyTerms: [
          { term: 'Well-posed problem', germanTerm: 'Korrekt gestelltes Problem', note: 'Existence + uniqueness + stability (Hadamard) [T2 p2]' },
          { term: 'Ill-posed problem', germanTerm: 'Schlecht gestelltes Problem', note: 'Violates at least one Hadamard criterion [T2 p2]' },
          { term: 'Bounded operator', germanTerm: 'Beschränkter Operator', note: '||A[f]|| ≤ C||f||; does not ensure bounded A⁻¹ [T2 p1]' },
          { term: 'Regularization', germanTerm: 'Regularisierung', note: 'Stabilizes noisy CT inversion against oscillations [T2 p1–p2]' },
        ],
        sourceTag: '[T2 p1–p2]',
      },
      {
        heading: 'From Quadrature Integrals to Au = f & Iterative Least-Squares',
        paragraphs: [
          'Digital CT acquires finite samples, so continuous line integrals are replaced by **Riemann sums** and the **Midpoint Rule** [T2 p2–p3].',
          'Stacking every discretized ray integral produces a linear system $Au = f$ ($A \\in \\mathbb{R}^{m\\times n}$, unknown attenuations $u \\in \\mathbb{R}^n$, preprocessed projections $f \\in \\mathbb{R}^m$) [T2 p3].',
        ],
        formulas: [
          {
            label: 'Riemann Sum & Definite Integral [T2 p2]',
            latex:
              'R_f(P, T) = \\sum_{i=1}^n f(t_i)\\Delta x_i, \\qquad \\int_a^b f(x)\\,dx = \\lim_{\\|P\\|\\to 0} \\sum_{i=1}^n f(t_i)\\Delta x_i, \\quad \\|P\\| = \\max_{1\\le i\\le n} \\Delta x_i',
            caption: 'Partition P with sample points x_{i-1} ≤ t_i ≤ x_i and step widths Δx_i.',
          },
          {
            label: 'Midpoint Rule & Least-Squares Objective [T2 p2–p3, p5]',
            latex:
              'Q_n = \\sum_{i=1}^n f(t_i)\\Delta x, \\;\\; t_i = a + \\Bigl(i - \\tfrac{1}{2}\\Bigr)\\Delta x \\qquad \\Longrightarrow \\qquad \\min_{u \\in \\mathbb{R}^n} \\|Au - f\\|_2^2',
            caption: 'Equal spacing Δx = (b−a)/n discretizes rays into Au = f; noisy CT minimizes ||Au − f||₂².',
          },
        ],
        miniTable: {
          caption: 'Rank & consistency classification of linear systems Au = f [T2 p4]',
          headers: ['Solution Case', 'Rank Criterion', 'CT Meaning'],
          rows: [
            ['Unique solution', '$\\operatorname{rank}(A) = \\operatorname{rank}([A|f]) = n$', 'Ideal noise-free, full-rank square system'],
            ['Infinitely many solutions', '$\\operatorname{rank}(A) = \\operatorname{rank}([A|f]) < n$', 'Underdetermined / too few rays (non-trivial nullspace)'],
            ['No exact solution (Inconsistent)', '$\\operatorname{rank}(A) < \\operatorname{rank}([A|f])$', 'Realistic noisy overdetermined CT → solve least-squares'],
          ],
        },
        steps: [
          '**Why $A^{-1}$ is impractical (`T2 p4–p5`)**: Clinical CT matrices $A$ are huge, often rectangular (non-square), and ill-conditioned—making explicit $A^{-1}$ impossible to store or stabilize.',
          '**Iterative framework (`T2 p5`)**: Start from an initial estimate $u^{(0)}$ and repeatedly refine $u^{(k)} \\to u^{(k+1)}$ to reduce $\\|Au - f\\|_2^2$ using only matrix–vector products.',
          '**Two key advantages (`T2 p5`)**: (1) Exploits sparsity without ever forming $A^{-1}$ (dramatically lower memory/cost); (2) handles rectangular/inconsistent noisy systems and naturally allows regularization (e.g., early stopping).',
        ],
        keyTerms: [
          { term: 'Riemann sum', germanTerm: 'Riemann-Summe', note: 'Finite partition sum approximating ∫ f(x) dx [T2 p2]' },
          { term: 'Midpoint rule', germanTerm: 'Mittelpunktsregel', note: 'Evaluates f at subinterval centers t_i [T2 p2–p3]' },
          { term: 'Least-squares problem', germanTerm: 'Kleinste-Quadrate-Problem', note: 'Minimizes ||Au − f||₂² when Au = f is inconsistent [T2 p5]' },
          { term: 'Iterative method', germanTerm: 'Iteratives Verfahren', note: 'Updates u^(k) without forming dense A⁻¹ [T2 p5]' },
        ],
        sourceTag: '[T2 p2–p5]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Worked Tutorial 1 & 2 Calculations: Fourier Pairs & Midpoint Rule',
        highlights: [
          {
            label: 'Midpoint Q₄',
            value: '2.625',
            note: '∫₀² x² dx with n = 4, Δx = 0.5 [T2 p3]',
            tone: 'accent',
          },
          {
            label: 'Exact Integral',
            value: '8/3 ≈ 2.6667',
            note: 'Error 0.0417 (1.56%) [T2 p3]',
            tone: 'emerald',
          },
          {
            label: 'Dirac Spectrum',
            value: 'δ̃(ν) = 1',
            note: 'Flat across all frequencies [T1 p2]',
            tone: 'sky',
          },
        ],
        paragraphs: [
          'Tutorial 1 and Tutorial 2 include exact benchmark calculations that frequently appear verbatim on CT1 exams [T1 p2 · T2 p2–p3].',
        ],
        formulas: [
          {
            label: 'Exact 1D Fourier Transform Pairs [T1 p2]',
            latex:
              '\\mathcal{F}\\bigl[e^{-a|x|}\\bigr](\\nu) = \\frac{2a}{a^2 + (2\\pi\\nu)^2} \\;\\;(a > 0), \\qquad \\mathcal{F}\\bigl[\\delta(x)\\bigr](\\nu) = \\int_{-\\infty}^{\\infty} \\delta(x)e^{-2\\pi i\\nu x}\\,dx = 1',
            caption: 'Split e^{−a|x|} into (−∞,0] and [0,∞) integrals; use the sifting property at x = 0 for δ(x).',
          },
          {
            label: 'Midpoint Rule Calculation for ∫₀² x² dx (n = 4) [T2 p3]',
            latex:
              'Q_4 = 0.5\\,(0.25^2 + 0.75^2 + 1.25^2 + 1.75^2) = 0.5\\,(0.0625 + 0.5625 + 1.5625 + 3.0625) = 0.5 \\times 5.25 = 2.625',
            caption: 'Exact value is [x³/3]₀² = 8/3 ≈ 2.6667 → absolute error 0.0417 (1.56%).',
          },
        ],
        steps: [
          '**Step 1 — Partition width (`T2 p2–p3`)**: On $[0, 2]$ with $n = 4$, compute $\\Delta x = \\frac{2 - 0}{4} = 0.5$.',
          '**Step 2 — Midpoints (`T2 p2–p3`)**: Evaluate $t_i = 0 + (i - \\tfrac{1}{2})(0.5) \\implies 0.25,\\; 0.75,\\; 1.25,\\; 1.75$.',
          '**Step 3 — Sum & compare (`T2 p3`)**: Multiply $\\sum t_i^2 = 5.25$ by $\\Delta x = 0.5$ to get $Q_4 = 2.625$ vs. exact $8/3 \\approx 2.6667$ (high accuracy even at $n = 4$).',
          '**WolframAlpha Riemann benchmarks (`T2 p2`)**: $y = 2x$ on $[0, 3]$ converges to exact $9$ ($n = 5, 10, 1000$); $y = x^2$ on $[0, 4]$ converges to exact $64/3 \\approx 21.333$.',
        ],
        sourceTag: '[T1 p2 · T2 p2–p3]',
      },
      {
        heading: 'Strang Row vs. Column Picture & Tutorial 2 Linear Systems',
        paragraphs: [
          'Tutorial 2 follows Gilbert Strang’s dual view of $Au = b$ using $2x - y = 1,\\; 2x + y = 7$, solved at $(x, y) = (2, 3)$ [T2 p3–p4].',
        ],
        matrixWalkthrough: {
          title: 'Visualizing Au = b: Strang 2×2 & Tutorial 2 Exercise 3.2 [T2 p3–p5]',
          grids: [
            {
              label: 'Strang System: A | b',
              values: [
                ['2', '−1', '1'],
                ['2', '1', '7'],
              ],
              caption: 'Rows intersect at (2, 3); col check: 2[2,2]ᵀ + 3[−1,1]ᵀ = [1,7]ᵀ',
            },
            {
              label: 'Ex 3.2(i): A | b (det = −2)',
              values: [
                ['1', '3', '6'],
                ['2', '4', '8'],
              ],
              caption: 'Elimination & A⁻¹b both give u = (0, 2)ᵀ',
            },
            {
              label: 'Ex 3.2(ii): A | b (det = −10)',
              values: [
                ['2', '−3', '0', '3'],
                ['4', '−5', '1', '7'],
                ['2', '−1', '−3', '5'],
              ],
              caption: 'Elimination & A⁻¹b both give u = (3, 1, 0)ᵀ',
            },
          ],
        },
        miniTable: {
          caption: 'Row Picture vs. Column Picture for 2x − y = 1, 2x + y = 7 [T2 p3–p4]',
          headers: ['Perspective', 'Geometric Interpretation', 'Result on Strang Example'],
          rows: [
            ['Row Picture (`Fig. 2`)', 'Each equation defines a line (or hyperplane); solution is their intersection', 'Lines $2x - y = 1$ and $2x + y = 7$ meet at $(2, 3)$'],
            ['Column Picture (`Fig. 3`)', 'Unknowns $x, y$ weight columns of $A$ to build right-hand side $b$', '$2\\begin{bmatrix}2\\\\2\\end{bmatrix} + 3\\begin{bmatrix}-1\\\\1\\end{bmatrix} = \\begin{bmatrix}4\\\\4\\end{bmatrix} + \\begin{bmatrix}-3\\\\3\\end{bmatrix} = \\begin{bmatrix}1\\\\7\\end{bmatrix}$'],
          ],
        },
        examFocus:
          'Never claim that a bounded forward operator $\\mathcal{A}$ implies a stable inverse. Smoothing integral operators are bounded forward yet unbounded in reverse [T2 p1–p2].',
        sourceTag: '[T2 p3–p5]',
      },
      {
        heading: 'Quadrature Accuracy Benchmark: Riemann vs. Midpoint vs. Trapezoidal',
        beyondSlides: true,
        beyondSlidesNote:
          'Tutorial 2 explicitly covers Left-endpoint Riemann sums and the Midpoint Rule; the Trapezoidal benchmark is added to explain why Midpoint beats both at the same step size.',
        paragraphs: [
          'Comparing all three rules on Tutorial 2’s exact integral $\\int_0^2 x^2\\,dx = 8/3 \\approx 2.6667$ with $n = 4$ ($\\Delta x = 0.5$) shows why the Midpoint Rule is unusually accurate:',
        ],
        miniTable: {
          caption: 'Numerical error on ∫₀² x² dx with n = 4 (Δx = 0.5)',
          headers: ['Quadrature Rule', 'Sample Points', 'Error Order', 'Result (Error vs. 2.6667)'],
          rows: [
            ['Left Riemann (`T2 p2`)', 'Left endpoints $0, 0.5, 1.0, 1.5$', '$O(\\Delta x)$', '$1.7500$ ($-0.9167$, $34.4\\%$ error)'],
            ['Midpoint Rule (`T2 p3`)', 'Centers $0.25, 0.75, 1.25, 1.75$', '$O(\\Delta x^2)$', '$2.6250$ ($-0.0417$, $1.56\\%$ error)'],
            ['Trapezoidal Rule', 'Endpoints averaged pairwise', '$O(\\Delta x^2)$', '$2.7500$ ($+0.0833$, $3.13\\%$ error)'],
          ],
        },
        sourceTag: '[T2 p2–p3]',
      },
    ],
  },
  compareTables: [
    {
      title: 'Forward Problem vs. Inverse Problem in CT',
      columns: ['Forward Problem A[f] = g', 'Inverse Problem f = A⁻¹[g]'],
      rows: [
        {
          criterion: 'Known input',
          values: ['Internal attenuation μ(x,y)', 'External projection measurements g'],
          sourceTag: '[T2 p1 · L2B s5]',
        },
        {
          criterion: 'Mathematical behavior',
          values: ['Smoothing & bounded (||A[f]|| ≤ C||f||)', 'Ill-posed; unbounded inverse amplifies noise'],
          sourceTag: '[T2 p1–p2]',
        },
        {
          criterion: 'Stabilization needed?',
          values: ['No — small object change gives bounded data change', 'Yes — requires regularization & least-squares'],
          sourceTag: '[T2 p2, p5]',
        },
      ],
    },
    {
      title: 'Direct Matrix Inversion vs. Iterative Least-Squares for Au = f',
      columns: ['Direct Inversion u = A⁻¹f', 'Iterative Least-Squares min ||Au − f||₂²'],
      rows: [
        {
          criterion: 'System requirements',
          values: ['Square, full-rank, consistent system', 'Works on rectangular, overdetermined, noisy, inconsistent systems'],
          sourceTag: '[T2 p4–p5]',
        },
        {
          criterion: 'Memory & compute',
          values: ['Infeasible to form dense A⁻¹ in CT', 'Uses only matrix–vector products with sparse A'],
          sourceTag: '[T2 p5]',
        },
        {
          criterion: 'Noise & regularization',
          values: ['Amplifies noise catastrophically', 'Naturally suppresses noise via least-squares & early stopping'],
          sourceTag: '[T2 p2, p5]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'eq-hadamard-bounded',
      question:
        'Define Hadamard well-posedness and explain why a bounded forward operator A in CT can still lead to an ill-posed inverse problem.',
      sourceTag: '[T2 p1–p2]',
      keyTerms: ['existence', 'uniqueness', 'stability', 'bounded', 'noise amplification', 'regularization'],
      oneSentence:
        'A problem is well-posed only if a solution exists, is unique, and depends stably on the data; even when the forward CT operator is bounded, inverting its smoothing integration amplifies measurement noise so regularization is needed [T2 p1–p2].',
      fiveLines:
        '1. Hadamard well-posedness requires existence (g in range of A), uniqueness (trivial nullspace), and stability (bounded inverse A⁻¹).\n2. A forward operator A is bounded when ||A[f]|| ≤ C||f||, meaning small object changes produce bounded measurement changes.\n3. Boundedness of A does not imply boundedness of A⁻¹.\n4. Because CT line integration smooths fine detail, tiny noise in g causes large oscillations in f, violating stability (and noisy g can also leave the exact range).\n5. Therefore CT reconstruction is ill-posed and requires regularization [T2 p1–p2].',
      fullParagraph:
        'In Hadamard’s framework, an inverse problem A[f] = g is well-posed if and only if (1) a solution exists for the measured data, (2) the solution is unique (trivial nullspace), and (3) the solution depends continuously/stably on the data [T2 p2]. Although the forward CT operator is bounded (||A[f]|| ≤ C||f||), ensuring physical continuity from object to projections, integration is a smoothing operation whose inverse is unbounded [T2 p1–p2]. Consequently, realistic measurement noise can both push g outside the exact range of A (breaking existence) and get strongly amplified during inversion (breaking stability), while limited views can break uniqueness. Practical CT reconstruction therefore relies on regularization to stabilize the inverse against noise [T2 p2].',
    },
    {
      id: 'eq-fourier-conv-scaling',
      question:
        'State the Fourier scaling property and the Convolution Theorem, and explain why both matter for CT reconstruction.',
      sourceTag: '[T1 p2]',
      keyTerms: ['scaling property', 'narrow in space / broad in frequency', 'convolution theorem', 'frequency multiplication', 'filtering'],
      oneSentence:
        'Scaling g(x)=f(ax) yields F[g](ν)=(1/|a|)F[f](ν/a) (narrower spatial features demand wider frequency bandwidth), and the Convolution Theorem F[f * g] = F[f]·F[g] turns spatial projection filtering into simple frequency-domain multiplication [T1 p2].',
      fiveLines:
        '1. Scaling property: for g(x) = f(ax) with a ≠ 0, g̃(ν) = (1/|a|)f̃(ν/a).\n2. Compressing a structure in space broadens its Fourier spectrum, so sharp edges and small lesions require high spatial frequencies.\n3. Convolution Theorem: F[f * g] = F[f] · F[g].\n4. In CT reconstruction, filtering each projection by spatial convolution with h(s) is identical to multiplying its 1D spectrum by transfer function H(ω).\n5. This also explains why low-pass filtering suppresses high-frequency noise at the cost of blurring sharp spatial edges [T1 p2].',
      fullParagraph:
        'For any nonzero scaling factor a, compressing or stretching a signal g(x) = f(ax) transforms its 1D Fourier spectrum as g̃(ν) = (1/|a|)f̃(ν/a) [T1 p2]. Narrow, fine anatomical structures in space spread energy into high spatial frequencies, whereas broad smooth regions concentrate energy near low frequencies. Meanwhile, the Convolution Theorem states that the Fourier transform of spatial convolution (f * g)(x) = ∫_{-∞}^{∞} f(t)g(x−t) dt equals the pointwise product F[f] · F[g] [T1 p2]. In CT, this duality allows projection filtering in Filtered Backprojection to be designed directly in frequency space by multiplying P_Θ(ω) by a ramp/window transfer function and implemented equivalently as spatial convolution with the inverse-transformed filter kernel [T1 p2].',
    },
    {
      id: 'eq-midpoint-lsq',
      question:
        'Explain how the Midpoint Rule leads to a linear system Au = f in CT, distinguish the row and column pictures, and explain why iterative least-squares is used instead of A⁻¹.',
      sourceTag: '[T2 p2–p5]',
      keyTerms: ['Midpoint rule', 'Au = f', 'row picture', 'column picture', 'least-squares', 'iterative methods'],
      oneSentence:
        'Approximating continuous line integrals by finite Midpoint sums produces a huge, noisy linear system Au = f (viewed as intersecting row equations or a column linear combination) solved via iterative least-squares min ||Au − f||₂² because forming A⁻¹ is infeasible and noise-unstable [T2 p2–p5].',
      fiveLines:
        '1. The Midpoint Rule approximates ∫_a^b f(x) dx by Q_n = Σ f(t_i) Δx at midpoints t_i = a + (i − ½)Δx, converting continuous ray integrals into weighted voxel sums.\n2. Stacking all rays gives Au = f, where u holds unknown attenuations and f holds measured projections.\n3. Row picture: each equation is a line/hyperplane whose intersection is u; Column picture: u holds the weights combining A’s columns to produce f.\n4. Real CT systems are massive and noisy (often inconsistent: rank(A) < rank([A|f])), so no exact solution exists and dense A⁻¹ cannot be stored.\n5. Iterative least-squares minimizes ||Au − f||₂² from initial guess u⁽⁰⁾ using only matrix–vector products [T2 p2–p5].',
      fullParagraph:
        'Because digital CT detectors acquire finite discrete samples, continuous attenuation integrals are approximated numerically using quadrature rules such as the Midpoint Rule Q_n = Σ_{i=1}^n f(t_i) Δx with Δx = (b−a)/n and t_i = a + (i−½)Δx [T2 p2–p3]. Expressing every ray integral as a weighted sum of discrete voxel unknowns converts the continuous operator equation into a linear algebra system Au = f [T2 p3]. Geometrically, the row picture interprets each ray measurement as a hyperplane constraint whose intersection is the solution, while the column picture seeks coefficients u whose linear combination of A’s columns equals the data vector f [T2 p3–p4]. In clinical CT, A is enormous and noisy measurements frequently make Au = f inconsistent [T2 p4–p5]. Rather than explicitly inverting A, reconstruction uses iterative methods to minimize the least-squares objective ||Au − f||₂², avoiding prohibitive memory costs while supporting regularization [T2 p5].',
    },
  ],
  commonMistakes: [
    {
      id: 'cm-t5-bounded',
      misconception: 'Assuming a bounded forward operator A implies a bounded, stable inverse A⁻¹.',
      correction:
        'Boundedness ||A[f]|| ≤ C||f|| only protects the forward direction. Compact integral/smoothing operators like the Radon transform are bounded yet have unbounded inverses that amplify high-frequency noise [T2 p1–p2].',
      sourceTag: '[T2 p1–p2]',
    },
    {
      id: 'cm-t5-scaling',
      misconception: 'Getting Fourier scaling backwards ("narrower in space = narrower in frequency").',
      correction:
        'By g(x) = f(ax) ↔ (1/|a|)f̃(ν/a), increasing |a| squeezes space and stretches frequency. Sharp spatial features require broad high-frequency content [T1 p2].',
      sourceTag: '[T1 p2]',
    },
    {
      id: 'cm-t5-midpoint',
      misconception: 'Evaluating the Midpoint Rule at subinterval endpoints instead of midpoints t_i = a + (i − ½)Δx.',
      correction:
        'On [0, 2] with n = 4 (Δx = 0.5), the midpoints are 0.25, 0.75, 1.25, 1.75 — giving Q₄ = 2.625 (1.56% error vs. exact 8/3) [T2 p3].',
      sourceTag: '[T2 p3]',
    },
    {
      id: 'cm-t5-conv',
      misconception: 'Writing the Convolution Theorem as F[f · g] = F[f] · F[g].',
      correction:
        'Convolution in space equals multiplication in frequency: F[f * g] = F[f] · F[g] [T1 p2].',
      sourceTag: '[T1 p2]',
    },
  ],
  quiz: [
    {
      id: 'q-t5-linear-op',
      topicId: 'math-foundations-inverse',
      type: 'mcq',
      bloomLevel: 'Remember',
      prompt: 'Which defining identity characterizes the adjoint operator $\\mathcal{A}^*$ of a linear operator $\\mathcal{A}$ in $L^2$?',
      options: [
        '$\\mathcal{A}^*\\mathcal{A} = I$ for every linear operator',
        '$\\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle$ for all $f, g$',
        '$\\mathcal{A}^*[f] = 1 / \\mathcal{A}[f]$',
        '$\\|\\mathcal{A}^*[f]\\|_2 = \\|\\mathcal{A}[f]\\|_2^2$',
      ],
      correctIndex: 1,
      explanation:
        'By definition on Tutorial 1 p1, $\\mathcal{A}^*$ satisfies $\\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle$. In CT, unfiltered backprojection is the adjoint of the Radon transform, not its exact inverse.',
      sourceTag: '[T1 p1]',
    },
    {
      id: 'q-t5-scaling',
      topicId: 'math-foundations-inverse',
      type: 'mcq',
      bloomLevel: 'Apply',
      prompt: 'If a spatial structure $f(x)$ is compressed by a factor of 3 so $g(x) = f(3x)$, what happens to its Fourier transform $\\tilde{g}(\\nu)$?',
      options: [
        'It becomes 3 times narrower and 3 times taller',
        'It becomes 3 times wider in frequency and scaled in amplitude by $1/3$: $\\frac{1}{3}\\tilde{f}(\\nu/3)$',
        'It shifts to $\\nu - 3$ without changing width',
        'It stays unchanged because the Fourier transform is scale-invariant',
      ],
      correctIndex: 1,
      explanation:
        'By the Fourier scaling property $g(x)=f(ax) \\implies \\tilde{g}(\\nu)=\\frac{1}{|a|}\\tilde{f}(\\nu/a)$ [T1 p2], setting $a=3$ stretches frequency by 3 and scales amplitude by $1/3$.',
      sourceTag: '[T1 p2]',
    },
    {
      id: 'q-t5-delta-ft',
      topicId: 'math-foundations-inverse',
      type: 'fill-term',
      bloomLevel: 'Remember',
      prompt: 'What is the exact constant value of the 1D Fourier transform $\\tilde{\\delta}(\\nu)$ of the Dirac delta $\\delta(x)$?',
      acceptedAnswers: ['1', 'one'],
      hint: 'Evaluate ∫ δ(x) e^(−2πiνx) dx at x = 0.',
      explanation:
        'Evaluating $\\int_{-\\infty}^{\\infty} \\delta(x) e^{-2\\pi i\\nu x}\\,dx = e^0 = 1$ [T1 p2]: an infinitely sharp impulse contains all frequencies equally.',
      sourceTag: '[T1 p2]',
    },
    {
      id: 'q-t5-bounded-tf',
      topicId: 'math-foundations-inverse',
      type: 'true-false',
      bloomLevel: 'Understand',
      prompt: 'If a linear forward operator $\\mathcal{A}$ is bounded ($\\|\\mathcal{A}[f]\\| \\le C\\|f\\|$), then its inverse problem $\\mathcal{A}[f] = g$ is automatically well-posed and stable against noise.',
      correctAnswer: false,
      justificationKey: 'bounded forward A does not imply bounded inverse A⁻¹',
      explanation:
        'False! Boundedness of $\\mathcal{A}$ protects only the forward direction; smoothing integral operators like the CT forward model have unbounded inverses that amplify noise [T2 p1–p2].',
      sourceTag: '[T2 p1–p2]',
    },
    {
      id: 'q-t5-midpoint-calc',
      topicId: 'math-foundations-inverse',
      type: 'mcq',
      bloomLevel: 'Apply',
      prompt: 'Using the Midpoint Rule with $n = 4$ subintervals on $[0, 2]$ (exact Tutorial 2 exercise), what is $Q_4$ for $\\int_0^2 x^2\\,dx$?',
      options: ['2.000', '2.500', '2.625', '2.667'],
      correctIndex: 2,
      explanation:
        'With $\\Delta x = 0.5$ and midpoints $0.25, 0.75, 1.25, 1.75$, $Q_4 = 0.5(0.0625 + 0.5625 + 1.5625 + 3.0625) = 2.625$ vs. exact $8/3 \\approx 2.6667$ [T2 p3].',
      sourceTag: '[T2 p3]',
    },
    {
      id: 'q-t5-rank-inconsistent',
      topicId: 'math-foundations-inverse',
      type: 'mcq',
      bloomLevel: 'Understand',
      prompt: 'For a linear system $Au = f$, what does $\\operatorname{rank}(A) < \\operatorname{rank}([A|f])$ mean?',
      options: [
        'There is a unique exact solution',
        'There are infinitely many exact solutions',
        'The system is inconsistent and has no exact solution (motivating least-squares)',
        'Matrix $A$ is guaranteed to be invertible',
      ],
      correctIndex: 2,
      explanation:
        'When $f$ lies outside the column space of $A$, the system is inconsistent — typical of noisy overdetermined CT measurements, motivating least-squares $\\min_u \\|Au - f\\|_2^2$ [T2 p4–p5].',
      sourceTag: '[T2 p4–p5]',
    },
    {
      id: 'q-t5-match-concepts',
      topicId: 'math-foundations-inverse',
      type: 'match-pairs',
      bloomLevel: 'Understand',
      prompt: 'Match each Tutorial 1–2 mathematical concept to its exact CT role.',
      pairs: [
        { left: 'Convolution Theorem F[f * g] = F[f]·F[g]', right: 'Turns spatial projection filtering into frequency multiplication' },
        { left: 'Hadamard stability condition', right: 'Fails when small projection noise causes huge image errors' },
        { left: 'Column picture of Au = f', right: 'Finds weights u combining columns of A to match data f' },
        { left: 'Least-squares min ||Au − f||₂²', right: 'Best approximate reconstruction for noisy overdetermined data' },
      ],
      explanation:
        'Each concept maps directly onto a core CT tool: Convolution Theorem (FBP filtering), Hadamard stability (regularization), column picture (Au=f interpretation), and least-squares (noisy overdetermined systems) [T1 p2 · T2 p2–p5].',
      sourceTag: '[T1 p2 · T2 p2–p5]',
    },
    {
      id: 'q-t5-order-pipeline',
      topicId: 'math-foundations-inverse',
      type: 'order-steps',
      bloomLevel: 'Understand',
      prompt: 'Order the steps that convert a continuous CT physics problem into an iterative least-squares reconstruction.',
      correctOrder: [
        'Formulate the continuous forward operator A[f] = g mapping μ(x,y) to projections',
        'Discretize integrals via quadrature/voxels (e.g. Midpoint Rule) into Au = f',
        'Recognize that noise makes Au = f ill-conditioned or inconsistent (rank(A) < rank([A|f]))',
        'Minimize ||Au − f||₂² iteratively from initial guess u⁽⁰⁾ without forming A⁻¹',
      ],
      explanation:
        'Tutorial 2 develops this exact progression from continuous inverse problems (p1–p2) through numerical integration (p2–p3) to discretized linear systems and iterative least-squares (p3–p5).',
      sourceTag: '[T2 p1–p5]',
    },
  ],
  explainBack: [
    {
      id: 'eb-t5-illposed',
      prompt:
        'Explain to a fellow biomedical engineering student why CT reconstruction is an ill-posed inverse problem even though the X-ray attenuation forward model is smooth and bounded.',
      sourceTag: '[T2 p1–p2]',
      modelAnswer:
        'Hadamard well-posedness demands existence, uniqueness, and stability. Even though the CT forward operator A is bounded (small object changes cause bounded projection changes), line integration smooths fine detail. Reversing a smoothing operator makes A⁻¹ unbounded, so tiny X-ray noise in g explodes into large image errors and can push g outside the exact range of A — requiring regularization.',
      rubricPoints: [
        'Names all three Hadamard conditions: existence, uniqueness, stability.',
        'Explains that boundedness ||A[f]|| ≤ C||f|| applies only to the forward operator.',
        'Explains why inverting a smoothing integral amplifies noise and requires regularization.',
      ],
    },
    {
      id: 'eb-t5-fourier-vs-linalg',
      prompt:
        'Compare the two mathematical routes introduced in Tutorials 1 and 2: how does the Fourier/Convolution toolkit differ from the Midpoint/Au=f toolkit?',
      sourceTag: '[T1 p2 · T2 p2–p5]',
      modelAnswer:
        'Tutorial 1 stays in continuous function space: using the Fourier transform, scaling duality, and the Convolution Theorem F[f * g] = F[f]·F[g], it lays the groundwork for analytical reconstruction (Fourier-Slice Theorem and Filtered Backprojection). Tutorial 2 discretizes continuous integrals via quadrature like the Midpoint Rule into a matrix equation Au = f, laying the groundwork for algebraic iterative reconstruction (ART) and least-squares min ||Au − f||₂².',
      rubricPoints: [
        'Links Tutorial 1 (Fourier & Convolution Theorem) to analytical filtering / FBP.',
        'Links Tutorial 2 (Midpoint Rule & Au = f) to algebraic / iterative least-squares reconstruction.',
        'Mentions why iterative methods avoid forming A⁻¹ for large noisy systems.',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[T1 p1–p3]',
      issue:
        'Tutorial 1 cites Hansen, Jørgensen, and Lionheart ("Computed Tomography", SIAM 2021) and uses the ordinary-frequency Fourier convention e^{-2πiνx} (matching Prof. Rose’s L2B slides) rather than the angular-frequency convention.',
    },
  ],
};
