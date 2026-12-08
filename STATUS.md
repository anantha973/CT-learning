# STATUS — OvGU Magdeburg CT Theory Exam Study Site

## Lecture PDF Inventory
> Audited across all 9 attached files from Winter Term 2026/27 (Prof. Dr. Georg Rose; Tutorials by Dr. rer. medic. Martin Volk & M.Sc. Julius Kley).
> **8 files are valid, readable PDFs (100% audited, 128 total slides/pages).**
> **1 file (`Tutorial 4.pdf`) is CORRUPT / UNREADABLE** — it is a 1,445-byte OvGU SSO web-login HTML error page (*"Stale Request"*) rather than a PDF.

| Tag | Filename | Verified Slides / Pages | Layout / Appendices | Mapped Topics | Status |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `L1` | `CT-1-Einführung_Englisch.pdf` | 30 slides | 15 PDF pages (2 slides/page; s1–s30) | Topics 1–4 | Covered (100%) |
| `L2A` | `CT-2-Reco_engl-t.pdf` | 28 slides | 14 PDF pages (2 slides/page; s1–s28, MATLAB exercise s28) | Topic 6 | Covered (100%) |
| `L2B` | `CT-2-Reco_engl-tmp.pdf` | 51 slides | 26 PDF pages (s1–s47, s49–s52; s48 skipped on deck) | Topics 7–8 | Covered (100%) |
| `N1` | `Introduction-mirko_notes.pdf` | 3 pages | Handwritten L1 notes (13 Oct 2026) | Topics 1–3 | Covered (100%) |
| `N2` | `Lecture-2_mirko-notes.pdf` | 5 pages | Handwritten L2 ART notes (20 & 27 Oct 2026) | Topic 6 | Covered (100%) |
| `T1` | `Tutorial 1.pdf` | 3 pages | Math Refresher (Operators, FT, Convolution) | Topic 5 | Covered (100%) |
| `T2` | `Tutorial2.pdf` | 5 pages | Inverse Problems, Integrals, Linear Algebra | Topic 5 | Covered (100%) |
| `T3` | `Tutorial3.pdf` | 3 pages | Radiography vs. CT, Beer-Lambert, 2×2 ART | Topics 1, 3, 4, 6 | Covered (100%) |
| `T4` | `Tutorial 4.pdf` | 0 slides | **CORRUPT**: 1.4 KB OvGU HTML SSO "Stale Request" page | — | Unreadable (needs re-upload) |

## Topic Status (Prerequisite-Ordered)

| # | Topic ID | Topic Title | Sources | Importance | Skim / Deep | Status |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `ct-intro-motivation` | Clinical Motivation, CT Evolution & Radiography vs. CT | `L1, N1, T3` | 2/3 | 6m / 18m | **`done`** |
| 2 | `xray-physics-scatter` | X-Ray Physics, Scattered Radiation & Anti-Scatter Grids (ASG) | `L1, N1` | 3/3 | 8m / 25m | **`done`** |
| 3 | `attenuation-lambert-beer` | X-Ray Attenuation, Lambert-Beer Law & Tissue Interactions | `L1, N1, T3` | 3/3 | 10m / 30m | **`done`** |
| 4 | `hounsfield-windowing` | Hounsfield Scale (HU) & Gray-Scale Windowing | `L1, T3` | 3/3 | 7m / 20m | **`done`** |
| 5 | `math-foundations-inverse` | Mathematical Foundations: Operators, Fourier, Convolution & Inverse Problems | `T1, T2` | 3/3 | 10m / 35m | **`done`** |
| 6 | `algebraic-reconstruction-art` | Algebraic Reconstruction Technique (ART) & Kaczmarz Method | `L2A, N2, T3` | 3/3 | 10m / 35m | **`done`** |
| 7 | `radon-sinogram-fourier` | Radon Transform, Sinogram & Fourier-Slice Theorem | `L2B` | 3/3 | 10m / 35m | **`done`** |
| 8 | `filtered-backprojection-fbp` | Filtered Backprojection (FBP), Sampling & Reconstruction Kernels | `L2B` | 3/3 | 12m / 40m | **`gold`** |

