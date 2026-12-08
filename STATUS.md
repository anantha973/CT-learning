# STATUS — OvGU Magdeburg CT Theory Exam Study Site

## Lecture PDF Inventory
> **Blocked — 0 unlocked PDF files received in workspace or prompt attachments.**
> Per `STUDY_SPEC.md` and confirmed user decision (*Upload unlocked PDFs first for exact slide tags*), no syllabus definitions, formulas, exam answers, or `[Lx sy]` source tags have been fabricated.
>
> **Action required to promote the Gold Page and generate all topic stubs:**
> Unlock the OvGU lecture PDFs locally (macOS Preview → File → Export as PDF without encryption, or `qpdf --password=ct-gr2627 --decrypt input.pdf output.pdf`) and upload them in the next message.

| Lecture | Filename | Total Slides | Appendices / Backup | Mapped Topics | Status |
| :--- | :--- | :---: | :---: | :--- | :--- |
| *Pending upload* | — | — | — | — | Awaiting unlocked PDFs |

## Topic Status
> Selected Gold Template Topic (confirmed by learner): **Projections, Sinogram, and Filtered Backprojection**.
> Deterministic animated SVG diagram and interactive Canvas MicroSim are built and registered, awaiting unlocked OvGU lecture PDFs to populate verified `[Lx sy]` content across Sections 1–10 + flashcards before promotion to `gold`.

| # | Topic ID | Topic Title | Importance | Skim / Deep | Status |
| :---: | :--- | :--- | :---: | :---: | :--- |
| — | `projections-sinogram-fbp` | Projections, Sinogram, and Filtered Backprojection *(visual engine built; text gated on PDFs)* | TBD from slides | TBD from slides | pending-pdfs |

## Shared Component & Visual Engine Status
- [x] `STUDY_SPEC.md` saved verbatim
- [x] `QuizEngine` — all 5 retrieval formats (MCQ, True/False + justification, Fill the Term, Order the Steps, Match Pairs), Bloom levels, session accuracy, retry missed, and Leitner box transitions
- [x] `Flashcards` — concept-generated deck with English/German terms, Due-only filter, Shuffle, `Space`/`1–5` keyboard shortcuts, wired to Leitner spacing
- [x] `TodayReviewPage` — mixed cross-topic due queue, daily cap, Leitner Box 1–5 summary, live session review & promotion feedback
- [x] `FlowAnimation` — Play, Pause, Step, Reset, speed toggle, arrow-key stepping, and "What to notice" / "What this teaches for the exam" footer notes
- [x] `SimFrame` — deterministic two-zone educational sandbox wrapper with Reset Defaults and exam takeaway notes
- [x] `AnswerBuilder` — locked 1-sentence / 5-line / full-paragraph exam answers with required-terminology match check against learner draft
- [x] `LayeredExplainer`, `SkimBox`, `CompareTable` — complete reusable components with light/dark parity and print-friendly Notes view
- [x] Pluggable `TOPIC_VISUAL_REGISTRY` wired into `TopicPage` Sections 4 & 5
- [x] `RadonFbpFlowDiagram` — 5-step labelled animated SVG reconstruction diagram (`Object → Line Integral → Sinogram → Ramp Filter → Filtered Backprojection`)
- [x] `SinogramFbpSim` — real discrete Radon forward-projection, 2D sinogram, live 1D profile, and Unfiltered / Ram-Lak / Hamming Filtered Backprojection Canvas MicroSim with view count, probe angle sweep, quantum noise toggle, and normalized RMSE readout
- [ ] Lecture PDF ingestion, slide count audit, and Source Coverage matrix (blocked on unlocked PDFs)
- [ ] Module A learning graph & all topic stubs (blocked on unlocked PDFs)
- [ ] Gold Page full Module B Sections 1–10 + flashcards with verified `[Lx sy]` tags and promotion to `gold` (blocked on unlocked PDFs)
