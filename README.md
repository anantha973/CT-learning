# CT Theory Companion — OvGU Magdeburg

A 100% static, offline-friendly study web app for the **Computed Tomography** written theory exam (*MSc Medical Systems Engineering, Otto-von-Guericke-Universität Magdeburg*). Every explanation, formula, diagram, simulation, and quiz question is anchored to exact lecture and tutorial slide tags (`[L1 s21]`, `[L2B s34]`, `[T1 p2]`, etc.).

---

## How to Use the Site

1. **Follow the 3-Pass Study Method**
   - **Pass 1 (Skim, 6–12 min/topic):** Open topics in prerequisite order (`01` → `08`) and read the **Skim Box** and **Big Picture** diagram. Mark each topic skimmed.
   - **Pass 2 (Deep Study, 18–40 min/topic):** Work through the 3-layer explanation (*Intuition → Technical Detail → Formulas & Edge Cases*), step through the **animated SVG diagram**, experiment with the **interactive MicroSim**, and practice the **Exam Answer Builder** (1-sentence, 5-line, and full-paragraph answers). Rate your confidence (`1–5`).
   - **Pass 3 (Spaced & Interleaved Retrieval):** Use **Today Review** (`#/today`) daily to clear due Leitner Box 1–5 flashcards and quiz items, and run the **Cross-Topic Interleaved Drill** to mix questions across all 8 topics.
2. **Use Timed Exam Mode (`#/exam`)**
   - Pick any subset of topics (or all 8), choose the question counts and countdown timer (`15–60 min`), complete **Part A** (mixed retrieval across MCQ, True/False, Fill-Term, Order-Steps, and Match-Pairs) and **Part B** (written theory prompts), then submit to see your per-topic score breakdown and compare your written answers against all three model lengths.
3. **Print Cheat Sheets & Combined Notes (`#/notes`)**
   - Switch between **One-Page Cheat Sheets** (one dense revision sheet per topic, with automatic print page breaks) and **Combined Full Notes** (every layer, formula, comparison table, and model answer), then click **Print / Save PDF**.
4. **Quick Reference Tools**
   - **Glossary (`#/glossary`):** Searchable English & German CT terms linked back to their topic pages.
   - **Formula Sheet (`#/formulas`):** Verbatim slide equations with variable meanings, *when each formula is used*, and exam takeaways.
   - **Source Coverage (`#/coverage`):** Full audit table mapping all 8 readable lecture/tutorial PDFs (and flagging the corrupt `Tutorial 4.pdf` upload).

---

## How to Back Up & Transfer Your Progress

All study progress (completed passes, topic confidence ratings, Leitner spaced-review history, written exam drafts, exam date, and theme) is stored locally in your browser's `localStorage` under a single versioned key (`ct-study-progress-v1`)—no account or server is needed.

- **Export a Backup:** Click **Sync** in the left sidebar (or the transfer arrows icon in the top bar on mobile/tablet) and select **Export JSON** to download a dated `.json` backup file, or **Copy JSON** to copy it to your clipboard.
- **Restore or Move to Another Device:** Open **Sync** on your laptop or iPad, click **Import JSON** (or paste the JSON text), and your full study state—including Leitner box schedules and written drafts—restores immediately.
- **Tip:** Export a backup once a week or before clearing browser data.

---

## Local Development & Static Build

```bash
npm install
npm run dev      # Local dev server on http://localhost:3000
npm run build    # Static production bundle in dist/
npm run lint     # TypeScript type-check
```
