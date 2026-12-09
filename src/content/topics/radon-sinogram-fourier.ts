import type { TopicData } from '../../types/study';

export const topicRadonSinogramFourier: TopicData = {
  meta: {
    id: 'radon-sinogram-fourier',
    order: 7,
    title: 'Radon Transform, Sinogram & Fourier-Slice Theorem',
    shortTitle: 'Radon, Sinogram & Fourier-Slice',
    goal: 'Master Radon’s 1917 discovery, Hessian normal form, Sinogram construction, the Dirac-delta proof of the Fourier-Slice Theorem, and why Direct Fourier Reconstruction suffers polar-to-Cartesian artifacts.',
    skimMinutes: 6,
    deepMinutes: 40,
    importance: 3,
    accent: 'violet',
    pipelineStage: 'reconstruction',
    prerequisiteTopicIds: ['attenuation-lambert-beer', 'math-foundations-inverse'],
    sourceLectures: ['L2B s1–s26', 'T4 p1–p3'],
    status: 'done',
  },
  skimBox: {
    bullets: [
      {
        text: '**Radon (1917)**: Any integrable 2D object $f(x,y)$ is uniquely determined by an infinite set of definite line integrals; finite $N_p$ rays yield an approximation.',
        sourceTag: '[L2B s5–s6]',
      },
      {
        text: '**Hessian normal form**: $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$ indexes every 2D line once over $\\Theta \\in [0^\\circ, 180^\\circ]$ and $s \\in (-\\infty, \\infty)$, giving $p(\\Theta,s) = \\iint f(x,y)\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy$ and symmetry $p(\\Theta+\\pi, -s) = p(\\Theta, s)$.',
        sourceTag: '[L2B s7–s8, s18 · T4 p1]',
      },
      {
        text: '**Sinogram**: Plotting $p(\\Theta, s)$ over $\\Theta \\in [0^\\circ, 180^\\circ]$ stacks each parallel projection $p_\\Theta(s)$; an off-center ball traces a sine wave $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$, and a unit disk gives $2\\sqrt{1-s^2}$.',
        sourceTag: '[L2B s10–s16 · T4 p2–p3]',
      },
      {
        text: '**Fourier-Slice Theorem**: The 1D FT of projection $p(\\Theta, s)$ w.r.t. $s$ equals a central radial slice of 2D FT $F(u,v)$: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$.',
        sourceTag: '[L2B s17–s23 · T4 p3]',
      },
      {
        text: '**Direct Fourier Reconstruction pitfall**: Polar radial spokes sample low frequencies densely near the origin yet sample outer high frequencies sparsely; naive Cartesian interpolation causes **strong artifacts** (remedies: **Linogram method** or **analytical polar FBP**).',
        sourceTag: '[L2B s24–s26 · T4 p3]',
      },
    ],
    mustRemember: [
      {
        text: 'Hessian line $x\\cos\\Theta + y\\sin\\Theta = s$ over $\\Theta \\in [0^\\circ, 180^\\circ]$ counts every parallel ray once because $p(\\Theta+\\pi, -s) = p(\\Theta, s)$.',
        sourceTag: '[L2B s7–s8, s18 · T4 p1]',
      },
      {
        text: 'Fourier-Slice Theorem: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ — proved directly via the Dirac delta sifting property.',
        sourceTag: '[L2B s18–s19]',
      },
      {
        text: 'Direct 2D IFFT fails numerically because polar spokes leave outer high frequencies sparse, making simple polar-to-Cartesian interpolation artifact-prone.',
        sourceTag: '[L2B s24, s26 · T4 p3]',
      },
    ],
  },
  concepts: [
    {
      id: 'c-radon-1917',
      topicId: 'radon-sinogram-fourier',
      name: 'Radon’s 1917 Discovery & Line Integrals',
      germanTerm: 'Radon-Transformation (1917)',
      definition:
        'Johann Radon proved in 1917 that any integrable 2D function $f(x,y)$ is uniquely determined by an infinite set of definite line integrals $l_i = \\int f(x(l), y(l))\\,dl$; a finite set $N_p$ yields an approximate estimate.',
      prerequisiteIds: ['c-lambert-beer'],
      sourceTags: ['[L2B s5–s6]', '[T4 p1]'],
    },
    {
      id: 'c-hessian-normal',
      topicId: 'radon-sinogram-fourier',
      name: 'Hessian Normal Form & Parallel-Ray Ordering',
      germanTerm: 'Hessesche Normalform',
      definition:
        'Parameterizes every 2D ray uniquely once by unit normal $\\vec{e}=(\\cos\\Theta, \\sin\\Theta)$ and signed distance $s$ via $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$ over $\\Theta \\in [0^\\circ, 180^\\circ]$.',
      prerequisiteIds: ['c-radon-1917'],
      sourceTags: ['[L2B s7–s8, s18]', '[T4 p1]'],
    },
    {
      id: 'c-sinogram',
      topicId: 'radon-sinogram-fourier',
      name: 'Projection p_Θ(s) & Sinogram Representation',
      germanTerm: 'Projektion & Sinogramm',
      definition:
        'A projection $p_\\Theta(s)$ collects all parallel line integrals at fixed $\\Theta$; plotting $p(\\Theta, s)$ over $[0^\\circ, 180^\\circ]$ produces the Sinogram, where every off-center object traces a sinusoidal curve.',
      prerequisiteIds: ['c-hessian-normal'],
      sourceTags: ['[L2B s9–s16]', '[T4 p2–p3]'],
    },
    {
      id: 'c-fourier-slice-theorem',
      topicId: 'radon-sinogram-fourier',
      name: 'Fourier-Slice Theorem (Central Slice Theorem)',
      germanTerm: 'Fourier-Slice-Theorem / Zentralschnitt-Theorem',
      definition:
        'Proves that the 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$ equals the 2D Fourier transform $F(u,v)$ along a central radial line at angle $\\Theta$: $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$.',
      prerequisiteIds: ['c-sinogram', 'c-fourier-convolution'],
      sourceTags: ['[L2B s17–s23]', '[T4 p3]'],
    },
    {
      id: 'c-direct-fourier-recon',
      topicId: 'radon-sinogram-fourier',
      name: 'Direct Fourier Reconstruction & Polar-to-Cartesian Artifacts',
      germanTerm: 'Direkte Fourier-Rekonstruktion & Linogramm-Verfahren',
      definition:
        'Filling $F(u,v)$ on polar radial spokes oversamples low frequencies near the origin and undersamples outer high frequencies, so simple Cartesian interpolation for 2D IFFT creates strong artifacts.',
      prerequisiteIds: ['c-fourier-slice-theorem'],
      sourceTags: ['[L2B s24–s26]', '[T4 p3]'],
    },
  ],
  layered: {
    intuition: [
      {
        heading: 'From Rotating X-Ray Shadows to Spokes of a 2D Frequency Wheel',
        highlights: [
          {
            label: 'Parallel Symmetry',
            value: 'Θ ∈ [0°, 180°]',
            note: 'p(Θ + π, −s) = p(Θ, s) [L2B s8 · T4 p1]',
            tone: 'accent',
          },
          {
            label: 'Sinogram Axes',
            value: '(Θ, s)',
            note: 'Off-center ball → sine wave [L2B s10, s14]',
            tone: 'sky',
          },
          {
            label: 'Fourier-Slice',
            value: 'P_Θ(ω) = F(ω cos Θ, ω sin Θ)',
            note: '1D FT = radial slice of 2D FT [L2B s19]',
            tone: 'emerald',
          },
          {
            label: 'Polar Sampling Gap',
            value: 'Dense DC / Sparse Rim',
            note: 'Outer gaps break 2D IFFT [L2B s26]',
            tone: 'rose',
          },
        ],
        paragraphs: [
          'In 1917, **Johann Radon** proved that knowing the line integral of a 2D object along every straight line uniquely determines the entire object $f(x,y)$ [L2B s5–s6].',
          'Grouping rays into parallel bundles over $\\Theta \\in [0^\\circ, 180^\\circ]$ avoids double-counting lines and builds the **Sinogram**—named because every off-center feature traces a smooth sine wave [L2B s7–s14].',
          'The **Fourier-Slice Theorem** bridges shadows to frequency space: the 1D Fourier transform of projection $p_\\Theta(s)$ equals a central radial spoke through the 2D spectrum $F(u,v)$ at angle $\\Theta$ [L2B s20–s23].',
        ],
        analogy: {
          title: 'Spokes on a bicycle wheel in 2D frequency space',
          body: 'Each projection angle paints one straight spoke through the hub of 2D Fourier space. Near the hub (**low spatial frequencies**), spokes crowd tightly together; out at the rim (**high spatial frequencies**), wide empty wedges open between spokes—so guessing Cartesian grid points across those outer gaps causes strong artifacts [L2B s24, s26].',
        },
        clinicalPearl:
          'Ideal parallel beams only need $180^\\circ$ rotation because opposite rays traverse identical lines [T4 p1]. Real clinical **fan-beam** scanners (`T4 p2 Fig. 3`) diverge from a point source, magnifying projection footprints and making profile shapes depend on source–detector geometry.',
        keyTerms: [
          { term: 'Radon transform', germanTerm: 'Radon-Transformation', note: 'Maps 2D object f(x,y) to all parallel line integrals p(Θ, s) [L2B s8]' },
          { term: 'Sinogram', germanTerm: 'Sinogramm', note: '2D plot of p(Θ, s) where off-center points trace sinusoids [L2B s10, s14]' },
          { term: 'Fourier-Slice Theorem', germanTerm: 'Zentralschnitt-Theorem', note: '1D FT of projection equals central radial slice of 2D FT [L2B s19, s23]' },
        ],
        examFocus:
          'Always connect the **radial spoke geometry** to why Direct Fourier Reconstruction fails: dense low-frequency origin vs. sparse high-frequency outer plane makes naive Cartesian interpolation artifact-prone [L2B s24, s26].',
        sourceTag: '[L2B s5–s26 · T4 p1–p3]',
      },
    ],
    technical: [
      {
        heading: 'Hessian Normal Form, Parameterized Radon & Lambert–Beer Link',
        paragraphs: [
          'Hessian normal form indexes every 2D line once via unit normal $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$ ($|\\vec{e}| = 1$) and signed offset $s$: $\\vec{r}\\cdot\\vec{e} = x\\cos\\Theta + y\\sin\\Theta = s$ [L2B s7–s8, s18].',
          'For fixed $\\Theta$, varying $s$ sweeps parallel rays (`Needle ray + Translation` with collimators on `L2B s9`). The Radon transform is **linear** and obeys **half-turn symmetry** $(\\mathcal{R}f)(\\Theta + \\pi, -s) = (\\mathcal{R}f)(\\Theta, s)$ [T4 p1].',
        ],
        formulas: [
          {
            label: 'Radon Transform: Path Parameterization ℓ & Dirac-Delta Form [L2B s18 · T4 p1]',
            latex:
              'p(\\Theta, s) = \\int_{-\\infty}^{\\infty} f(s\\cos\\Theta - \\ell\\sin\\Theta,\\; s\\sin\\Theta + \\ell\\cos\\Theta)\\,d\\ell = \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy',
            caption: 'Equivalent forms: Tutorial 4 explicit line coordinate ℓ along L(Θ, s) vs. Lecture 2B Dirac-delta plane integral.',
          },
          {
            label: 'Physical Link to Lambert–Beer Attenuation [L2B s3 · T4 p1]',
            latex:
              '-\\ln\\!\\left(\\frac{I_e}{I_0}\\right) = \\varepsilon(\\Theta, s) = \\int_{\\mathcal{L}(\\Theta, s)} \\mu(x,y)\\,d\\ell = (\\mathcal{R}\\mu)(\\Theta, s)',
            caption: 'Assumes monochromatic X-rays, ideal narrow rays, negligible scatter, stationary object, and known incident I₀ [T4 p1].',
          },
        ],
        miniTable: {
          caption: 'Sinogram signatures & Tutorial 4 object projection profiles [L2B s10–s16 · T4 p2–p3]',
          headers: ['Object Geometry', 'Sinogram / Projection Signature', 'Key Formula or Effect'],
          rows: [
            ['Centered ball at $(0,0)$', 'Flat band centered at $s = 0$ across all $\\Theta$', '$s(\\Theta) = 0$ (`L2B s10, s14`)'],
            ['Off-center ball at $(x_0, y_0)$', 'Single smooth sinusoidal trace', '$s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$ (`L2B s14`)'],
            ['Uniform unit disk (`T4 p2`)', 'Rotationally invariant semi-elliptical chord profile', '$(\\mathcal{R}f)(\\Theta, s) = 2\\sqrt{1 - s^2}$ for $|s| \\le 1$'],
            ['Two circular bones (`L2B s15`)', 'Two intersecting bright sinusoidal ribbons', 'Linearity sums both sinusoidal traces'],
            ['Uniform shapes: Parallel vs. Fan (`T4 p2`)', 'Parallel: pure chord length (semi-ellipse, boxcar, tent); Fan: magnified & geometry-skewed', 'Fan profiles depend on both shape and source–detector distance'],
          ],
        },
        keyTerms: [
          { term: 'Hessian normal form', germanTerm: 'Hessesche Normalform', note: 'x cos Θ + y sin Θ = s counts each line once [L2B s7, s18]' },
          { term: 'Projection p_Θ(s)', germanTerm: 'Projektion', note: '1D slice of Sinogram at fixed angle Θ [L2B s10]' },
          { term: 'Collimator', germanTerm: 'Kollimator', note: 'Shapes narrow parallel needle beam in translate–rotate scan [L2B s9]' },
          { term: 'Radon symmetry', germanTerm: 'Symmetrieeigenschaft', note: '(Rf)(Θ + π, −s) = (Rf)(Θ, s) makes [0°, 180°] sufficient [T4 p1]' },
        ],
        sourceTag: '[L2B s3–s18 · T4 p1–p2]',
      },
      {
        heading: 'Dirac-Delta Proof of the Fourier-Slice Theorem (FST)',
        paragraphs: [
          'For $\\Theta = 0$, integrating $f(x,y)$ along $y$ and taking the 1D FT over $x$ simply evaluates the 2D FT at $v = 0$: $P_0(u) = F(u, 0)$ [L2B s17].',
          'Because the coordinate system can be rotated by $-\\Theta$, the identity holds for every angle—proved cleanly in four steps via the Dirac delta [L2B s17–s19]:',
        ],
        steps: [
          '**Step 1 — Hessian line equation (`L2B s18`)**: Every point $(x,y)$ on ray $(\\Theta, s)$ satisfies $x\\cos\\Theta + y\\sin\\Theta = s$.',
          '**Step 2 — Dirac-delta Radon form (`L2B s18`)**: Write $p(\\Theta, s) = \\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,dx\\,dy$.',
          '**Step 3 — 1D FT w.r.t. $s$ & sifting (`L2B s19`)**: Multiply by $e^{-2\\pi i\\omega s}$ and integrate over $s$; the Dirac delta collapses the $ds$ integral by substituting $s = x\\cos\\Theta + y\\sin\\Theta$.',
          '**Step 4 — Match to 2D FT $F(u,v)$ (`L2B s19`)**: Compare against $F(u,v) = \\iint f(x,y)e^{-2\\pi i(ux+vy)}\\,dx\\,dy$ evaluated at $u = \\omega\\cos\\Theta,\\; v = \\omega\\sin\\Theta$.',
        ],
        formulas: [
          {
            label: 'Step 3 — Sifting Collapses the ds Integral [L2B s19]',
            latex:
              'P(\\Theta, \\omega) = \\int_{-\\infty}^{\\infty}\\!\\iint_{-\\infty}^{\\infty} f(x,y)\\,\\delta(x\\cos\\Theta + y\\sin\\Theta - s)\\,e^{-2\\pi i\\omega s}\\,dx\\,dy\\,ds = \\iint_{-\\infty}^{\\infty} f(x,y)\\,e^{-2\\pi i\\omega(x\\cos\\Theta + y\\sin\\Theta)}\\,dx\\,dy',
            caption: 'Integrating over s first replaces s with x cos Θ + y sin Θ inside the complex exponential.',
          },
          {
            label: 'Step 4 — Fourier-Slice Theorem Identity [L2B s19, s23]',
            latex:
              'P(\\Theta, \\omega) = \\left.\\iint_{-\\infty}^{\\infty} f(x,y)\\,e^{-2\\pi i(ux+vy)}\\,dx\\,dy\\right|_{u=\\omega\\cos\\Theta,\\; v=\\omega\\sin\\Theta} = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)',
            caption: 'Every 1D projection spectrum P(Θ, ω) fills a radial line through the origin of 2D Fourier space at angle Θ.',
          },
        ],
        memoryHook:
          '**1D FT of a projection = 1 central radial slice of the 2D FT.** Rotate the X-ray projection by angle $\\Theta$, and the radial spoke in $F(u,v)$ rotates by the exact same angle $\\Theta$ [L2B s20–s23].',
        keyTerms: [
          { term: 'Central radial slice', germanTerm: 'Zentralschnitt', note: 'Radial line (ω cos Θ, ω sin Θ) through the origin of F(u,v) [L2B s23]' },
          { term: 'Dirac delta sifting', germanTerm: 'Ausblendeigenschaft', note: 'Collapses ∫ δ(x cos Θ + y sin Θ − s) e^{−2πiωs} ds [L2B s19]' },
          { term: 'Rotational invariance', germanTerm: 'Rotationsinvarianz', note: 'Generalizes Θ = 0 result P₀(u) = F(u,0) to all Θ [L2B s17, s21]' },
        ],
        sourceTag: '[L2B s17–s23 · T4 p3]',
      },
      {
        heading: 'Direct Fourier Reconstruction (Solution 1) & Polar Sampling Remedies',
        paragraphs: [
          'If projections cover all $\\Theta \\in [0^\\circ, 180^\\circ]$, their 1D Fourier transforms fill the entire 2D spectrum $F(u,v)$—suggesting an elegant five-step direct inversion [L2B s23–s24].',
        ],
        steps: [
          '**Step 1**: Acquire all parallel-beam projections $p_\\Theta(s)$ over $\\Theta \\in [0^\\circ, 180^\\circ]$ [L2B s24].',
          '**Step 2**: Compute the 1D Fourier transform $P_\\Theta(w)$ of every projection [L2B s24].',
          '**Step 3**: Place $P_\\Theta(w)$ into 2D Fourier matrix $F(u,v)$ at polar coordinates $u = w\\cos\\Theta,\\; v = w\\sin\\Theta$ [L2B s24].',
          '**Step 4**: Convert polar spokes onto a uniform Cartesian grid required by the fast 2D inverse FFT [L2B s24, s26].',
          '**Step 5**: Apply the inverse 2D FFT to obtain the reconstructed image $f(x,y)$ [L2B s24].',
        ],
        miniTable: {
          caption: 'Polar sampling gap & reconstruction remedies [L2B s24–s27 · T4 p3]',
          headers: ['Approach', 'Frequency Grid Geometry', 'High-Frequency Quality & Artifact Risk'],
          rows: [
            ['**Direct 2D IFFT + Simple Interpolation** (`L2B s24, s26`)', 'Polar radial spokes re-gridded naively onto Cartesian $(u,v)$', 'Dense near origin (low $\\omega$), sparse at outer rim (high $\\omega$) → **strong artifacts**'],
            ['**Linogram Method** (`L2B s26`)', 'Concentric squares / specialized Fourier resampling', 'Rigorous Fourier-space remedy avoiding naive polar interpolation errors'],
            ['**Analytical Polar Inversion → FBP** (`L2B s26–s27`)', 'Evaluates 2D IFT analytically in polar $(w, \\Theta)$ via Jacobian $|w|$', 'Avoids 2D Fourier interpolation completely → fast, clean clinical standard'],
          ],
        },
        keyTerms: [
          { term: 'Direct Fourier reconstruction', germanTerm: 'Direkte Fourier-Rekonstruktion', note: 'Solution 1: 1D FT → polar placement → 2D IFFT [L2B s24, s26]' },
          { term: 'Linogram method', germanTerm: 'Linogramm-Verfahren', note: 'Correct Fourier-space coordinate conversion method [L2B s26]' },
          { term: 'Polar-to-Cartesian interpolation', germanTerm: 'Polar-Kartesische Interpolation', note: 'Simple regridding across sparse high frequencies causes strong artifacts [L2B s26]' },
        ],
        sourceTag: '[L2B s24–s26 · T4 p3]',
      },
    ],
    formulasAndEdgeCases: [
      {
        heading: 'Worked Tutorial 4 Exercises: Unit Disk Radon & 12 × 3 Sinogram',
        paragraphs: [
          'Tutorial 4 tests concrete Radon geometry on two canonical exercises: the analytical unit disk and a discrete $12 \\times 3$ sinogram of an ellipse with two dense inclusions [T4 p2–p3].',
        ],
        formulas: [
          {
            label: 'Analytical Radon Transform of a Uniform Unit Disk [T4 p2]',
            latex:
              'f(x,y) = \\begin{cases} 1, & x^2 + y^2 \\le 1 \\\\ 0, & \\text{otherwise} \\end{cases} \\quad \\Longrightarrow \\quad (\\mathcal{R}f)(\\Theta, s) = \\begin{cases} 2\\sqrt{1 - s^2}, & |s| \\le 1 \\\\ 0, & |s| > 1 \\end{cases}',
            caption: 'By Pythagoras, chord half-length at offset s is √(1 − s²); independent of Θ by circular symmetry.',
          },
        ],
        miniTable: {
          caption: 'Tutorial 4 Fig. 4 discrete 12 × 3 Sinogram (ellipse μ = 1; circle & rectangle inclusions μ = 2; 12 bins s = −2.75…+2.75) [T4 p2–p3]',
          headers: ['Angle $\\Theta$', 'Ray Direction Across Object', 'Expected 12-Bin Projection Profile'],
          rows: [
            ['$\\Theta = 0^\\circ$', 'Vertical rays across ellipse width ($s \\in [-2.75, +2.75]$)', 'Broad elliptical arch + **two separated spikes**: left bump (circle near $s\\approx -1.3$) & taller right bump (rectangle near $s\\approx +1.3$)'],
            ['$\\Theta = 90^\\circ$', 'Horizontal rays along ellipse’s long axis', 'Narrower base width (minor axis), with **both inclusions overlapping near $s = 0$** into one tall central peak'],
            ['$\\Theta = 180^\\circ$', 'Vertical rays reversed ($p(180^\\circ, s) = p(0^\\circ, -s)$)', 'Exact left–right **mirror reversal** of the $0^\\circ$ profile (rectangle bump now on left, circle bump on right)'],
          ],
        },
        checkWithLecturer:
          'Minor slide typography on L2B s8 (`∀ Θ ∋ [0..180°]` instead of `∈`) and L2B s19 (stray `]` after `P(Θ, ω)` inside the red highlight box).',
        sourceTag: '[L2B s8, s14–s19 · T4 p2–p3]',
      },
    ],
  },
  compareTables: [
    {
      title: 'Direct Fourier Reconstruction (Solution 1) vs. Analytical FBP',
      columns: ['Direct Fourier Reconstruction (Solution 1)', 'Analytical FBP (Topic 8)'],
      rows: [
        {
          criterion: 'Theoretical foundation',
          values: ['Fourier-Slice Theorem P(Θ,ω) = F(ω cos Θ, ω sin Θ)', 'Same FST + analytical polar substitution in 2D IFT'],
          sourceTag: '[L2B s24, s27 · T4 p3]',
        },
        {
          criterion: 'Polar-to-Cartesian step',
          values: ['Numerical interpolation in 2D Fourier plane F(u,v)', 'Avoided completely via analytical Jacobian |w| dw dΘ'],
          sourceTag: '[L2B s24–s28 · T4 p3]',
        },
        {
          criterion: 'High-frequency quality',
          values: ['Poor with simple interpolation (sparse outer spokes → artifacts)', 'Sharp analytical ramp |w| + spatial backprojection'],
          sourceTag: '[L2B s26, s31]',
        },
        {
          criterion: 'Practical remedies',
          values: ['Linogram method', 'Band-limited Ram-Lak / Shepp-Logan filters'],
          sourceTag: '[L2B s26, s46–s50]',
        },
      ],
    },
    {
      title: 'Object Features and Their Sinogram Signatures',
      columns: ['Trace in Sinogram p(Θ, s)', 'Exact Formula'],
      rows: [
        {
          criterion: 'Ball at origin (0, 0)',
          values: ['Flat horizontal line at s = 0 across all Θ', 's(Θ) = 0'],
          sourceTag: '[L2B s10, s14]',
        },
        {
          criterion: 'Off-center ball at (x₀, y₀)',
          values: ['Single sinusoidal wave of amplitude √(x₀² + y₀²)', 's(Θ) = x₀ cos Θ + y₀ sin Θ'],
          sourceTag: '[L2B s14, s18]',
        },
        {
          criterion: 'Uniform unit disk',
          values: ['Identical semi-elliptical profile at every Θ', 'p(Θ, s) = 2√(1 − s²) for |s| ≤ 1'],
          sourceTag: '[T4 p2]',
        },
        {
          criterion: 'Two circular bones',
          values: ['Two intersecting bright sinusoidal ribbons', 'Linear superposition of both traces'],
          sourceTag: '[L2B s15]',
        },
      ],
    },
  ],
  examQuestions: [
    {
      id: 'eq-fst-proof',
      question:
        'State and prove the Fourier-Slice Theorem for an arbitrary projection angle Θ using the Hessian normal form and Dirac delta function.',
      sourceTag: '[L2B s18–s19 · T4 p3]',
      keyTerms: ['x cos Θ + y sin Θ = s', 'Dirac delta', '1D FT w.r.t. s', 'sifting property', 'P(Θ, ω) = F(ω cos Θ, ω sin Θ)'],
      oneSentence:
        'Writing the Radon transform with δ(x cos Θ + y sin Θ − s) and taking its 1D Fourier transform over s collapses the delta to yield P(Θ, ω) = F(ω cos Θ, ω sin Θ), proving that each 1D projection spectrum is a central radial slice of the 2D object spectrum [L2B s18–s19].',
      fiveLines:
        '1. In Hessian normal form, all points (x,y) on ray (Θ, s) satisfy x cos Θ + y sin Θ = s.\n2. Using the Dirac delta, p(Θ, s) = ∬ f(x,y) δ(x cos Θ + y sin Θ − s) dx dy.\n3. Take the 1D FT w.r.t. s: P(Θ, ω) = ∫ ∬ f(x,y) δ(x cos Θ + y sin Θ − s) e^{−2πiωs} dx dy ds.\n4. Integrate over s using the delta sifting property: P(Θ, ω) = ∬ f(x,y) e^{−2πiω(x cos Θ + y sin Θ)} dx dy.\n5. Compare with 2D FT F(u,v) at u = ω cos Θ, v = ω sin Θ to obtain P(Θ, ω) = F(ω cos Θ, ω sin Θ) [L2B s18–s19].',
      fullParagraph:
        'To prove the Fourier-Slice Theorem for any angle Θ, express the ray at signed distance s and normal angle Θ in Hessian normal form as x cos Θ + y sin Θ = s [L2B s18]. The Radon projection is then written over the entire 2D plane via the Dirac delta: p(Θ, s) = ∬_{-∞}^{∞} f(x,y) δ(x cos Θ + y sin Θ − s) dx dy [L2B s18]. Taking the 1D Fourier transform with respect to s and integrating over s first uses the delta sifting property to substitute s = x cos Θ + y sin Θ into the exponential, yielding P(Θ, ω) = ∬_{-∞}^{∞} f(x,y) e^{−2πiω(x cos Θ + y sin Θ)} dx dy [L2B s19]. Recognizing this integral as the 2D Fourier transform F(u,v) evaluated at (u, v) = (ω cos Θ, ω sin Θ) establishes P(Θ, ω) = F(ω cos Θ, ω sin Θ): the 1D Fourier transform of a projection at angle Θ equals the 2D Fourier transform of the object along the radial line through the origin at angle Θ [L2B s19, s23].',
    },
    {
      id: 'eq-direct-fourier-fail',
      question:
        'Outline the steps of Direct Fourier Reconstruction (Solution 1) and explain why naive numerical implementation causes strong image artifacts.',
      sourceTag: '[L2B s24–s26 · T4 p3]',
      keyTerms: ['1D FT P_Θ(w)', 'polar coordinates u = w cos Θ, v = w sin Θ', 'dense low frequencies', 'sparse high frequencies', 'Cartesian grid for 2D IFFT', 'interpolation artifacts', 'Linogram / analytical FBP'],
      oneSentence:
        'Direct Fourier Reconstruction inserts 1D projection spectra along polar spokes u = w cos Θ, v = w sin Θ and applies a 2D IFFT, but because radial spokes sample outer high frequencies very sparsely, naive interpolation onto a Cartesian grid causes strong artifacts [L2B s24–s26].',
      fiveLines:
        '1. Compute the 1D FT P_Θ(w) of every projection p_Θ(s) for Θ ∈ [0°, 180°].\n2. Place those values into 2D Fourier space F(u,v) along polar radial spokes u = w cos Θ, v = w sin Θ.\n3. Fast 2D inverse FFT requires samples on a uniform Cartesian grid rather than polar spokes.\n4. Polar spokes are very dense near the origin (low frequencies well sampled) but very sparse in outer regions (high frequencies poorly sampled).\n5. Simple polar-to-Cartesian interpolation therefore creates strong artifacts, motivating either the Linogram method or analytical polar FBP [L2B s24–s26].',
      fullParagraph:
        'By the Fourier-Slice Theorem, Direct Fourier Reconstruction (Solution 1) computes each 1D Fourier transform P_Θ(w) for Θ ∈ [0°, 180°], maps them into F(u,v) at polar positions u = w cos Θ and v = w sin Θ, and applies an inverse 2D Fourier transform to recover f(x,y) [L2B s24]. While theoretically elegant, its direct numerical implementation hits a severe geometric obstacle: measured Fourier data lie exclusively on radial polar spokes, packed densely near the origin (low spatial frequencies well defined) yet fanning out sparsely at larger radii (high spatial frequencies poorly sampled) [L2B s26]. Because a fast 2D IFFT demands a Cartesian grid, converting polar samples via simple interpolation introduces strong artifacts [L2B s24, s26]. Avoiding these requires either the specialized Linogram method or analytical polar evaluation of the inverse 2D FT — yielding Filtered Backprojection [L2B s26–s27].',
    },
    {
      id: 'eq-radon-hessian-sinogram',
      question:
        'Why do we use Hessian normal form instead of arbitrary lines for the Radon transform, why does Θ span only [0°, 180°], and why is the resulting plot called a Sinogram?',
      sourceTag: '[L2B s7–s14 · T4 p1–p2]',
      keyTerms: ['unique ordering / no duplicate lines', 'e·r = s', 'parallel rays for fixed Θ', '0° to 180°', 'sinusoidal curve'],
      oneSentence:
        'Hessian normal form r·e = s uniquely indexes every 2D line once (grouping parallel rays at fixed Θ over [0°, 180°] via p(Θ+π, −s) = p(Θ, s)), and plotting p(Θ, s) is called a Sinogram because every off-center point traces a sine wave s(Θ) = x₀ cos Θ + y₀ sin Θ [L2B s7–s14 · T4 p1].',
      fiveLines:
        '1. Integrating along arbitrary lines through all points risks counting identical lines repeatedly.\n2. Hessian normal form specifies each line uniquely by unit normal e = (cos Θ, sin Θ) and signed distance s via x cos Θ + y sin Θ = s.\n3. Fixing Θ produces a bundle of parallel rays forming one projection p_Θ(s).\n4. Spanning Θ ∈ [0°, 180°] and s ∈ (−∞, ∞) covers every 2D line once because (Rf)(Θ + π, −s) = (Rf)(Θ, s).\n5. Plotting p(Θ, s) is called a Sinogram because an off-center object at (x₀, y₀) traces a sinusoidal curve s(Θ) = x₀ cos Θ + y₀ sin Θ [L2B s7–s14 · T4 p1].',
      fullParagraph:
        'A naive attempt to integrate over arbitrary lines through every point in 2D risks integrating identical lines multiple times [L2B s7]. Hessian normal form solves this by specifying each line with a unit vector e = (cos Θ, sin Θ) and signed perpendicular distance s so that r·e = x cos Θ + y sin Θ = s [L2B s7–s8, s18]. For any fixed angle Θ, varying s generates a complete bundle of parallel rays — forming one projection p_Θ(s) matching translate-rotate parallel-beam scans [L2B s7, s9–s10]. Letting Θ span [0°, 180°] and s span (−∞, ∞) covers every 2D line exactly once, since by symmetry (Rf)(Θ + π, −s) = (Rf)(Θ, s) angles beyond 180° merely traverse the same parallel rays in reverse [L2B s8, s10 · T4 p1]. Plotting p(Θ, s) is called a Sinogram because any off-center point or circular ball at (x₀, y₀) projects onto s(Θ) = x₀ cos Θ + y₀ sin Θ, tracing a clean sinusoidal curve across the diagram [L2B s10, s14].',
    },
  ],
  commonMistakes: [
    {
      id: 'cm-t7-360',
      misconception: 'Thinking a parallel-beam Sinogram needs Θ ∈ [0°, 360°] to cover all 2D lines.',
      correction:
        'For parallel rays, Θ ∈ [0°, 180°] with signed s ∈ (−∞, ∞) already covers every 2D line once because (Rf)(Θ + π, −s) = (Rf)(Θ, s) [L2B s8, s10 · T4 p1].',
      sourceTag: '[L2B s8, s10 · T4 p1]',
    },
    {
      id: 'cm-t7-polar',
      misconception: 'Reversing polar sampling density ("high frequencies are dense near the origin").',
      correction:
        'The origin (0, 0) is DC / LOW spatial frequency (densely sampled by all radial spokes); outer radii are HIGH spatial frequencies (sparsely sampled) [L2B s26].',
      sourceTag: '[L2B s26]',
    },
    {
      id: 'cm-t7-sino-vs-ft',
      misconception: 'Confusing the Sinogram p(Θ, s) with the 2D Fourier transform F(u,v).',
      correction:
        'The Sinogram p(Θ, s) is in spatial Radon space; taking the 1D FT along s for each Θ maps each projection onto a radial slice of 2D Fourier space F(u,v) [L2B s10, s19–s22].',
      sourceTag: '[L2B s10, s19–s22]',
    },
    {
      id: 'cm-t7-theta0',
      misconception: 'Claiming the Fourier-Slice Theorem only holds at Θ = 0°.',
      correction:
        'Slide 17 starts with Θ = 0° (P₀(u) = F(u,0)) for clarity, then proves via rotational symmetry and the general Dirac-delta proof (s18–s19) that P(Θ,ω) = F(ω cos Θ, ω sin Θ) holds for EVERY Θ.',
      sourceTag: '[L2B s17–s19]',
    },
  ],
  quiz: [
    {
      id: 'q-t7-radon-year',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Remember',
      prompt: 'According to Johann Radon’s 1917 theorem (`L2B s5–s6`), under what condition can a 2D integrable object distribution $f(x,y)$ be determined *exactly*?',
      options: [
        'From a single projection at $\\Theta = 0^\\circ$',
        'From an infinite number of its definite line integrals within its domain',
        'Only if $f(x,y)$ is constant everywhere',
        'Only if the scanner uses conical beams',
      ],
      correctIndex: 1,
      explanation:
        'Radon (1917) proved that $f(x,y)$ is exactly determined by an infinite number of its definite line integrals; finite $N_p$ measurements yield an approximation [L2B s5–s6].',
      sourceTag: '[L2B s5–s6]',
    },
    {
      id: 'q-t7-hessian-eq',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Remember',
      prompt: 'Which equation expresses a straight ray at normal angle $\\Theta$ and signed distance $s$ from the origin in Hessian normal form?',
      options: [
        '$x\\sin\\Theta - y\\cos\\Theta = s$',
        '$x\\cos\\Theta + y\\sin\\Theta = s$',
        '$x^2 + y^2 = s^2$',
        '$x\\tan\\Theta + y = s$',
      ],
      correctIndex: 1,
      explanation:
        'With unit normal $\\vec{e} = (\\cos\\Theta, \\sin\\Theta)$ and $\\vec{r} = (x,y)$, $\\vec{r}\\cdot\\vec{e} = s$ gives $x\\cos\\Theta + y\\sin\\Theta = s$ [L2B s7, s18].',
      sourceTag: '[L2B s7, s18]',
    },
    {
      id: 'q-t7-sinogram-ball',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Apply',
      prompt: 'What shape does a single small circular ball located off-center at $(x_0, y_0) \\neq (0,0)$ trace in the Sinogram $p(\\Theta, s)$ over $\\Theta \\in [0^\\circ, 180^\\circ]$?',
      options: [
        'A single isolated dot',
        'A horizontal straight line at $s = 0$',
        'A smooth sinusoidal curve $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$',
        'A circle centered at $(90^\\circ, 0)$',
      ],
      correctIndex: 2,
      explanation:
        'As $\\Theta$ rotates from $0^\\circ$ to $180^\\circ$, the projected offset follows $s(\\Theta) = x_0\\cos\\Theta + y_0\\sin\\Theta$, giving the Sinogram its name [L2B s10, s14].',
      sourceTag: '[L2B s10, s14]',
    },
    {
      id: 'q-t7-fst-identity',
      topicId: 'radon-sinogram-fourier',
      type: 'mcq',
      bloomLevel: 'Understand',
      prompt: 'What does the Fourier-Slice Theorem state for the 1D Fourier transform $P(\\Theta, \\omega)$ of projection $p(\\Theta, s)$?',
      options: [
        '$P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ — a radial line through the origin of 2D FT $F(u,v)$',
        '$P(\\Theta, \\omega) = F(\\omega, \\Theta)$ — a Cartesian row of $F(u,v)$',
        '$P(\\Theta, \\omega) = \\frac{1}{|\\omega|} F(0, 0)$',
        '$P(\\Theta, \\omega) = f(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$ in spatial coordinates',
      ],
      correctIndex: 0,
      explanation:
        'The Dirac-delta proof on Slide 19 shows $P(\\Theta, \\omega) = F(\\omega\\cos\\Theta, \\omega\\sin\\Theta)$, filling out a radial spoke through the origin of $F(u,v)$ at angle $\\Theta$ [L2B s19, s23].',
      sourceTag: '[L2B s19, s23]',
    },
    {
      id: 'q-t7-linogram-term',
      topicId: 'radon-sinogram-fourier',
      type: 'fill-term',
      bloomLevel: 'Remember',
      prompt: 'Slide `L2B s26` notes that the correct Fourier-space coordinate-conversion procedure (avoiding simple-interpolation artifacts) leads to the so-called _______ method. (One word)',
      acceptedAnswers: ['linogram', 'linogram method'],
      hint: 'Starts with L; combines line + gram.',
      explanation:
        'Slide `L2B s26` explicitly names the Linogram method as the rigorous Fourier-space resampling approach before introducing analytical polar evaluation (FBP).',
      sourceTag: '[L2B s26]',
    },
    {
      id: 'q-t7-polar-density-tf',
      topicId: 'radon-sinogram-fourier',
      type: 'true-false',
      bloomLevel: 'Understand',
      prompt: 'When filling 2D Fourier space $F(u,v)$ via radial spokes in Direct Fourier Reconstruction, high spatial frequencies in the outer region are densely sampled while low frequencies near the origin are sparse.',
      correctAnswer: false,
      justificationKey: 'low frequencies near the origin are densely sampled while outer high frequencies are sparse',
      explanation:
        'False — it is the exact opposite! Radial spokes converge densely near the origin (low spatial frequencies) and spread sparsely in outer regions (high spatial frequencies) [L2B s26].',
      sourceTag: '[L2B s26]',
    },
    {
      id: 'q-t7-match',
      topicId: 'radon-sinogram-fourier',
      type: 'match-pairs',
      bloomLevel: 'Understand',
      prompt: 'Match each analytical CT concept to its exact Slide `L2B s5–s26` role.',
      pairs: [
        { left: 'Projection p_Θ(s) (fixed Θ)', right: 'One column of the Sinogram across variable distance s' },
        { left: 'Dirac delta δ(x cos Θ + y sin Θ − s)', right: 'Turns line integral into 2D integral for the FST proof' },
        { left: 'Origin of 2D Fourier space F(0,0)', right: 'Densely sampled low-frequency region where all spokes cross' },
        { left: 'Simple polar-to-Cartesian interpolation', right: 'Causes strong reconstruction artifacts in Direct 2D IFFT' },
      ],
      explanation:
        'Matches Lecture 2 Part B slides s10 (projection), s18–s19 (Dirac delta proof), and s24–s26 (polar sampling & interpolation artifacts).',
      sourceTag: '[L2B s10, s18–s26]',
    },
    {
      id: 'q-t7-order-fst',
      topicId: 'radon-sinogram-fourier',
      type: 'order-steps',
      bloomLevel: 'Apply',
      prompt: 'Order the steps of Direct Fourier Reconstruction (Solution 1 on Slide `L2B s24`).',
      correctOrder: [
        'Measure parallel-beam projections p_Θ(s) for all Θ ∈ [0°, 180°]',
        'Compute the 1D Fourier transform P_Θ(w) of each projection',
        'Insert P_Θ(w) into 2D Fourier matrix F(u,v) at polar coordinates u = w cos Θ, v = w sin Θ',
        'Convert polar samples to a Cartesian grid and compute the inverse 2D FFT to recover f(x,y)',
      ],
      explanation:
        'Slide `L2B s24` lists this exact 4-step pipeline for Solution 1 and immediately highlights the polar-to-Cartesian interpolation bottleneck.',
      sourceTag: '[L2B s24]',
    },
  ],
  explainBack: [
    {
      id: 'eb-t7-fst-intuition',
      prompt:
        'Explain the Fourier-Slice Theorem in plain language first, then walk through why the Θ = 0 case immediately generalizes to any angle Θ.',
      sourceTag: '[L2B s17–s23 · T4 p3]',
      modelAnswer:
        'Taking the 1D Fourier transform of a CT projection at angle Θ gives the exact values of the object’s 2D Fourier transform along a radial line through the origin at that same angle Θ. At Θ = 0, integrating f(x,y) over y and taking the 1D FT over x sets v = 0 in the 2D FT definition, yielding P₀(u) = F(u,0). Because rotating the coordinate system by −Θ does not change the physics (proved generally via the Dirac delta), P(Θ,ω) = F(ω cos Θ, ω sin Θ) holds for all angles.',
      rubricPoints: [
        'States that 1D FT of projection equals central radial slice of 2D FT.',
        'Shows Θ = 0 case P₀(u) = F(u, 0).',
        'Explains coordinate rotation invariance / Dirac-delta generalization P(Θ,ω) = F(ω cos Θ, ω sin Θ).',
      ],
    },
    {
      id: 'eb-t7-why-not-direct-ft',
      prompt:
        'If the Fourier-Slice Theorem fills the entire 2D Fourier plane F(u,v), why do clinical CT scanners NOT just run a simple 2D inverse FFT directly?',
      sourceTag: '[L2B s24–s26 · T4 p3]',
      modelAnswer:
        'The Fourier-Slice Theorem delivers samples on polar radial spokes, which are packed densely near the origin (low spatial frequencies) but become very sparse in the outer plane (high spatial frequencies). Standard fast 2D IFFT requires a Cartesian grid, and simple interpolation across the sparse outer spokes causes strong image artifacts. Avoiding these requires either the Linogram method or analytical polar integration, which leads directly to Filtered Backprojection.',
      rubricPoints: [
        'Contrasts polar radial spokes with the Cartesian grid needed by 2D IFFT.',
        'Identifies dense low-frequency center vs. sparse high-frequency outer region.',
        'Mentions strong interpolation artifacts and remedies (Linogram or analytical FBP).',
      ],
    },
  ],
  flaggedSlides: [
    {
      sourceTag: '[L2B s8]',
      issue:
        'Slide uses the reversed membership symbol `∀ Θ ∋ [0..180°]` instead of standard `∀ Θ ∈ [0°, 180°]`.',
    },
    {
      sourceTag: '[L2B s19]',
      issue:
        'Red highlight box contains a minor stray right bracket `P(Θ, ω)]` (standard notation is `P(Θ, ω) = F(ω cos Θ, ω sin Θ)`).',
    },
  ],
};
