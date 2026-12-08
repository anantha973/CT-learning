import type { TopicData } from '../../types/study';

export const topicRadonSinogramFourier: TopicData = {
  meta: {
    id: 'radon-sinogram-fourier',
    order: 7,
    title: 'Radon Transform, Sinogram & Fourier-Slice Theorem',
    shortTitle: 'Radon, Sinogram & FST',
    goal: 'Parameterize 2D parallel rays in Hessian normal form to construct the Radon transform and sinogram, prove the Fourier-Slice Theorem, and diagnose why Direct Fourier Reconstruction suffers from polar-to-Cartesian interpolation artifacts.',
    skimMinutes: 10,
    deepMinutes: 35,
    importance: 3,
    accent: 'cyan',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['math-foundations-inverse', 'algebraic-reconstruction-art'],
    sourceLectures: ['L2B'],
    status: 'stub',
  },
  skimBox: {
    bullets: [
      {
        text: '**Johann Radon (1917)** proved that any integrable 2D function $f(x,y)$ can be determined **exactly** from an infinite set of its definite line integrals $l_i = \\int_{-\\infty}^{\\infty} f(x(l), y(l))\\,dl$ (and approximated from a finite number $N_p$ of measurements).',
        sourceTag: '[L2B s5–s6]',
      },
      {
        text: 'To avoid counting identical lines twice, parallel rays are ordered via **Hessian normal form**: unit vector $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$ and perpendicular distance $s$ satisfy $\\vec{r} \\cdot \\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$ for $\\Theta \\in [0^\\circ, 180^\\circ]$ and $s \\in (-\\infty, \\infty)$.',
        sourceTag: '[L2B s7–s8, s18]',
      },
      {
        text: 'The **Radon transformation** $p(\\Theta, s) = \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy$ maps the 2D image into a 2D $(\\Theta, s)$ diagram called a **Sinogram**; each fixed-angle slice $p_\\Theta(s)$ is one **projection**, and a single off-center ball traces a sinusoidal curve.',
        sourceTag: '[L2B s8, s10–s16, s18]',
      },
      {
        text: 'The **Fourier-Slice Theorem** states that the **1D Fourier transform** $P(\\Theta, \\omega)$ of a projection $p(\\Theta, s)$ with respect to $s$ equals the **2D Fourier transform** $F(u, v)$ of $f(x, y)$ evaluated along the radial line through the origin at angle $\\Theta$: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$.',
        sourceTag: '[L2B s17–s23]',
      },
      {
        text: 'Collecting $P_\\Theta(w)$ across all $\\Theta \\in [0^\\circ, 180^\\circ]$ fills the entire 2D Fourier plane $F(u, v)$, suggesting **Direct Fourier Reconstruction** (1D FT of each projection $\\to$ place radially into $F(u, v)$ $\\to$ 2D inverse FFT).',
        sourceTag: '[L2B s22–s25]',
      },
      {
        text: '**Why Direct Fourier Reconstruction fails in practice**: radial polar sampling is very dense near the origin (low frequencies well sampled) but sparse in outer regions (high frequencies poorly sampled); converting polar data to a Cartesian grid for 2D FFT via simple interpolation causes **strong artifacts** (motivating analytical FBP or the Linogram method).',
        sourceTag: '[L2B s24, s26]',
      },
    ],
    mustRemember: [
      {
        text: 'Hessian normal form $x\\cos\\Theta + y\\sin\\Theta = s$ with $\\Theta \\in [0^\\circ, 180^\\circ]$ uniquely indexes every 2D line once and produces the sinogram $p(\\Theta, s)$.',
        sourceTag: '[L2B s7–s10, s18]',
      },
      {
        text: 'Fourier-Slice Theorem: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ — the 1D FT of a projection at angle $\\Theta$ is a radial slice at angle $\\Theta$ through the 2D FT of the object.',
        sourceTag: '[L2B s19, s23]',
      },
      {
        text: 'Direct Fourier Reconstruction suffers severe artifacts because 2D FFT requires Cartesian samples, forcing interpolation from polar radial lines where high frequencies are sparsely sampled.',
        sourceTag: '[L2B s24, s26]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-radon-theorem',
      topicId: 'radon-sinogram-fourier',
      name: 'Radon’s Discovery (1917)',
      definition:
        'Mathematical theorem proving an integrable 2D property distribution $f(x,y)$ is uniquely and exactly determined by an infinite set of line integrals across its domain.',
      prerequisiteIds: ['c-forward-vs-inverse-ill-posed'],
      sourceTags: ['[L2B s5–s6]'],
    },
    {
      id: 'c-hessian-normal-form',
      topicId: 'radon-sinogram-fourier',
      name: 'Hessian Normal Form & Radon Transform $p(\\Theta, s)$',
      germanTerm: 'Hessesche Normalform & Radon-Transformation',
      definition:
        'Ordering of all 2D lines without duplication using $\\vec{e}\\cdot\\vec{r} = x\\cos\\Theta + y\\sin\\Theta = s$ ($\\Theta \\in [0^\\circ, 180^\\circ]$), defining $p(\\Theta, s) = \\iint f(x,y)\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy$.',
      prerequisiteIds: ['c-radon-theorem'],
      sourceTags: ['[L2B s7–s10, s18]'],
    },
    {
      id: 'c-sinogram',
      topicId: 'radon-sinogram-fourier',
      name: 'Sinogram',
      germanTerm: 'Sinogramm',
      definition:
        '2D plot of all Radon line integrals $p(\\Theta, s)$ across projection angle $\\Theta \\in [0^\\circ, 180^\\circ]$ and detector offset $s$; named because an off-center point/ball traces a sinusoidal wave.',
      prerequisiteIds: ['c-hessian-normal-form'],
      sourceTags: ['[L2B s10–s16]'],
    },
    {
      id: 'c-fourier-slice-theorem',
      topicId: 'radon-sinogram-fourier',
      name: 'Fourier-Slice Theorem (Central Slice Theorem)',
      germanTerm: 'Fourier-Scheiben-Theorem',
      definition:
        'The 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$ equals the 2D Fourier transform $F(u, v)$ of $f(x, y)$ along the radial line $(u, v) = (\\omega\\cos\\Theta, \\omega\\sin\\Theta)$.',
      prerequisiteIds: ['c-hessian-normal-form', 'c-fourier-transform-1d-2d'],
      sourceTags: ['[L2B s17–s23]'],
    },
    {
      id: 'c-direct-fourier-reconstruction',
      topicId: 'radon-sinogram-fourier',
      name: 'Direct Fourier Reconstruction & Polar Sampling Problem',
      definition:
        'Method placing 1D FTs of projections radially into $F(u,v)$ followed by a 2D IFFT; fails with simple interpolation because polar lines densely pack low frequencies near the origin and under-sample high frequencies in outer regions (addressed by analytical FBP or the Linogram method).',
      prerequisiteIds: ['c-fourier-slice-theorem'],
      sourceTags: ['[L2B s24–s26]'],
    },
  ],
  quiz: [
    {
      id: 'q-radon-1',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      prompt:
        'Why is the Hessian normal form $\\vec{e} \\cdot \\vec{r} = x\\cos\\Theta + y\\sin\\Theta = s$ with $\\Theta \\in [0^\\circ, 180^\\circ]$ used to construct the Radon transform?',
      options: [
        'It guarantees every distinct straight line in the 2D plane is indexed cleanly and counted only once',
        'It eliminates the need to measure X-ray attenuation beyond 90 degrees',
        'It transforms curved fan rays into Cartesian pixels without interpolation',
        'It forces every projection $p_\\Theta(s)$ to be symmetric around $s = 0$',
      ],
      correctIndex: 0,
      explanation:
        'Slide [L2B s7] explains that integrating along arbitrary lines repeats identical paths; Hessian normal form orders all parallel rays at each fixed $\\Theta \\in [0^\\circ, 180^\\circ]$ so each line integral is taken once.',
      sourceTag: '[L2B s7–s8]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-radon-2',
      topicId: 'radon-sinogram-fourier',
      type: 'fill-term',
      prompt:
        'What curve shape does a single off-center circular ball trace in the $p(\\Theta, s)$ diagram (giving the diagram its name)?',
      acceptedAnswers: ['sinusoid', 'sine wave', 'sine curve', 'sinusoidal', 'sinusoidal curve', 'sine'],
      hint: 'Shown on Lecture 2 Part 2 slide 14 ("Plot the Sinogram of a ball")',
      explanation:
        'Because the projected offset obeys $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$, a single off-center ball traces a sinusoidal curve, giving the **Sinogram** its name.',
      sourceTag: '[L2B s10, s14]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-radon-3',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      prompt:
        'According to the Fourier-Slice Theorem, what does the 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$ equal?',
      options: [
        'The 2D Fourier transform $F(u, v)$ evaluated on the radial line $u = \\omega\\cos\\Theta, v = \\omega\\sin\\Theta$',
        'The 2D spatial attenuation image $f(x, y)$ rotated by angle $\\Theta$',
        'The inverse Radon transform evaluated at $s = 0$',
        'A horizontal Cartesian row of $F(u, v)$ shifted to $v = \\Theta$',
      ],
      correctIndex: 0,
      explanation:
        'Proved via the Dirac delta integral on [L2B s18–s19]: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$, i.e. a radial line through the origin of 2D Fourier space at angle $\\Theta$.',
      sourceTag: '[L2B s18–s23]',
      bloomLevel: 'Remember',
    },
    {
      id: 'q-radon-4',
      topicId: 'radon-sinogram-fourier',
      type: 'order-steps',
      prompt: 'Order the 5 steps of Direct Fourier Reconstruction ("Solution 1") from Lecture 2 Part 2 slide 24.',
      correctOrder: [
        'Acquire all projections p_Θ(s) for Θ ∈ [0°, 180°]',
        'Calculate all 1D Fourier transforms P_Θ(w)',
        'Place P_Θ(w) radially into F(u, v) at u = w cos Θ, v = w sin Θ',
        'Convert/interpolate polar F(u, v) to Cartesian and compute inverse 2D FT',
        'Obtain the reconstructed object distribution f(x, y)',
      ],
      explanation:
        'Slide [L2B s24] lays out this exact 5-step sequence and then highlights why polar-to-Cartesian conversion introduces strong artifacts.',
      sourceTag: '[L2B s24]',
      bloomLevel: 'Understand',
    },
    {
      id: 'q-radon-5',
      topicId: 'radon-sinogram-fourier',
      type: 'true-false',
      prompt:
        'True or False: In Direct Fourier Reconstruction, polar radial lines sample high spatial frequencies densely and low spatial frequencies sparsely.',
      correctAnswer: false,
      justificationKey:
        'The exact opposite is true: radial lines converge at the origin, so low frequencies near the origin are very densely sampled while outer high-frequency regions are sparsely sampled.',
      explanation:
        'False. Slide [L2B s26] emphasizes that data points are very frequent close to the origin (low frequencies well defined) and become very rare in outer regions (high frequencies poorly sampled).',
      sourceTag: '[L2B s26]',
      bloomLevel: 'Analyze',
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L2B s19]',
      issue:
        'In the general proof of the Fourier-Slice Theorem, line 4 prints an extraneous $\\omega$ in the 2D Fourier transform definition $F(u,v) = \\iint f(x,y)e^{-2\\pi i \\omega(ux+vy)}\\,dx\\,dy$; the very next line writes the correct exponent $e^{-2\\pi i(ux+vy)}$.',
    },
  ],
};
