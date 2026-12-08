# STUDY_SPEC: rulebook for the CT study site

## Learner and exam
Theory exam. Expect: define, explain, compare, list advantages and disadvantages, explain why, describe a process step by step, draw and label a diagram. Little or no calculation. Prioritise conceptual understanding, exact terminology, cause and effect, and well-structured written answers. Goal: understand every topic in detail, or at minimum skim it and feel confident.

## Source-of-truth rules
1. Read ALL uploaded PDFs completely. Never skip slides, appendices or backup slides.
2. Every fact, definition and formula carries a source tag like [L3 s14] (lecture number, slide number). Formulas are copied exactly as on the slides.
3. Anything beyond the slides is visibly labelled "Beyond the slides" and kept short.
4. Unclear or contradictory slides go into a "Check with lecturer or textbook" box. Never guess physics.
5. A Source Coverage page lists every lecture and slide range and which topic page covers it. Nothing may be uncovered.

## Module A: learning graph
Extract every concept (id, name, German term if known, one-line definition, prerequisite ids, source slides). Group into 8 to 14 topics ordered so prerequisites come first. Per topic: title, one-sentence goal, estimated study time (skim and deep), exam importance 1 to 3 based on lecture time given. Store as typed data in src/content/curriculum.

## Module B: topic page template (identical for every topic, in this order)
1. Skim box: 60-second version in 5 to 7 bullets plus 3 must-remember facts.
2. Big picture: small clickable CT-pipeline diagram highlighting this topic.
3. Core explanation in three collapsible layers: plain intuition, technical detail, formulas and edge cases.
4. At least one labelled diagram or flowchart in SVG or Canvas, animated with Play, Step and Reset where a process unfolds.
5. Interactive simulation where the lecture supports one.
6. Compare table for easily confused concepts.
7. Exam answer builder: 3 to 5 likely exam questions, each with a model answer at three lengths (one sentence, five lines, full paragraph), hidden until the learner has tried.
8. Common mistakes and exam traps.
9. Retrieval practice: 8 to 12 questions (multiple choice, true/false with justification, fill the term, order the steps, match pairs), each with explanation, source tag and Bloom level. Distractors reflect real misconceptions.
10. Explain it back: 2 open questions with a text box, then a model answer to compare.
Plus flashcards generated from the topic's concepts.

## Module C: spacing and retrieval engine
Practice testing and spaced practice beat rereading. Confidence rating 1 to 5 per topic and per question. Wrong or low-confidence items are reviewed sooner. Leitner-style boxes with due dates. A Today page shows due items mixed across topics, capped at a sensible daily number. Progress in localStorage with Export and Import as JSON, so progress moves between MacBook, iPad and iPhone.

## Module D: simulations (MicroSims)
Real code (Canvas or SVG) with sliders and buttons, deterministic, runs in the browser, with a one-line "what to notice" caption and a "what this teaches for the exam" note. Technical and physics diagrams are drawn in SVG or Canvas, never generated as images, so labels are correct. Build only what the slides support, plus at most two clearly labelled extras. Candidates: Beer-Lambert attenuation, Hounsfield scale and windowing, scanner geometry and generations, projection to sinogram, backprojection and filtered backprojection, artifacts from cause to effect, dose-noise-resolution trade-off, helical pitch, detectors. Optional on-demand "AI analogy illustration" button using Gemini image generation, captioned "AI illustration for intuition only, not physically exact".

## Module E: design
One distinctive, calm, high-contrast visual direction for medical imaging with light and dark modes. Considered type pairing, restrained palette, one accent colour per topic, consistent spacing. Not a generic template look. Page by page: sidebar on desktop, bottom navigation on phone and iPad, hash routing, Previous and Next by learning-graph order. Fully responsive, large tap targets, print-friendly Notes view, reading progress, per-page contents list. Animation only where it explains something, respect reduced motion. Semantic headings, alt text, good contrast.

## Module F: study coach
Home dashboard: clickable topic map, progress and confidence per topic, due reviews, next recommended action. Study plan: Pass 1 skim all topics via skim boxes, Pass 2 deep read highest-importance topics first, Pass 3 retrieval only. The learner enters the exam date and gets a day-by-day plan. Focus timer (25/5 default, adjustable) on every page. Search across pages, glossary and questions.

## Architecture
React (AI Studio default), TypeScript and Tailwind if available. All content in data files under src/content/topics, one file per topic, separate from components. Shared components live in src/components/study (QuizEngine, FlowAnimation, SimFrame, CompareTable, AnswerBuilder, LayeredExplainer, SkimBox, Flashcards). No external image links.

## Status file
STATUS.md lists each topic with a state: stub, gold, done. Update it at the end of every run. Never leave a topic half-built: finish a topic completely or leave it as stub.

## Quality bar
Precise, source-tagged, no filler, no lorem ipsum, no invented physics. Fewer correct and well-explained items beat many shallow ones. Never shorten later topics because earlier ones were long.
