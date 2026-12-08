import type { FormulaEntry } from '../types/study';

/**
 * Verbatim equations copied from the 8 verified readable OvGU Magdeburg CT PDFs,
 * formatted in LaTeX for locally bundled KaTeX rendering.
 */
export const FORMULA_ENTRIES: FormulaEntry[] = [
  {
    id: 'f-em-wave-energy',
    name: 'X-Ray Wave & Photon Energy Relations',
    expression: 'c = \\lambda \\cdot f, \\qquad E = h \\cdot f',
    variables: [
      { symbol: 'c', meaning: 'Speed of light in vacuum' },
      { symbol: '\\lambda', meaning: 'X-ray wavelength', unit: '3×10⁻⁸ to 3×10⁻¹¹ m' },
      { symbol: 'f', meaning: 'X-ray frequency', unit: '10⁵ to 10¹⁰ GHz' },
      { symbol: 'h', meaning: 'Planck’s constant', unit: '4.136×10⁻²¹ MeV·s' },
      {
        symbol: 'E',
        meaning: 'Photon energy (medical imaging 20–150 keV; 1 eV = 1.602×10⁻¹⁹ J)',
        unit: 'keV',
      },
    ],
    whenUsed:
      'Converting between X-ray wavelength, frequency, and photon energy when classifying diagnostic soft (~15–60 keV) vs. hard (~60–150 keV) X-ray beams.',
    examTakeaway:
      'Higher frequency means shorter wavelength and higher photon energy — distinguishing soft (~15–60 keV) from hard (~60–150 keV) diagnostic X-rays.',
    topicId: 'xray-physics-scatter',
    sourceTag: '[L1 s16]',
  },
  {
    id: 'f-lambert-beer-diff',
    name: 'Differential Attenuation Law',
    expression: 'dI = -\\mu \\cdot I \\cdot dx',
    variables: [
      { symbol: 'dI', meaning: 'Infinitesimal change in beam intensity over thickness $dx$' },
      { symbol: 'I', meaning: 'Local X-ray intensity entering the thin slab' },
      { symbol: '\\mu', meaning: 'Linear attenuation coefficient', unit: 'cm⁻¹' },
      { symbol: 'dx', meaning: 'Infinitesimal slab thickness along the ray path', unit: 'cm' },
    ],
    whenUsed:
      'Deriving the exponential Lambert-Beer law from first principles by integrating intensity loss across thin slabs $dx$.',
    examTakeaway:
      'Each thin layer removes a constant *fraction* $\\mu\\,dx$ of the remaining intensity, which integrates directly to exponential decay $I(x) = I_0 e^{-\\mu x}$.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s21 · T3 p1]',
  },
  {
    id: 'f-lambert-beer',
    name: 'Lambert-Beer Law (Homogeneous & Inhomogeneous)',
    expression:
      'I(E_n) = I_0(E_n)\\, e^{-\\int_{0}^{D} \\mu(E_n, x)\\,dx} \\qquad (\\text{constant } \\mu:\\; I_e = I_0 e^{-\\mu x_e})',
    variables: [
      { symbol: 'I_0(E_n)', meaning: 'Incident X-ray intensity at photon energy $E_n$' },
      { symbol: 'I(E_n)', meaning: 'Transmitted intensity leaving thickness $D$' },
      {
        symbol: '\\mu(x, E, \\rho, Z)',
        meaning:
          'Linear attenuation coefficient (depends on position, energy, density, atomic number)',
        unit: 'cm⁻¹',
      },
      { symbol: 'D', meaning: 'Path length through the object', unit: 'cm' },
    ],
    whenUsed:
      'Computing transmitted X-ray intensity through single-material slabs or heterogeneous patient cross-sections (forward model of CT).',
    examTakeaway:
      'Attenuation decays exponentially with integrated $\\mu$; taking $-\\ln(I/I_0)$ converts it into a linear line integral usable by ART and FBP.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s21 · L2B s3 · T3 p1]',
  },
  {
    id: 'f-tau-alpha-eps',
    name: 'Transmission, Absorptance & Extinction',
    expression:
      '\\tau = \\frac{I(E)}{I_0(E)}, \\qquad \\alpha = 1 - \\tau, \\qquad \\varepsilon = -\\ln\\!\\left(\\frac{I(E)}{I_0(E)}\\right) = \\int_{0}^{D} \\mu(E, x)\\,dx',
    variables: [
      { symbol: '\\tau', meaning: 'Transmission ratio (note: symbol reused for Photo-Effect on L1 s23)' },
      { symbol: '\\alpha', meaning: 'Absorptance (removed fraction)' },
      { symbol: '\\varepsilon', meaning: 'Extinction (also called projection $p$ in reconstruction)' },
    ],
    whenUsed:
      'Pre-processing raw detector intensities $I$ relative to air reference $I_0$ before feeding linearized projections into ART or FBP.',
    examTakeaway:
      'Extinction $\\varepsilon$ is the linearized measurement that enters every CT reconstruction equation $A\\mu = \\varepsilon$ and Radon transform $p(\\Theta, s)$.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s22 · L2A s5]',
  },
  {
    id: 'f-water-mu',
    name: 'Linear Attenuation Decomposition in Water',
    expression: '\\mu = \\tau + \\sigma',
    variables: [
      { symbol: '\\mu', meaning: 'Total linear attenuation coefficient', unit: 'cm⁻¹' },
      { symbol: '\\tau', meaning: 'Photoelectric absorption component (dominates at low keV)' },
      { symbol: '\\sigma', meaning: 'Compton scattering component (dominates in water above ~30 keV)' },
    ],
    whenUsed:
      'Explaining how total attenuation in soft tissue / water splits between photoelectric absorption and Compton scatter across diagnostic CT energies.',
    examTakeaway:
      'At diagnostic CT energies in soft tissue/water, Compton scattering dominates over the photoelectric effect; pair production only starts above 1.022 MeV.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s23 · N1 p3]',
  },
  {
    id: 'f-hounsfield',
    name: 'Hounsfield Scale (Relative Attenuation)',
    expression: '\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}} \\cdot 1000',
    variables: [
      { symbol: '\\mu_{\\text{rel}}', meaning: 'CT number in Hounsfield Units', unit: 'HU' },
      { symbol: '\\mu', meaning: 'Linear attenuation coefficient of the tissue voxel', unit: 'cm⁻¹' },
      { symbol: '\\mu_{\\text{Water}}', meaning: 'Reference attenuation coefficient of water ($0\\text{ HU}$)', unit: 'cm⁻¹' },
    ],
    whenUsed:
      'Standardizing reconstructed linear attenuation values $\\mu$ into scanner-independent CT numbers for clinical reading and windowing.',
    examTakeaway:
      'Water anchors $0\\text{ HU}$ (body is ~60% water), Air ($\\mu \\approx 0$) yields $-1000\\text{ HU}$, and subtle soft-tissue differences ($+20$ to $+70\\text{ HU}$) are revealed via windowing.',
    topicId: 'hounsfield-windowing',
    sourceTag: '[L1 s27–s29]',
  },
  {
    id: 'f-l2-inner-adjoint',
    name: '$L^2$ Inner Product, Norm & Adjoint Operator',
    expression:
      '\\langle f, g\\rangle_{L^2} = \\int f(x)\\overline{g(x)}\\,dx, \\qquad \\langle \\mathcal{A}u, v\\rangle = \\langle u, \\mathcal{A}^*v\\rangle',
    variables: [
      { symbol: '\\langle f, g\\rangle_{L^2}', meaning: 'Inner product on square-integrable function space $L^2$' },
      { symbol: '\\mathcal{A}', meaning: 'Linear forward operator (e.g., Radon transform)' },
      { symbol: '\\mathcal{A}^*', meaning: 'Adjoint operator (e.g., Backprojection; $A^T$ for real matrices)' },
    ],
    whenUsed:
      'Checking linearity, measuring signal energy/errors $\\|u\\|_2$, and deriving the adjoint operator in functional-analysis inverse problems.',
    examTakeaway:
      'Backprojection is the *adjoint* $\\mathcal{R}^*$ of the Radon transform, NOT its exact inverse $\\mathcal{R}^{-1}$ — that is why unfiltered backprojection blurs by $1/r$.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p1 · T2 p2]',
  },
  {
    id: 'f-fourier-pairs-scaling',
    name: '1D Fourier Transform, Scaling & Tutorial 1 Reference Pairs',
    expression:
      '\\mathcal{F}\\{f(ax)\\}(\\omega) = \\frac{1}{|a|}\\hat{f}\\!\\left(\\frac{\\omega}{a}\\right), \\quad \\mathcal{F}\\{e^{-a|x|}\\}(\\omega) = \\frac{2a}{a^2 + \\omega^2}, \\quad \\mathcal{F}\\{\\delta\\}(\\omega) = 1',
    variables: [
      { symbol: 'a > 0', meaning: 'Spatial scaling or exponential decay parameter' },
      { symbol: '\\omega', meaning: 'Angular spatial frequency (Tutorial 1 convention $e^{-i\\omega x}$)' },
      { symbol: '\\delta(x)', meaning: 'Dirac delta impulse distribution' },
    ],
    whenUsed:
      'Analyzing spatial-vs-frequency width trade-offs (narrow in space = wide in frequency) and evaluating analytical transforms in Tutorial 1 and FBP filter derivations.',
    examTakeaway:
      'Compressing a feature in space ($|a|>1$) stretches its spectrum in frequency; an infinitely sharp impulse $\\delta(x)$ has flat constant spectrum $1$ across all frequencies.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p2]',
  },
  {
    id: 'f-convolution-theorem',
    name: 'Convolution & Convolution Theorem',
    expression:
      '(f * g)(x) = \\int_{-\\infty}^{\\infty} f(t)\\,g(x - t)\\,dt, \\qquad \\mathcal{F}\\{f * g\\} = \\mathcal{F}\\{f\\} \\cdot \\mathcal{F}\\{g\\}',
    variables: [
      { symbol: 'f * g', meaning: 'Spatial convolution of $f$ and $g$' },
      { symbol: '\\mathcal{F}\\{\\cdot\\}', meaning: 'Fourier transform operator' },
    ],
    whenUsed:
      'Switching between spatial convolution and Fourier-domain multiplication when deriving or implementing Filtered Backprojection.',
    examTakeaway:
      'Allows FBP filtering to be performed identically either as spatial convolution $p_\\Theta * h$ or as Fourier-domain multiplication $P_\\Theta(w)\\cdot H(w)$.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p2 · L2B s32]',
  },
  {
    id: 'f-midpoint-rule',
    name: 'Composite Midpoint Quadrature Rule',
    expression:
      'Q_n(f) = h \\sum_{k=0}^{n-1} f\\!\\left(a + \\left(k + \\tfrac{1}{2}\\right)h\\right), \\qquad h = \\frac{b - a}{n}',
    variables: [
      { symbol: 'Q_n(f)', meaning: 'Numerical approximation to $\\int_a^b f(x)\\,dx$' },
      { symbol: 'n', meaning: 'Number of equal subintervals' },
      { symbol: 'h', meaning: 'Subinterval step width $(b-a)/n$' },
    ],
    whenUsed:
      'Numerically approximating continuous integrals (such as Radon line integrals and the outer backprojection integral over $\\Theta$) on a discrete computer grid.',
    examTakeaway:
      'Midpoint evaluation cancels first-order linear slope errors on each interval, converging at $O(h^2)$ — much faster than left/right Riemann sums ($O(h)$).',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p3]',
  },
  {
    id: 'f-least-squares',
    name: 'Discrete Least-Squares Formulation',
    expression: '\\min_{u} \\|Au - f\\|_2^2 \\qquad \\Longleftrightarrow \\qquad A^T A u = A^T f',
    variables: [
      { symbol: 'A', meaning: 'Discrete forward system matrix' },
      { symbol: 'u', meaning: 'Unknown image / attenuation vector' },
      { symbol: 'f', meaning: 'Measured (possibly noisy) projection data vector' },
    ],
    whenUsed:
      'Finding the closest stable approximation when an overdetermined or noisy measurement system $Au = f$ has no exact solution.',
    examTakeaway:
      'Minimizes squared data discrepancy when measurements contain noise; when $A$ is ill-conditioned, small noise in $f$ still requires regularization or early-stopped iteration.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T2 p5]',
  },
  {
    id: 'f-art-system',
    name: 'Discrete Algebraic Projection System',
    expression: '\\mathbf{p} = A\\boldsymbol{\\mu} \\qquad \\Longleftrightarrow \\qquad p_k = \\sum_{j=1}^{N} d_{kj}\\,\\mu_j',
    variables: [
      { symbol: 'p_k', meaning: 'Measured linearized projection (extinction) along ray $k$' },
      { symbol: 'd_{kj}', meaning: 'Path length (or overlap weight) of ray $k$ through voxel $j$' },
      { symbol: '\\mu_j', meaning: 'Unknown linear attenuation coefficient of voxel $j$' },
    ],
    whenUsed:
      'Formulating CT reconstruction on a discrete voxel grid as a sparse linear system suitable for iterative solvers (ART / Kaczmarz).',
    examTakeaway:
      'Each ray equation touches only the few voxels along that beam, making system matrix $A$ overwhelmingly sparse (~99% zeros for $512\\times 512$).',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s5–s10 · T3 p2]',
  },
  {
    id: 'f-art-memory',
    name: 'Dense ART Matrix Memory Requirement (512 × 512)',
    expression:
      '\\text{Memory}(A) = 512^4 \\times 8\\text{ Byte} = (2^9)^4 \\cdot 2^3\\text{ Byte} = 2^{39}\\text{ Byte} = 512\\text{ GB}',
    variables: [
      {
        symbol: '512^2',
        meaning: 'Number of pixels/voxels ($\\approx 1/4\\text{ million}$), also rows and columns of square $A$',
      },
      { symbol: '512^4', meaning: 'Total scalar entries in a dense system matrix $A$' },
    ],
    whenUsed:
      'Justifying on exams why direct matrix inversion $\\boldsymbol{\\mu} = A^{-1}\\mathbf{p}$ is computationally impractical for clinical CT slices.',
    examTakeaway:
      'Proves quantitatively why direct inversion $\\mu = A^{-1}\\varepsilon$ is infeasible and why sparse storage plus iterative solvers (ART) are mandatory.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s11]',
  },
  {
    id: 'f-art-update',
    name: 'Complete ART (Kaczmarz) Iterative Update Formula',
    expression:
      '\\boldsymbol{\\mu}_k^{i+1} = \\boldsymbol{\\mu}_k^i + \\frac{P_k - p_k^i}{\\mathbf{d}_k^2}\\mathbf{d}_k = \\boldsymbol{\\mu}_k^i + \\frac{P_k - \\sum_{j=1}^{N} d_{kj}\\mu_{kj}^i}{\\sum_{j=1}^{N} d_{kj}^2}\\mathbf{d}_k',
    variables: [
      { symbol: 'P_k', meaning: 'Real measured projection (extinction) for ray $k$' },
      { symbol: 'p_k^i', meaning: 'Current forward projection $\\sum_{j=1}^N d_{kj}\\mu_{kj}^i$' },
      { symbol: 'd_{kj}', meaning: 'Crossing length (or overlap area) of ray $k$ in voxel $j$' },
      {
        symbol: '\\mathbf{d}_k^2',
        meaning: 'Squared Euclidean norm $\\sum_{j=1}^N d_{kj}^2$ (required so $\\sum_i d_{ki}\\delta_{ki} = \\delta_k$)',
      },
    ],
    whenUsed:
      'Iteratively correcting voxel estimates ray-by-ray (10–50 sweeps) in Algebraic Reconstruction Technique, including non-unit oblique path lengths $d_{kj} \\neq 1$.',
    examTakeaway:
      'Dividing by $\\sum d_{kj}^2$ instead of $\\sum d_{kj}$ ensures the weighted ray-length sum matches the projection discrepancy $\\delta_k$ when $d_{ki} \\neq 1$. (Slide L2A s25 prints typo $\\mu_k^{i+i}$.)',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s23–s25 · N2 p4]',
  },
  {
    id: 'f-radon-transform',
    name: 'Radon Transform in Hessian Normal Form (Dirac Delta Form)',
    expression:
      'p(\\Theta, s) = \\int_{\\vec{r}\\,|\\,\\vec{r}\\cdot\\vec{e}=s} f(x,y)\\,d\\vec{r} = \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy',
    variables: [
      {
        symbol: '\\Theta',
        meaning: 'Angle between x-axis and normal vector $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$',
        unit: '[0°, 180°]',
      },
      { symbol: 's', meaning: 'Signed perpendicular distance from origin along $\\vec{e}$' },
      { symbol: 'p(\\Theta, s)', meaning: '2D Radon transform (Sinogram)' },
    ],
    whenUsed:
      'Mathematically representing all parallel-beam line integrals (the Sinogram) and setting up the proof of the Fourier-Slice Theorem.',
    examTakeaway:
      'Hessian normal form guarantees every straight line in 2D is integrated exactly once, and the delta form directly unlocks the general proof of the Fourier-Slice Theorem.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s7–s8, s18]',
  },
  {
    id: 'f-fourier-slice',
    name: 'Fourier-Slice Theorem',
    expression:
      'P(\\Theta, \\omega) = \\left.\\iint_{-\\infty}^{\\infty} f(x,y)\\,e^{-2\\pi i(ux + vy)}\\,dx\\,dy\\right|_{u = \\omega\\cos\\Theta,\\; v = \\omega\\sin\\Theta} = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)',
    variables: [
      { symbol: 'P(\\Theta, \\omega)', meaning: '1D Fourier transform of projection $p(\\Theta, s)$ with respect to $s$' },
      { symbol: 'F(u, v)', meaning: '2D Fourier transform of the object slice $f(x, y)$' },
      { symbol: '\\omega', meaning: '1D radial spatial frequency (also written $w$)' },
    ],
    whenUsed:
      'Connecting measured 1D projection spectra to the 2D Fourier transform of the unknown object — the theoretical bridge to both Direct Fourier Reconstruction and FBP.',
    examTakeaway:
      'Each 1D projection spectrum fills one radial line at angle $\\Theta$ through the origin of 2D Fourier space; all $\\Theta \\in [0^\\circ, 180^\\circ]$ fill the entire plane.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s19, s23]',
  },
  {
    id: 'f-polar-jacobian',
    name: '2D Inverse Fourier Transform in Polar Coordinates (Origin of $|w|$)',
    expression:
      'f(x,y) = \\int_{0}^{\\pi}\\!\\int_{-\\infty}^{\\infty} F(w\\cos\\Theta, w\\sin\\Theta)\\,e^{2\\pi i w(x\\cos\\Theta + y\\sin\\Theta)}\\,|w|\\,dw\\,d\\Theta',
    variables: [
      { symbol: 'du\\,dv = |w|\\,dw\\,d\\Theta', meaning: 'Polar-coordinate area element (Jacobian determinant $|w|$ after folding $[0,2\\pi]\\times[0,\\infty)$ onto $[0,\\pi]\\times(-\\infty,\\infty)$)' },
      { symbol: 'x\\cos\\Theta + y\\sin\\Theta', meaning: 'Detector offset $s$ corresponding to image point $(x,y)$ at angle $\\Theta$' },
    ],
    whenUsed:
      'Deriving Filtered Backprojection analytically from the 2D Inverse Fourier Transform without needing Cartesian interpolation in Fourier space.',
    examTakeaway:
      'The ramp filter $|w|$ is NOT an ad-hoc sharpening trick — it arises directly from the polar Jacobian $du\\,dv = w\\,dw\\,d\\Theta$ compensating for dense low-frequency spokes near the origin.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s31–s33]',
  },
  {
    id: 'f-fbp-continuous-discrete',
    name: 'Filtered Backprojection (Continuous & Discrete Computer Implementation)',
    expression:
      'f(x,y) = \\int_{0}^{\\pi} \\mathcal{F}^{-1}\\!\\left[P_{\\Theta}(w)|w|\\right] d\\Theta = \\int_{0}^{\\pi} \\tilde{p}_{\\Theta}(x\\cos\\Theta + y\\sin\\Theta)\\,d\\Theta \\approx \\frac{\\pi}{M}\\sum_{i=1}^{M} \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)',
    variables: [
      { symbol: '|w|', meaning: 'Ramp filter arising from polar Jacobian $du\\,dv = w\\,dw\\,d\\Theta$' },
      { symbol: '\\tilde{p}_{\\Theta}(s)', meaning: 'Filtered projection $(p_\\Theta * h)(s)$' },
      { symbol: 'M', meaning: 'Number of discrete projection angles ($\\pi/M \\approx d\\Theta$)' },
    ],
    whenUsed:
      'Reconstructing clinical CT slices rapidly in two steps: 1D filtering of every projection followed by angle-by-angle backprojection.',
    examTakeaway:
      'Solves the inverse 2D FT analytically without 2D Fourier interpolation; negative filter side-lobes cancel the $1/r$ point image function blur.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s31–s34, s37]',
  },
  {
    id: 'f-ramp-regularization',
    name: 'Regularized Ideal Ramp Filter Limit (Distribution Theory)',
    expression:
      'h(s) = \\lim_{\\varepsilon \\to 0} \\int_{-\\infty}^{\\infty} |w|\\,e^{-\\varepsilon |w|}\\,e^{2\\pi i w s}\\,dw',
    variables: [
      { symbol: 'h(s)', meaning: 'Spatial-domain ideal FBP convolution kernel $\\mathcal{F}^{-1}\\{|w|\\}$' },
      { symbol: '\\varepsilon > 0', meaning: 'Exponential damping factor making the integral converge before taking $\\varepsilon \\to 0$' },
    ],
    whenUsed:
      'Explaining why the unbounded ideal ramp $|w|$ is not integrable in $L^1$ and must be band-limited in practical discrete CT reconstruction.',
    examTakeaway:
      'Because $|w|$ grows without bound as $|w| \\to \\infty$, the pure ramp cannot be computed directly and would infinitely amplify high-frequency noise unless cut off at $w_{\\max}$.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s45]',
  },
  {
    id: 'f-sampling-theorem',
    name: 'Detector Sampling Theorem (Nyquist Cutoff)',
    expression: 'w_{\\max} = \\frac{1}{2\\Delta S}',
    variables: [
      { symbol: 'w_{\\max}', meaning: 'Maximum measurable spatial frequency in projection $p_\\Theta(s)$' },
      { symbol: '\\Delta S', meaning: 'Detector pixel spacing (also written $a$ in kernel formulas)' },
    ],
    whenUsed:
      'Setting the maximum cutoff frequency of FBP reconstruction filters and diagnosing aliasing / Moiré artifacts caused by undersampling.',
    examTakeaway:
      'Frequencies above $w_{\\max}$ (from noise or anti-scattering-rasters) cause aliasing (unexpected high noise, Moiré patterns) and justify cutting off $|w|$ at $w_{\\max}$.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s47]',
  },
  {
    id: 'f-ram-lak-shepp-logan',
    name: 'Ram-Lak & Shepp–Logan Band-Limited Filter Kernels',
    expression:
      'H_{\\text{RL}}(|w|) = |w|\\cdot\\operatorname{rect}(2aw), \\qquad H_{\\text{SL}}(|w|) = |w|\\cdot\\left|\\frac{\\sin\\pi wa}{\\pi wa}\\right|\\operatorname{rect}(2aw)',
    variables: [
      { symbol: 'a', meaning: 'Detector sampling interval ($f_{\\max} = 1/(2a)$)' },
      {
        symbol: 'h_{\\text{RL}}(k)',
        meaning: '$\\frac{1}{4a^2}$ ($k=0$), $0$ ($k$ even), $-\\frac{1}{\\pi^2 a^2 k^2}$ ($k$ odd)',
      },
      { symbol: 'h_{\\text{SL}}(k)', meaning: '$-\\frac{2}{\\pi^2 a^2}\\frac{1}{4k^2 - 1}$ for all integer $k$' },
    ],
    whenUsed:
      'Choosing a discrete FBP reconstruction kernel to balance spatial sharpness (Ram-Lak) against high-frequency noise suppression (Shepp–Logan).',
    examTakeaway:
      'Ram-Lak cuts off $|w|$ abruptly (sharpest edges, strongest high-frequency noise); Shepp–Logan adds a sinc low-pass roll-off to suppress noise amplification.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s46, s49–s50]',
  },
];
