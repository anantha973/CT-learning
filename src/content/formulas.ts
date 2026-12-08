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
      { symbol: 'E', meaning: 'Photon energy (medical imaging 20–150 keV; 1 eV = 1.602×10⁻¹⁹ J)', unit: 'keV' },
    ],
    examTakeaway:
      'Higher frequency means shorter wavelength and higher photon energy — distinguishing soft (~15–60 keV) from hard (~60–150 keV) diagnostic X-rays.',
    topicId: 'xray-physics-scatter',
    sourceTag: '[L1 s16]',
  },
  {
    id: 'f-lambert-beer',
    name: 'Lambert-Beer Law (Homogeneous & Inhomogeneous)',
    expression: 'I(E_n) = I_0(E_n)\\, e^{-\\int_{0}^{D} \\mu(E_n, x)\\,dx} \\qquad (\\text{constant } \\mu:\\; I_e = I_0 e^{-\\mu x_e})',
    variables: [
      { symbol: 'I_0(E_n)', meaning: 'Incident X-ray intensity at photon energy $E_n$' },
      { symbol: 'I(E_n)', meaning: 'Transmitted intensity leaving thickness $D$' },
      { symbol: '\\mu(x, E, \\rho, Z)', meaning: 'Linear attenuation coefficient (depends on position, energy, density, atomic number)', unit: 'cm⁻¹' },
      { symbol: 'D', meaning: 'Path length through the object', unit: 'cm' },
    ],
    examTakeaway:
      'Attenuation decays exponentially with integrated $\\mu$; taking $-\\ln(I/I_0)$ converts it into a linear line integral usable by ART and FBP.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s21 · L2B s3 · T3 p1]',
  },
  {
    id: 'f-tau-alpha-eps',
    name: 'Transmission, Absorptance & Extinction',
    expression: '\\tau = \\frac{I(E)}{I_0(E)}, \\qquad \\alpha = 1 - \\tau, \\qquad \\varepsilon = -\\ln\\!\\left(\\frac{I(E)}{I_0(E)}\\right) = \\int_{0}^{D} \\mu(E, x)\\,dx',
    variables: [
      { symbol: '\\tau', meaning: 'Transmission ratio (note: symbol reused for Photo-Effect on L1 s23)' },
      { symbol: '\\alpha', meaning: 'Absorptance (removed fraction)' },
      { symbol: '\\varepsilon', meaning: 'Extinction (also called projection $p$ in reconstruction)' },
    ],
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
    examTakeaway:
      'Water anchors $0\\text{ HU}$ (body is ~60% water), Air ($\\mu \\approx 0$) yields $-1000\\text{ HU}$, and subtle soft-tissue differences ($+20$ to $+70\\text{ HU}$) are revealed via windowing.',
    topicId: 'hounsfield-windowing',
    sourceTag: '[L1 s27–s29]',
  },
  {
    id: 'f-convolution-theorem',
    name: 'Convolution & Convolution Theorem',
    expression: '(f * g)(x) = \\int_{-\\infty}^{\\infty} f(t)\\,g(x - t)\\,dt, \\qquad \\mathcal{F}\\{f * g\\} = \\mathcal{F}\\{f\\} \\cdot \\mathcal{F}\\{g\\}',
    variables: [
      { symbol: 'f * g', meaning: 'Spatial convolution of $f$ and $g$' },
      { symbol: '\\mathcal{F}\\{\\cdot\\}', meaning: 'Fourier transform operator' },
    ],
    examTakeaway:
      'Allows FBP filtering to be performed identically either as spatial convolution $p_\\Theta * h$ or as Fourier-domain multiplication $P_\\Theta(w)\\cdot H(w)$.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p3 · L2B s32]',
  },
  {
    id: 'f-art-memory',
    name: 'Dense ART Matrix Memory Requirement (512 × 512)',
    expression: '\\text{Memory}(A) = 512^4 \\times 8\\text{ Byte} = (2^9)^4 \\cdot 2^3\\text{ Byte} = 2^{39}\\text{ Byte} = 512\\text{ GB}',
    variables: [
      { symbol: '512^2', meaning: 'Number of pixels/voxels ($\\approx 1/4\\text{ million}$), also rows and columns of square $A$' },
      { symbol: '512^4', meaning: 'Total scalar entries in a dense system matrix $A$' },
    ],
    examTakeaway:
      'Proves quantitatively why direct inversion $\\mu = A^{-1}\\varepsilon$ is infeasible and why sparse storage plus iterative solvers (ART) are mandatory.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s11]',
  },
  {
    id: 'f-art-update',
    name: 'Complete ART (Kaczmarz) Iterative Update Formula',
    expression: '\\boldsymbol{\\mu}_k^{i+1} = \\boldsymbol{\\mu}_k^i + \\frac{P_k - p_k^i}{\\mathbf{d}_k^2}\\mathbf{d}_k = \\boldsymbol{\\mu}_k^i + \\frac{P_k - \\sum_{j=1}^{N} d_{kj}\\mu_{kj}^i}{\\sum_{j=1}^{N} d_{kj}^2}\\mathbf{d}_k',
    variables: [
      { symbol: 'P_k', meaning: 'Real measured projection (extinction) for ray $k$' },
      { symbol: 'p_k^i', meaning: 'Current forward projection $\\sum_{j=1}^N d_{kj}\\mu_{kj}^i$' },
      { symbol: 'd_{kj}', meaning: 'Crossing length (or overlap area) of ray $k$ in voxel $j$' },
      { symbol: '\\mathbf{d}_k^2', meaning: 'Squared Euclidean norm $\\sum_{j=1}^N d_{kj}^2$ (required so $\\sum_i d_{ki}\\delta_{ki} = \\delta_k$)' },
    ],
    examTakeaway:
      'Dividing by $\\sum d_{kj}^2$ instead of $\\sum d_{kj}$ ensures the weighted ray-length sum matches the projection discrepancy $\\delta_k$ when $d_{ki} \\neq 1$. (Slide L2A s25 prints typo $\\mu_k^{i+i}$.)',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s23–s25 · N2 p4]',
  },
  {
    id: 'f-radon-transform',
    name: 'Radon Transform in Hessian Normal Form (Dirac Delta Form)',
    expression: 'p(\\Theta, s) = \\int_{\\vec{r}\\,|\\,\\vec{r}\\cdot\\vec{e}=s} f(x,y)\\,d\\vec{r} = \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy',
    variables: [
      { symbol: '\\Theta', meaning: 'Angle between x-axis and normal vector $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$', unit: '[0°, 180°]' },
      { symbol: 's', meaning: 'Signed perpendicular distance from origin along $\\vec{e}$' },
      { symbol: 'p(\\Theta, s)', meaning: '2D Radon transform (Sinogram)' },
    ],
    examTakeaway:
      'Hessian normal form guarantees every straight line in 2D is integrated exactly once, and the delta form directly unlocks the general proof of the Fourier-Slice Theorem.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s7–s8, s18]',
  },
  {
    id: 'f-fourier-slice',
    name: 'Fourier-Slice Theorem',
    expression: 'P(\\Theta, \\omega) = \\left.\\iint_{-\\infty}^{\\infty} f(x,y)\\,e^{-2\\pi i(ux + vy)}\\,dx\\,dy\\right|_{u = \\omega\\cos\\Theta,\\; v = \\omega\\sin\\Theta} = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)',
    variables: [
      { symbol: 'P(\\Theta, \\omega)', meaning: '1D Fourier transform of projection $p(\\Theta, s)$ with respect to $s$' },
      { symbol: 'F(u, v)', meaning: '2D Fourier transform of the object slice $f(x, y)$' },
      { symbol: '\\omega', meaning: '1D radial spatial frequency (also written $w$)' },
    ],
    examTakeaway:
      'Each 1D projection spectrum fills one radial line at angle $\\Theta$ through the origin of 2D Fourier space; all $\\Theta \\in [0^\\circ, 180^\\circ]$ fill the entire plane.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s19, s23]',
  },
  {
    id: 'f-fbp-continuous-discrete',
    name: 'Filtered Backprojection (Continuous & Discrete Computer Implementation)',
    expression: 'f(x,y) = \\int_{0}^{\\pi} \\mathcal{F}^{-1}\\!\\left[P_{\\Theta}(w)|w|\\right] d\\Theta = \\int_{0}^{\\pi} \\tilde{p}_{\\Theta}(x\\cos\\Theta + y\\sin\\Theta)\\,d\\Theta \\approx \\frac{\\pi}{M}\\sum_{i=1}^{M} \\tilde{p}_{\\Theta_i}(x\\cos\\Theta_i + y\\sin\\Theta_i)',
    variables: [
      { symbol: '|w|', meaning: 'Ramp filter arising from polar Jacobian $du\\,dv = w\\,dw\\,d\\Theta$' },
      { symbol: '\\tilde{p}_{\\Theta}(s)', meaning: 'Filtered projection $(p_\\Theta * h)(s)$' },
      { symbol: 'M', meaning: 'Number of discrete projection angles ($\\pi/M \\approx d\\Theta$)' },
    ],
    examTakeaway:
      'Solves the inverse 2D FT analytically without 2D Fourier interpolation; negative filter side-lobes cancel the $1/r$ point image function blur.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s31–s34, s37]',
  },
  {
    id: 'f-sampling-theorem',
    name: 'Detector Sampling Theorem (Nyquist Cutoff)',
    expression: 'w_{\\max} = \\frac{1}{2\\Delta S}',
    variables: [
      { symbol: 'w_{\\max}', meaning: 'Maximum measurable spatial frequency in projection $p_\\Theta(s)$' },
      { symbol: '\\Delta S', meaning: 'Detector pixel spacing (also written $a$ in kernel formulas)' },
    ],
    examTakeaway:
      'Frequencies above $w_{\\max}$ (from noise or anti-scattering-rasters) cause aliasing (unexpected high noise, Moiré patterns) and justify cutting off $|w|$ at $w_{\\max}$.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s47]',
  },
  {
    id: 'f-ram-lak-shepp-logan',
    name: 'Ram-Lak & Shepp–Logan Band-Limited Filter Kernels',
    expression: 'H_{\\text{RL}}(|w|) = |w|\\cdot\\operatorname{rect}(2aw), \\qquad H_{\\text{SL}}(|w|) = |w|\\cdot\\left|\\frac{\\sin\\pi wa}{\\pi wa}\\right|\\operatorname{rect}(2aw)',
    variables: [
      { symbol: 'a', meaning: 'Detector sampling interval ($f_{\\max} = 1/(2a)$)' },
      { symbol: 'h_{\\text{RL}}(k)', meaning: '$\\frac{1}{4a^2}$ ($k=0$), $0$ ($k$ even), $-\\frac{1}{\\pi^2 a^2 k^2}$ ($k$ odd)' },
      { symbol: 'h_{\\text{SL}}(k)', meaning: '$-\\frac{2}{\\pi^2 a^2}\\frac{1}{4k^2 - 1}$ for all integer $k$' },
    ],
    examTakeaway:
      'Ram-Lak cuts off $|w|$ abruptly (sharpest edges, strongest high-frequency noise); Shepp–Logan adds a sinc low-pass roll-off to suppress noise amplification.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s46, s49–s50]',
  },
];