## Flagged Slides ("Check with lecturer or textbook")
- `[L1 s21]` — Text states *"If the object is homogeneous, i.e. μ = μ(x)"* (spatially varying μ(x) is inhomogeneous).
- `[L1 s22 & s23]` — Symbol τ reused for Transmission (`I/I₀`) on s22 and Photo-Effect (`μ = τ + σ`) on s23.
- `[L1 s25 & s27]` — Minor typos ("Crabon" on s25; "whater" and `μ_Watter` on s27).
- `[L1 s28 vs. s29]` — Minor HU range variations between the s28 bar chart (e.g., fat drawn toward −200 HU, liver ~35–65 HU) and s29 zoomed window labels (fat −80 to −100 HU, liver 50–70 HU).
- `[N1 p2]` — Handwritten note on increasing ASG lamellae reads *"decreases primary radiation absorption"* alongside *"limited due to stability during rotation"*; denser septa physically increase primary-beam attenuation unless thinner septa were meant.
- `[N1 p3]` — Handwritten note writes 20 keV attenuation values as `200 1/m` (lead) and `0.5 1/m` (water), whereas `[L1 s23–s24]` plot linear attenuation in `cm⁻¹`.
- `[L2A s10, s11, s26]` — 3×3 linear system table row `horiz3`/`Waag3` prints `ε_A2` instead of `ε_A3`.
- `[L2A s15]` — 6×4 matrix row 6 (for `μ₂₁ + μ₁₂ = 13`) prints `(0 0 1 1)` instead of `(0 1 1 0)`, and approximates diagonal `√2 ≈ 1`.
- `[L2A s23–s25]` — Equation typos: s23 repeats `ε_A1` & prints `ε_A3` on row 4; s24 repeats `δ_k1`; s25 prints exponent `μ_k^{i+i}`.
- `[N2 p1]` — Student note writes `512² ≈ 1.4 million` (misreading slide `L2A s11` which correctly writes `~1/4 mill.`).
- `[L2B s8]` — Prints reversed membership symbol `∀ Θ ∋ [0..180°]` instead of `∀ Θ ∈ [0..180°]`.
- `[L2B s19]` — Prints a stray closing bracket after `P(Θ, ω)]` (visually verified from PDF screenshot that the 2D FT exponent `e^{-2πi(ux+vy)}` itself is clean).
- `[L2B s34–s35]` — References `(→ slide #57)` which does not exist in this 52-slide deck; slide number 48 is skipped.
- `[L2B s45]` — Prints `ε → 0` limit of `(ε² - (2πs)²) / (ε² + (2πs)²)²` as `-1/2πs²`, whereas algebraically it equals `-1/(4π²s²)` (consistent with Ram-Lak `1/(π²a²k²)` on s50).
- `[T3 p1–p3]` — Running header prints `"CT1: Tutorial 2"` on all 3 pages despite title `"Tutorial 3"`.

## Architecture & Final Audit Checklist
- [x] Pure static Vite + React + TypeScript + Tailwind v4 SPA (zero runtime AI, zero backend server, zero API keys, zero external CDN links)
- [x] Locally bundled KaTeX (`katex` + `katex/dist/katex.min.css`)
- [x] **All 8 of 8 topics complete** (7 `done` + 1 `gold`): every topic includes Module B sections 1–10, flashcards, 5-step animated SVG diagram, deterministic interactive MicroSim, and Learning Graph "See Also" connections
- [x] Complete **Glossary** (47 EN/DE source-tagged terms linked to topics) and **Formula Sheet** (21 verbatim KaTeX slide equations with symbol tables, "When it is used", and exam takeaways)
- [x] **One-Page Cheat Sheets** (per topic + all-8 print stack) and **Print-Friendly Combined Notes** view (`#/notes`)
- [x] **Timed Exam Mode** (`#/exam`): configurable topic mix, countdown clock, mixed retrieval questions across all 5 formats, and written theory prompts revealing 1-sentence, 5-line, and full-paragraph model answers
- [x] **Cross-Topic Interleaved Quiz** wired directly into **Today Review** (`#/today`) and Leitner Boxes 1–5
- [x] **Final Self-Audit Completed**: fixed 5 broken concept `prerequisiteIds`, fixed Convolution Theorem source tag (`T1 p3` → `T1 p2`), fixed `GlossaryPage` KaTeX rendering in term titles, fixed unclosed wrapper `<div>` tags in 3 MicroSims, corrected `L2B s8/s19` audit note against PDF screenshots, and verified 0 remaining broken links, empty sections, or untagged questions across all 71 quiz questions, 50 concepts, 47 glossary entries, and 21 formulas.
