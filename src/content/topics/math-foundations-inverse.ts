import type { TopicData } from '../../types/study';

export const topicMathFoundationsInverse: TopicData = {
  meta: {
    id: 'math-foundations-inverse',
    order: 5,
    title: 'Mathematical Foundations: Operators, Fourier, Convolution & Inverse Problems',
    shortTitle: 'Math & Inverse Problems',
    goal: 'Connect linear operators, 1D/2D Fourier transforms, the Convolution Theorem, well-posed vs. ill-posed inverse problems, numerical integration, and large linear systems directly to CT reconstruction.',
    skimMinutes: 10,
    deepMinutes: 35,
    importance: 3,
    accent: 'violet',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['attenuation-lambert-beer'],
    sourceLectures: ['T1', 'T2'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: 'CT imaging is modeled by a **linear operator** $\\mathcal{A}[f] = g$ (satisfying superposition $\\mathcal{A}[\\alpha f_1 + \\beta f_2] = \\alpha \\mathcal{A}[f_1] + \\beta \\mathcal{A}[f_2]$), equipped with the $L^2$ inner product $\\langle f, g\\rangle$, 2-norm $\\|f\\|_2$, and **adjoint** operator $\\mathcal{A}^*$.',
        sourceTag: '[T1 p1 · T2 p1]',
      },
      {
        text: 'The **1D and 2D Fourier Transforms** map spatial signals to frequency spectra; key properties include frequency symmetry for real signals, scaling ($g(x) = f(ax)$ compresses/stretches the spectrum), and exact transform pairs ($e^{-a|x|}$ and Dirac $\\delta$).',
        sourceTag: '[T1 p2]',
      },
      {
        text: 'The **Convolution Theorem** states that spatial convolution $(f * g)(x)$ corresponds to pointwise multiplication in the Fourier domain: $\\mathcal{F}\\{f * g\\} = \\mathcal{F}\\{f\\} \\cdot \\mathcal{F}\\{g\\}$ — the backbone of Filtered Backprojection.',
        sourceTag: '[T1 p3]',
      },
      {
        text: 'In the **forward problem** ($f \\mapsto \\mathcal{A}[f] = g$), we predict projections from a known object; in the **inverse problem**, we recover $f$ from noisy measurements $g$. An inverse problem is **well-posed** only when a unique solution exists for all data and depends continuously (boundedly) on the data; otherwise it is **ill-posed**.',
        sourceTag: '[T2 p1–p2]',
      },
      {
        text: 'Continuous line integrals are approximated numerically via **Riemann sums** and the **Midpoint rule**, yielding large linear algebraic systems $Au = f$.',
        sourceTag: '[T2 p2–p4]',
      },
      {
        text: 'For CT-sized linear systems $Au = f$, direct matrix inversion $u = A^{-1}f$ is impractical (and fails for rectangular, rank-deficient, or noisy inconsistent systems), motivating **least-squares** minimization $\\min_u \\|Au - f\\|_2$ and **iterative solvers**.',
        sourceTag: '[T2 p4–p5]',
      },
    ],
    mustRemember: [
      {
        text: 'Convolution in space equals multiplication in Fourier space ($\\mathcal{F}\\{f * g\\} = \\hat{f} \\cdot \\hat{g}$), letting CT filtering run in either domain.',
        sourceTag: '[T1 p3]',
      },
      {
        text: 'An inverse problem $\\mathcal{A}[f]=g$ is ill-posed if existence (range), uniqueness (non-trivial nullspace), or stability (bounded inverse) fails — noise amplification happens when $\\mathcal{A}^{-1}$ is unbounded.',
        sourceTag: '[T2 p1–p2]',
      },
      {
        text: 'Because CT system matrices are huge, overdetermined/underdetermined, and corrupted by noise, we solve least-squares problems iteratively rather than computing $A^{-1}$.',
        sourceTag: '[T2 p4–p5]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-linear-operator-adjoint',
      topicId: 'math-foundations-inverse',
      name: 'Linear Operator, Inner Product & Adjoint ($\\mathcal{A}^*$)',
      definition:
        'A mapping $\\mathcal{A}$ obeying additivity and homogeneity; its adjoint $\\mathcal{A}^*$ satisfies $\\langle \\mathcal{A}f, g \\rangle = \\langle f, \\mathcal{A}^* g \\rangle$ in the $L^2$ inner product.',
      prerequisiteIds: [],
      sourceTags: ['[T1 p1]'],
    },
    {
      id: 'c-fourier-transform-1d-2d',
      topicId: 'math-foundations-inverse',
      name: '1D & 2D Fourier Transform',
      definition:
        'Integral transform decomposing a spatial function into complex exponentials of spatial frequency, with key properties including scaling ($g(x)=f(ax)$), symmetry for real signals, and Dirac delta transforms.',
      prerequisiteIds: ['c-linear-operator-adjoint'],
      sourceTags: ['[T1 p2]'],
    },
    {
      id: 'c-convolution-theorem',
      topicId: 'math-foundations-inverse',
      name: 'Convolution & Convolution Theorem',
      germanTerm: 'Faltungssatz',
      definition:
        'Spatial convolution $(f*g)(x) = \\int f(t)g(x-t)\\,dt$ transforms into pointwise multiplication in frequency space: $\\mathcal{F}[f*g] = \\mathcal{F}[f]\\cdot\\mathcal{F}[g]$.',
      prerequisiteIds: ['c-fourier-transform-1d-2d'],
      sourceTags: ['[T1 p3]'],
    },
    {
      id: 'c-forward-vs-inverse-ill-posed',
      topicId: 'math-foundations-inverse',
      name: 'Well-Posed vs. Ill-Posed Inverse Problem',
      definition:
        'Recovering $f$ from $g = \\mathcal{A}[f]$ is well-posed only if the solution exists (range covers $g$), is unique (trivial nullspace), and is stable (bounded inverse); failure of any condition makes it ill-posed.',
      prerequisiteIds: ['c-linear-operator-adjoint'],
      sourceTags: ['[T2 p1–p2]'],
    },
    {
      id: 'c-midpoint-riemann',
      topicId: 'math-foundations-inverse',
      name: 'Definite Integral, Riemann Sum & Midpoint Rule',
      definition:
        'Discretization of continuous definite integrals by partitioning an interval and evaluating the integrand at sub-interval midpoints to turn line integrals into finite weighted sums.',
      prerequisiteIds: [],
      sourceTags: ['[T2 p2–p3]'],
    },
    {
      id: 'c-linear-system-least-squares',
      topicId: 'math-foundations-inverse',
      name: 'Linear System $Au=f$, Rank & Least-Squares',
      definition:
        'Row and column interpretations of $Au = f$; when noisy or overdetermined systems have no exact solution, least-squares minimizes $\\|Au - f\\|_2$ using iterative methods instead of explicit $A^{-1}$.',
      prerequisiteIds: ['c-forward-vs-inverse-ill-posed'],
      sourceTags: ['[T2 p4–p5]'],
    },
  ],
  quiz: [
    {
      id: 'q-math-1',
      topicId: 'math-foundations-inverse',
      type: 'mcq',
      prompt:
        'What does the Convolution Theorem state for two functions $f$ and $g$?',
      options: [
        'Convolution in the spatial domain equals pointwise multiplication in the Fourier domain',
        'Convolution in the spatial domain equals addition in the Fourier domain',
        'Pointwise multiplication in space equals pointwise multiplication in frequency',
        'Convolution removes all spatial frequencies above zero',
      ],
      correctIndex: 0,
      explanation:
        'Tutorial 1 establishes $\\mathcal{F}\\{f * g\\} = \\mathcal{F}\\{f\\} \\cdot \\mathcal{F}\\{g\\}$, allowing FBP filtering to be implemented either by spatial convolution or Fourier multiplication.',
      sourceTag: '[T1 p3 · L2B s32]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-math-2',
      topicId: 'math-foundations-inverse',
      type: 'true-false',
      prompt:
        'True or False: If a linear operator $\\mathcal{A}$ has a non-trivial nullspace (i.e., there exists $f \\neq 0$ with $\\mathcal{A}[f] = 0$), the inverse problem $\\mathcal{A}[f] = g$ has a unique solution.',
      correctAnswer: false,
      justificationKey:
        'A non-trivial nullspace violates uniqueness because adding any nullspace element $f_0$ to a solution $f$ leaves $\\mathcal{A}[f + f_0] = g$ unchanged.',
      explanation:
        'False. Tutorial 2 shows that uniqueness requires a trivial nullspace ($\\mathcal{N}(\\mathcal{A}) = \\{0\\}$); otherwise infinitely many objects produce identical measurements.',
      sourceTag: '[T2 p1–p2]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-math-3',
      topicId: 'math-foundations-inverse',
      type: 'mcq',
      prompt:
        'In the scaling property of the 1D Fourier transform for $g(x) = f(ax)$ with $|a| > 1$, what happens to the signal in space vs. frequency?',
      options: [
        'Compressing the function in space ($|a| > 1$) stretches its spectrum in frequency',
        'Compressing the function in space also compresses its spectrum in frequency',
        'Scaling the spatial axis only shifts the phase without changing spectral width',
        'The Fourier transform becomes zero everywhere',
      ],
      correctIndex: 0,
      explanation:
        'Spatial compression by factor $a$ expands the frequency axis by $a$ (and scales amplitude by $1/|a|$): narrow spatial features require broad high-frequency spectra.',
      sourceTag: '[T1 p2]',
      bloomLevel: 'Analyze',
    },
    {
      id: 'q-math-4',
      topicId: 'math-foundations-inverse',
      type: 'fill-term',
      prompt:
        'When a noisy, overdetermined linear system $Au = f$ has no exact solution, what problem formulation minimizes the residual norm $\\|Au - f\\|_2$?',
      acceptedAnswers: ['least-squares', 'least squares', 'least-squares problem', 'least squares problem'],
      hint: 'Introduced at the end of Tutorial 2 Section 3 [T2 p5]',
      explanation:
        'Tutorial 2 introduces the least-squares problem $\\min_u \\|Au - f\\|_2$ (equivalently $|A\\mu - \\varepsilon| = \\min$ in Lecture 2) to handle inconsistent noisy measurements.',
      sourceTag: '[T2 p5 · L2A s15]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-math-5',
      topicId: 'math-foundations-inverse',
      type: 'match-pairs',
      prompt: 'Match each well-posedness condition of an inverse problem $\\mathcal{A}[f] = g$ to its mathematical failure mode.',
      pairs: [
        { left: 'Existence fails', right: 'Measured noisy data g lies outside the range of A' },
        { left: 'Uniqueness fails', right: 'Non-trivial nullspace: distinct f₁ ≠ f₂ yield identical g' },
        { left: 'Stability fails', right: 'Inverse operator A⁻¹ is unbounded, amplifying tiny noise' },
        { left: 'Forward problem', right: 'Computing g = A[f] from a known interior distribution f' },
      ],
      explanation:
        'Tutorial 2 defines forward vs. inverse problems and ties well-posedness to existence (range), uniqueness (nullspace), and stability (bounded inverse).',
      sourceTag: '[T2 p1–p2]',
      bloomLevel: 'Understand',
    },
  ],
};
