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
    sourceLectures: ['T1 p1–p3', 'T2 p1–p5'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: 'An operator $\\mathcal{A}[f] = g$ maps an attenuation function $f$ to projection data $g$; it is linear when $\\mathcal{A}[\\alpha f_1 + \\beta f_2] = \\alpha\\mathcal{A}[f_1] + \\beta\\mathcal{A}[f_2]$, and its $L^2$ adjoint $\\mathcal{A}^*$ satisfies $\\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle$.',
        sourceTag: '[T1 p1]',
      },
      {
        text: 'Fourier scaling $g(x) = f(ax) \\implies \\tilde{g}(\\nu) = \\frac{1}{|a|}\\tilde{f}(\\nu/a)$ shows that narrower features in space require wider frequency spectra; exact pairs: $e^{-a|x|} \\leftrightarrow \\frac{2a}{a^2+(2\\pi\\nu)^2}$ and $\\delta(x) \\leftrightarrow 1$.',
        sourceTag: '[T1 p2]',
      },
      {
        text: 'The Convolution Theorem $\\mathcal{F}[f * g] = \\mathcal{F}[f]\\cdot\\mathcal{F}[g]$ turns spatial projection filtering into simple frequency-domain multiplication.',
        sourceTag: '[T1 p2]',
      },
      {
        text: 'Hadamard well-posedness requires (1) existence, (2) uniqueness, and (3) stability; even a bounded forward operator $\\|\\mathcal{A}[f]\\|\\le C\\|f\\|$ can have an unbounded, noise-amplifying inverse requiring regularization.',
        sourceTag: '[T2 p1–p2]',
      },
      {
        text: 'Continuous integrals are discretized by Riemann sums and the Midpoint Rule $Q_n = \\sum_{i=1}^n f(t_i)\\Delta x$ ($Q_4 = 2.625$ vs. exact $8/3 \\approx 2.6667$ for $\\int_0^2 x^2\\,dx$).',
        sourceTag: '[T2 p2–p3]',
      },
      {
        text: 'Discretized CT yields $Au = f$ (row picture = intersecting hyperplanes; column picture = linear combination of columns); huge noisy inconsistent CT systems are solved via iterative least-squares $\\min_u \\|Au - f\\|_2^2$ instead of $A^{-1}$.',
        sourceTag: '[T2 p3–p5]',
      },
    ],
    mustRemember: [
      {
        text: 'Bounded forward operator $\\mathcal{A}$ does NOT guarantee a bounded/stable inverse $\\mathcal{A}^{-1}$ — CT reconstruction is ill-posed and needs regularization.',
        sourceTag: '[T2 p1–p2]',
      },
      {
        text: 'Convolution Theorem $\\mathcal{F}[f * g] = \\mathcal{F}[f]\\cdot\\mathcal{F}[g]$ + Scaling duality (narrow in space = wide in frequency) underpin analytical FBP filtering.',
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
        'Decomposes spatial signals into frequency components $\\tilde{f}(\\nu) = \\int f(x)e^{-2\\pi i\\nu x}\\,dx$; spatial compression widens the spectrum, and spatial convolution equals frequency multiplication $\\mathcal{F}[f * g] = \\mathcal{F}[f]\\cdot\\mathcal{F}[g]$.',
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
        heading: 'Two Mathematical Languages for One Physical CT Problem',
        paragraphs: [
          'Going from a known internal object density $f(x,y)$ to measured X-ray shadows $g$ is the **forward problem** $\\mathcal{A}[f] = g$ — smooth, predictable, and well-behaved [T2 p1]. Going backwards from noisy external projections to the hidden interior is the **inverse problem**.',
          'Tutorials 1 and 2 build the exact two mathematical roads used throughout the rest of the course:',
        ],
        bullets: [
          '**Language 1 — Waves, Operators & Fourier (Tutorial 1)**: Treat the scanner as a linear operator $\\mathcal{A}$, represent sharp structures as spatial frequencies, and turn projection filtering into multiplication via the Convolution Theorem $\\mathcal{F}[f*g]=\\mathcal{F}[f]\\cdot\\mathcal{F}[g]$ [T1 p1–p2].',
          '**Language 2 — Quadrature & Matrices (Tutorial 2)**: Replace continuous integrals with finite sums (Riemann / Midpoint rule) to build $Au = f$, then solve noisy overdetermined systems via iterative least-squares $\\min_u \\|Au - f\\|_2^2$ [T2 p2–p5].',
        ],
        examFocus:
          'Integration smooths away fine wiggles, so inverting integration amplifies high-frequency measurement noise — that is the intuitive core of why CT is an ill-posed inverse problem requiring regularization [T2 p1–p2].',
        sourceTag: '[T1 p1–p2 · T2 p1–p5]',
      },
    ],
    technical: [
      {
        heading: 'Linear Operators, L² Inner Product, and Adjoint A*',
        paragraphs: [
          'A function maps a scalar $x \\in [a,b]$ to a number $f(x)$, whereas an **operator** $\\mathcal{A}[f] = g$ maps an entire function to another function (examples: derivative, definite integral, Fourier transform, Radon transform) [T1 p1].',
          'In the function space $L^2[a,b]$, the inner product, 2-norm, and adjoint operator $\\mathcal{A}^*$ are defined by:',
        ],
        formulas: [
          {
            label: 'L² inner product, 2-norm & adjoint',
            latex:
              '\\langle f, g\\rangle = \\int_a^b f(x)\\overline{g(x)}\\,dx, \\quad \\|f\\|_2 = \\sqrt{\\langle f, f\\rangle}, \\quad \\langle \\mathcal{A}[f], g\\rangle = \\langle f, \\mathcal{A}^*[g]\\rangle',
            caption: 'Note the complex conjugate on g(x) and that A* is generally NOT the inverse A⁻¹ [T1 p1].',
          },
        ],
        keyTerms: [
          { term: 'Linear operator', germanTerm: 'Linearer Operator', note: 'A[αf₁ + βf₂] = αA[f₁] + βA[f₂]' },
          { term: 'Adjoint operator A*', germanTerm: 'Adjungierter Operator', note: 'In CT, backprojection is the adjoint of the Radon transform' },
        ],
        sourceTag: '[T1 p1]',
      },
      {
        heading: 'Fourier Transform, Scaling Duality & Convolution Theorem',
        paragraphs: [
          'Tutorial 1 adopts the ordinary-frequency Fourier convention $\\mathcal{F}[f](\\nu) = \\tilde{f}(\\nu)$ matching Prof. Rose’s CT reconstruction lectures:',
        ],
        formulas: [
          {
            label: '1D Fourier Transform & Inverse',
            latex:
              '\\tilde{f}(\\nu) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi i\\nu x}\\,dx, \\qquad f(x) = \\int_{-\\infty}^{\\infty} \\tilde{f}(\\nu)e^{2\\pi i\\nu x}\\,d\\nu',
          },
          {
            label: 'Convolution Theorem',
            latex:
              '(f * g)(x) = \\int_{-\\infty}^{\\infty} f(t)g(x-t)\\,dt \\implies \\mathcal{F}[f * g] = \\mathcal{F}[f]\\cdot\\mathcal{F}[g]',
          },
        ],
        bullets: [
          '**Hermitian symmetry**: For real-valued $f(x)$, $\\tilde{f}(-\\nu) = \\overline{\\tilde{f}(\\nu)}$, so $\\nu \\ge 0$ suffices [T1 p2].',
          '**Scaling property**: $g(x) = f(ax)\\;(a\\neq 0) \\implies \\tilde{g}(\\nu) = \\frac{1}{|a|}\\tilde{f}(\\nu/a)$ — spatial compression stretches the frequency spectrum [T1 p2].',
          '**2D FT**: $\\tilde{f}(\\nu_x, \\nu_y) = \\iint f(x,y)e^{-2\\pi i(\\nu_x x + \\nu_y y)}\\,dx\\,dy$ [T1 p2].',
        ],
        sourceTag: '[T1 p2]',
      },
      {
        heading: 'Boundedness, Hadamard Well-Posedness, Quadrature & Au = f',
        paragraphs: [
          'An operator $\\mathcal{A}$ is **bounded** when $\\exists C > 0$ such that $\\|\\mathcal{A}[f]\\| \\le C\\|f\\|$ [T2 p1]. Boundedness guarantees forward physical continuity, NOT a stable inverse. Hadamard defines a problem as **well-posed** only if all three conditions hold:',
        ],
        steps: [
          '**Existence**: $g \\in \\operatorname{Range}(\\mathcal{A})$ (broken when measurement noise pushes $g$ outside the exact range) [T2 p2].',
          '**Uniqueness**: Trivial nullspace $\\mathcal{N}(\\mathcal{A}) = \\{0\\}$ (broken by too few projection angles) [T2 p2].',
          '**Stability**: Bounded inverse $\\mathcal{A}^{-1}$ (broken in CT because inverting smoothing integration amplifies noise → requires regularization) [T2 p2].',
        ],
        bullets: [
          '**Riemann sum & Midpoint Rule**: $R_f(P,T) = \\sum_{i=1}^n f(t_i)\\Delta x_i$; with uniform $\\Delta x = \\frac{b-a}{n}$ and $t_i = a + (i-\\tfrac{1}{2})\\Delta x$, $Q_n = \\sum_{i=1}^n f(t_i)\\Delta x$ [T2 p2–p3].',
          '**Row vs. Column Picture of $Au = f$**: Row picture = intersecting lines/hyperplanes; Column picture = linear combination of columns of $A$ producing $f$ [T2 p3–p4].',
          '**Rank & Consistency**: Unique iff $\\operatorname{rank}(A)=\\operatorname{rank}([A|f])=n$; infinitely many iff $\\operatorname{rank}(A)=\\operatorname{rank}([A|f])<n$; inconsistent (no exact solution) iff $\\operatorname{rank}(A)<\\operatorname{rank}([A|f])$ [T2 p4].',
          '**Iterative Least-Squares**: Minimize $\\|Au - f\\|_2^2$ starting from $u^{(0)}$ using only matrix–vector products — avoids impossible $A^{-1}$ storage and supports regularization [T2 p5].',
        ],
        sourceTag: '[T2 p1–p5]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Exact Worked Tutorial 1 & Tutorial 2 Exercises',
        formulas: [
          {
            label: 'Exact 1D Fourier Pairs [T1 p2]',
            latex:
              'e^{-a|x|} \\longleftrightarrow \\frac{2a}{a^2 + (2\\pi\\nu)^2} \\;(a > 0), \\qquad \\delta(x) \\longleftrightarrow 1',
          },
          {
            label: 'Midpoint Rule Exercise [T2 p3]',
            latex:
              '\\int_0^2 x^2\\,dx \\approx Q_4 = 0.5\\,(0.25^2 + 0.75^2 + 1.25^2 + 1.75^2) = 0.5\\times 5.25 = 2.625 \\quad (\\text{exact } \\tfrac{8}{3} \\approx 2.6667)',
          },
        ],
        bullets: [
          '**Strang Row/Column example (`T2 p3–p4`)**: $2x - y = 1,\\; 2x + y = 7 \\implies (x,y)=(2,3)$, i.e., $2\\begin{bmatrix}2\\\\2\\end{bmatrix} + 3\\begin{bmatrix}-1\\\\1\\end{bmatrix} = \\begin{bmatrix}1\\\\7\\end{bmatrix}$.',
          '**Tutorial 2 p5 linear systems**: (i) $x+3y=6,\\; 2x+4y=8 \\implies (0,2)$ ($\\det=-2$); (ii) $2x-3y=3,\\; 4x-5y+z=7,\\; 2x-y-3z=5 \\implies (3,1,0)$.',
        ],
        examFocus:
          'Never claim that a bounded forward operator $\\mathcal{A}$ implies a stable inverse. Smoothing integral operators are bounded forward yet unbounded in reverse [T2 p1–p2].',
        sourceTag: '[T1 p2 · T2 p3–p5]',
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
        'Scaling g(x)=f(ax) yields F[g](ν)=(1/|a|)F[f](ν/a) (narrower spatial features demand wider frequency bandwidth), and the Convolution Theorem F[f*g]=F[f]·F[g] turns spatial projection filtering into simple frequency-domain multiplication [T1 p2].',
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
        'Tutorial 1 stays in continuous function space: using the Fourier transform, scaling duality, and the Convolution Theorem F[f*g] = F[f]·F[g], it lays the groundwork for analytical reconstruction (Fourier-Slice Theorem and Filtered Backprojection). Tutorial 2 discretizes continuous integrals via quadrature like the Midpoint Rule into a matrix equation Au = f, laying the groundwork for algebraic iterative reconstruction (ART) and least-squares min ||Au − f||₂².',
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
