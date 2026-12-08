import type { GlossaryEntry } from '../types/study';

/**
 * Source-tagged English & German CT terminology strictly extracted from
 * the 8 verified readable OvGU Magdeburg lecture and tutorial PDFs.
 */
export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'g-absorptance',
    term: 'Absorptance (α)',
    germanTerm: 'Absorptionsgrad',
    definition:
      'Fraction of incident X-ray intensity absorbed or removed from the beam: $\\alpha = 1 - \\tau = 1 - I(E)/I_0(E)$.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s22]',
  },
  {
    id: 'g-adjoint-operator',
    term: 'Adjoint Operator ($\\mathcal{A}^*$)',
    germanTerm: 'Adjungierter Operator',
    definition:
      'Dual operator satisfying $\\langle \\mathcal{A}u, v\\rangle = \\langle u, \\mathcal{A}^*v\\rangle$; in CT, the adjoint of the Radon transform is the Backprojection operator.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p1 · T2 p2]',
  },
  {
    id: 'g-aliasing',
    term: 'Aliasing',
    germanTerm: 'Aliasing / Abtastartefakt',
    definition:
      'Folding of spatial frequencies above the Nyquist limit $w_{\\max} = 1/(2\\Delta S)$ (from noise or anti-scattering-rasters) into lower frequencies, causing unexpected high noise and Moiré patterns.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s47]',
  },
  {
    id: 'g-anti-aliasing-filter',
    term: 'Anti-Aliasing Filter',
    germanTerm: 'Anti-Aliasing-Filter / Tiefpass',
    definition:
      'Low-pass frequency cutoff or roll-off applied before or within the FBP ramp filter (e.g., $\\operatorname{rect}(2aw)$ or Shepp–Logan sinc window) to block frequencies above $w_{\\max} = 1/(2\\Delta S)$.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s46–s50]',
  },
  {
    id: 'g-art',
    term: 'Algebraic Reconstruction Technique (ART)',
    germanTerm: 'Algebraische Rekonstruktionstechnik',
    definition:
      'Iterative linear reconstruction method (based on Kaczmarz’s algorithm) that repeatedly updates voxel attenuations ray-by-ray from measured vs. forward-projected residuals over 10–50 iterations.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s16–s25]',
  },
  {
    id: 'g-asg',
    term: 'Anti-Scatter Grid (ASG)',
    germanTerm: 'Streustrahlenraster',
    definition:
      'Mechanical grid of absorbing lamellae (1D linear or 2D crossed) placed before the detector to block oblique scattered radiation while transmitting aligned primary X-rays.',
    topicId: 'xray-physics-scatter',
    sourceTag: '[L1 s19–s20 · N1 p2]',
  },
  {
    id: 'g-backprojection',
    term: 'Backprojection (Unfiltered)',
    germanTerm: 'Rückprojektion',
    definition:
      'Smearing each 1D projection $p_\\Theta(s)$ uniformly back across the 2D image grid along the original ray paths; alone it produces a blurred $1/r$ point image function.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s27–s30, s43]',
  },
  {
    id: 'g-bounded-operator',
    term: 'Bounded Linear Operator',
    germanTerm: 'Beschränkter linearer Operator',
    definition:
      'Linear mapping $\\mathcal{A}$ for which there exists a constant $C > 0$ with $\\|\\mathcal{A}u\\| \\le C\\|u\\|$ for all $u$; if the inverse $\\mathcal{A}^{-1}$ is unbounded, noise blows up and the inverse problem is unstable.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T2 p2]',
  },
  {
    id: 'g-bremsstrahlung',
    term: 'Bremsstrahlung & Characteristic X-Rays',
    germanTerm: 'Bremsstrahlung & Charakteristische Strahlung',
    definition:
      'The two X-ray generation mechanisms inside an X-ray tube anode: continuous braking radiation (Bremsstrahlung) from decelerated electrons plus discrete spectral spikes from inner-shell transitions.',
    topicId: 'xray-physics-scatter',
    sourceTag: '[L1 s15 · N1 p1]',
  },
  {
    id: 'g-compton',
    term: 'Compton Scattering (σ)',
    germanTerm: 'Compton-Effekt',
    definition:
      'Inelastic scattering interaction between X-ray photons and outer electrons; dominant attenuation mechanism in water and soft tissue across diagnostic CT energies (> ~30 keV) and primary source of contrast-degrading scatter.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s16, s23, s25]',
  },
  {
    id: 'g-computed-tomography',
    term: 'Computed Tomography (CT)',
    germanTerm: 'Computertomographie',
    definition:
      'Non-invasive cross-sectional X-ray imaging modality (Greek: tomos = slice, graphein = to write) that reconstructs superposition-free 2D/3D interior attenuation distributions from multi-angle projections.',
    topicId: 'ct-intro-motivation',
    sourceTag: '[L1 s2–s6]',
  },
  {
    id: 'g-conical-ray-overlap',
    term: 'Conical Ray Overlap Weight ($d_{kj}$)',
    germanTerm: 'Überlappungsgewichtung / Strahlbreite',
    definition:
      'System matrix coefficient measuring either the crossing length or the 2D area overlap of a finite-width (conical) X-ray beam $k$ with voxel $j$ in the algebraic model $\\mathbf{p} = A\\boldsymbol{\\mu}$.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s6–s8, s26]',
  },
  {
    id: 'g-convolution-theorem',
    term: 'Convolution Theorem',
    germanTerm: 'Faltungssatz',
    definition:
      'Theorem stating that spatial convolution $(f*g)$ corresponds to pointwise multiplication in the Fourier domain: $\\mathcal{F}\\{f*g\\} = \\mathcal{F}\\{f\\}\\cdot\\mathcal{F}\\{g\\}$.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p2 · L2B s32]',
  },
  {
    id: 'g-direct-fourier',
    term: 'Direct Fourier Reconstruction',
    germanTerm: 'Direkte Fourier-Rekonstruktion',
    definition:
      'Reconstruction method that places 1D Fourier transforms of projections onto radial polar lines in $F(u,v)$ and applies a 2D inverse FFT; suffers strong artifacts from polar-to-Cartesian interpolation.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s24–s26]',
  },
  {
    id: 'g-extinction',
    term: 'Extinction (ε)',
    germanTerm: 'Extinktion',
    definition:
      'Negative natural logarithm of transmission, $\\varepsilon = -\\ln(I(E)/I_0(E)) = \\int_0^D \\mu(E, x)\\,dx$, which linearizes Lambert-Beer’s law into a line integral (also called projection $p$).',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s22 · L2A s5, s25]',
  },
  {
    id: 'g-fbp',
    term: 'Filtered Backprojection (FBP)',
    germanTerm: 'Gefilterte Rückprojektion',
    definition:
      'Analytical CT reconstruction algorithm that filters each 1D projection $p_\\Theta(s)$ with kernel $h(s) = \\mathcal{F}^{-1}(|w|)$ (band-limited) and backprojects the filtered profiles across $\\Theta \\in [0, \\pi]$.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s31–s38]',
  },
  {
    id: 'g-film-fog',
    term: 'Scatter-Induced Film Fog / Contrast Loss',
    germanTerm: 'Streustrahlen-Schleier',
    definition:
      'Uniform background veil added to a radiograph by scattered photons arriving from off-axis directions, reducing image contrast and motivating collimation, air gaps, and anti-scatter grids.',
    topicId: 'xray-physics-scatter',
    sourceTag: '[L1 s17–s19]',
  },
  {
    id: 'g-forward-problem',
    term: 'Forward Problem',
    germanTerm: 'Vorwärtsproblem',
    definition:
      'Computing the exterior measurements (line integrals $g = \\mathcal{A}[f]$) from a known interior attenuation distribution $\\mu(x,y)$.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T2 p1 · L2B s5]',
  },
  {
    id: 'g-fourier-transform',
    term: 'Fourier Transform ($\\mathcal{F}$)',
    germanTerm: 'Fourier-Transformation',
    definition:
      'Integral transform decomposing a spatial signal $f(x)$ into spatial frequency components $\\hat{f}(w) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi i wx}\\,dx$ (or angular-frequency convention $e^{-i\\omega x}$ in T1).',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p2 · L2B s19]',
  },
  {
    id: 'g-fst',
    term: 'Fourier-Slice Theorem',
    germanTerm: 'Fourier-Scheiben-Theorem',
    definition:
      'Fundamental theorem proving that the 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$ equals the 2D Fourier transform $F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ along a radial line at angle $\\Theta$.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s17–s23]',
  },
  {
    id: 'g-hadamard',
    term: 'Hadamard Well-Posedness',
    germanTerm: 'Korrekt gestelltes Problem (Hadamard)',
    definition:
      'Three criteria for a well-posed inverse problem $\\mathcal{A}[f]=g$: (1) Existence of a solution, (2) Uniqueness (trivial nullspace), and (3) Stability (continuous/bounded dependence on data).',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T2 p1–p2]',
  },
  {
    id: 'g-hessian-normal',
    term: 'Hessian Normal Form',
    germanTerm: 'Hessesche Normalform',
    definition:
      'Unique parameterization of straight lines in 2D via unit vector $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$ and perpendicular distance $s$: $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s7–s8, s18]',
  },
  {
    id: 'g-hounsfield',
    term: 'Hounsfield Scale (HU)',
    germanTerm: 'Hounsfield-Skala',
    definition:
      'Water-referenced relative attenuation scale $\\mu_{\\text{rel}} = \\frac{\\mu - \\mu_{\\text{Water}}}{\\mu_{\\text{Water}}}\\cdot 1000$, assigning Water = $0\\text{ HU}$ and Air $\\approx -1000\\text{ HU}$.',
    topicId: 'hounsfield-windowing',
    sourceTag: '[L1 s27–s29]',
  },
  {
    id: 'g-ill-posed',
    term: 'Ill-Posed Inverse Problem',
    germanTerm: 'Schlecht gestelltes inverses Problem',
    definition:
      'An inverse problem $\\mathcal{A}[f]=g$ where at least one of existence (range), uniqueness (trivial nullspace), or stability (bounded inverse) fails.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T2 p1–p2]',
  },
  {
    id: 'g-k-edge',
    term: 'K-Edge / L-Edge (Absorption Edge)',
    germanTerm: 'Absorptionskante (K-/L-Kante)',
    definition:
      'Sharp step-like increase in photoelectric attenuation when X-ray photon energy just exceeds the binding energy of K- or L-shell electrons (prominent in high-$Z$ Lead).',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s24–s25]',
  },
  {
    id: 'g-kaczmarz',
    term: 'Kaczmarz Method',
    germanTerm: 'Kaczmarz-Verfahren',
    definition:
      'Row-action iterative algorithm for solving linear systems underlying ART, updating voxel vector $\\boldsymbol{\\mu}$ sequentially along each ray direction $\\mathbf{d}_k$ normalized by $\\mathbf{d}_k^2$.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s22–s25]',
  },
  {
    id: 'g-lambert-beer',
    term: 'Lambert-Beer Law',
    germanTerm: 'Lambert-Beersches Gesetz',
    definition:
      'Exponential X-ray attenuation relation $I(E_n) = I_0(E_n) e^{-\\int_0^D \\mu(E_n, x)\\,dx}$ (or $I = I_0 e^{-\\mu D}$ for constant $\\mu$).',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s21 · L2B s3 · T3 p1]',
  },
  {
    id: 'g-least-squares',
    term: 'Least-Squares Approximation',
    germanTerm: 'Methode der kleinsten Quadrate',
    definition:
      'Formulation $\\min_u \\|Au - f\\|_2^2$ used to find a best-fit solution when an overdetermined or noisy measurement system $Au = f$ has no exact solution.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T2 p5]',
  },
  {
    id: 'g-linear-attenuation',
    term: 'Linear Attenuation Coefficient (μ)',
    germanTerm: 'Linearer Schwächungskoeffizient',
    definition:
      'Material property $\\mu(x, E, \\rho, Z)$ (units $\\text{cm}^{-1}$) quantifying fractional X-ray beam loss per unit thickness; increases with density $\\rho$ and atomic number $Z$, decreases with photon energy $E$.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s21–s25 · T3 p1]',
  },
  {
    id: 'g-linogram',
    term: 'Linogram Method',
    germanTerm: 'Linogramm-Verfahren',
    definition:
      'Correct specialized coordinate-resampling scheme mentioned as the rigorous way to perform Direct Fourier Reconstruction without simple-interpolation artifacts.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s26]',
  },
  {
    id: 'g-midpoint-rule',
    term: 'Midpoint Quadrature Rule',
    germanTerm: 'Mittelpunktregel',
    definition:
      'Numerical integration rule approximating $\\int_a^b f(x)\\,dx$ by evaluating $f$ at the midpoint of $n$ equal subintervals of width $h = (b-a)/n$; achieves second-order accuracy $O(h^2)$.',
    topicId: 'math-foundations-inverse',
    sourceTag: '[T1 p3]',
  },
  {
    id: 'g-nyquist-limit',
    term: 'Nyquist Cutoff Frequency ($w_{\\max}$)',
    germanTerm: 'Nyquist-Frequenz',
    definition:
      'Highest spatial frequency faithfully captured by discrete detector spacing $\\Delta S$ (or $a$): $w_{\\max} = 1/(2\\Delta S)$; frequencies above it alias back into the reconstructed slice.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s46–s47]',
  },
  {
    id: 'g-pair-production',
    term: 'Pair Production (κ)',
    germanTerm: 'Paarbildung',
    definition:
      'High-energy interaction where a photon above $1.022\\text{ MeV}$ converts into an electron-positron pair near a nucleus; irrelevant at diagnostic CT energies ($20\\text{–}150\\text{ keV}$).',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s23–s24 · N1 p3]',
  },
  {
    id: 'g-pbf',
    term: 'Point Image Function (PBF, 1/r Blur)',
    germanTerm: 'Punktbildfunktion',
    definition:
      'The $1/r$ blurred impulse response developed by simple unfiltered backprojection, washing out contrast and fine anatomical detail.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s43]',
  },
  {
    id: 'g-photoelectric',
    term: 'Photoelectric Effect (τ)',
    germanTerm: 'Photoeffekt',
    definition:
      'Complete absorption of an X-ray photon by an inner-shell electron; dominates at low diagnostic photon energies and high atomic number $Z$, exhibiting K- and L-edges.',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s16, s23–s25]',
  },
  {
    id: 'g-projection',
    term: 'Projection ($p_\\Theta(s)$)',
    germanTerm: 'Projektion',
    definition:
      '1D profile of linearized attenuation line integrals across detector position $s$ acquired at a fixed gantry view angle $\\Theta$.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s5–s10 · T3 p2]',
  },
  {
    id: 'g-radon',
    term: 'Radon Transformation',
    germanTerm: 'Radon-Transformation',
    definition:
      '2D integral transform mapping $f(x,y)$ to the complete set of line integrals $p(\\Theta, s)$ over $\\Theta \\in [0^\\circ, 180^\\circ]$ and $s \\in (-\\infty, \\infty)$; proven invertible by Johann Radon (1917).',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s5–s10, s18]',
  },
  {
    id: 'g-ram-lak',
    term: 'Ramachandran & Lakshminarayan (Ram-Lak) Filter',
    germanTerm: 'Ram-Lak-Filter (Rampenfilter)',
    definition:
      'Band-limited ramp filter $H(|w|) = |w|\\cdot\\operatorname{rect}(2aw)$ cut off at $f_{\\max} = 1/(2a)$; preserves highest edge sharpness but amplifies high-frequency noise.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s46, s50]',
  },
  {
    id: 'g-shepp-logan',
    term: 'Shepp–Logan Filter',
    germanTerm: 'Shepp-Logan-Filter',
    definition:
      'FBP filter combining the cut-off ramp $|w|$ with a sinc low-pass roll-off, $H(|w|) = |w|\\left|\\frac{\\sin\\pi wa}{\\pi wa}\\right|\\operatorname{rect}(2aw)$, to curb high-frequency noise.',
    topicId: 'filtered-backprojection-fbp',
    sourceTag: '[L2B s49–s50]',
  },
  {
    id: 'g-sinogram',
    term: 'Sinogram',
    germanTerm: 'Sinogramm',
    definition:
      '2D image displaying all projections $p_\\Theta(s)$ across angle $\\Theta$ and detector offset $s$; named after the sinusoidal curve traced by an off-center object.',
    topicId: 'radon-sinogram-fourier',
    sourceTag: '[L2B s10–s16]',
  },
  {
    id: 'g-soft-hard-xray',
    term: 'Soft vs. Hard X-Rays',
    germanTerm: 'Weiche vs. Harte Röntgenstrahlung',
    definition:
      'Medical X-ray energy bands: soft X-rays ($\\sim 15\\text{–}60\\text{ keV}$, lower penetration, higher absorption) and hard X-rays ($\\sim 60\\text{–}150\\text{ keV}$, higher penetration).',
    topicId: 'xray-physics-scatter',
    sourceTag: '[L1 s16 · N1 p1]',
  },
  {
    id: 'g-sparse-matrix',
    term: 'Sparse Projection Matrix (A)',
    germanTerm: 'Dünnbesetzte Systemmatrix',
    definition:
      'System matrix in $\\mathbf{p} = A\\boldsymbol{\\mu}$ containing mostly zero entries (each ray crosses only a small fraction of voxels), enabling memory-efficient storage and iterative ART.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s25–s26]',
  },
  {
    id: 'g-spiral-ct',
    term: 'Spiral / Helical CT',
    germanTerm: 'Spiral-CT',
    definition:
      'Continuous gantry rotation synchronized with steady patient table feed (introduced 1989 by Kalender et al.), acquiring rapid volumetric scans without inter-slice pause gaps.',
    topicId: 'ct-intro-motivation',
    sourceTag: '[L1 s9–s11]',
  },
  {
    id: 'g-superposition',
    term: 'Superposition (Projection Overlap)',
    germanTerm: 'Überlagerung',
    definition:
      'Fundamental drawback of conventional 2D X-ray radiography where all anatomical structures along the beam path collapse onto a single plane, hiding depth and low-contrast soft tissues.',
    topicId: 'ct-intro-motivation',
    sourceTag: '[L1 s4–s6]',
  },
  {
    id: 'g-transmission',
    term: 'Transmission (τ)',
    germanTerm: 'Transmissionsgrad',
    definition:
      'Ratio of transmitted to incident X-ray intensity, $\\tau = I(E)/I_0(E)$. (Note: $\\tau$ is later reused for Photo-Effect attenuation on L1 s23.)',
    topicId: 'attenuation-lambert-beer',
    sourceTag: '[L1 s22]',
  },
  {
    id: 'g-voxel-pixel',
    term: 'Voxel & Pixel',
    germanTerm: 'Voxel & Pixel',
    definition:
      'Voxel = discrete cubical 3D volume element in a CT slice of thickness $s$; Pixel = 2D picture element visualizing the voxel’s attenuation as a gray value.',
    topicId: 'algebraic-reconstruction-art',
    sourceTag: '[L2A s4 · L2B s4 · T3 p2]',
  },
  {
    id: 'g-windowing',
    term: 'Windowing (Hounsfield Display)',
    germanTerm: 'Fensterung',
    definition:
      'Mapping a selected sub-interval of HU values (such as $0\\text{–}80\\text{ HU}$ for soft organs) across the full grayscale display so subtle soft-tissue contrast becomes visible.',
    topicId: 'hounsfield-windowing',
    sourceTag: '[L1 s29]',
  },
];
