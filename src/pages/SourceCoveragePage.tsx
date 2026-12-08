import {
  getTopicMeta,
  LECTURE_SOURCES,
  SOURCE_COVERAGE,
} from '../content/curriculum';
import { navigateTo } from '../lib/router';

export function SourceCoveragePage() {
  const totalSlides = LECTURE_SOURCES.reduce((acc, l) => acc + l.slideCount, 0);
  const coveredCount = SOURCE_COVERAGE.filter((r) => r.status === 'covered').length;
  const flaggedCount = SOURCE_COVERAGE.filter((r) => r.status === 'flagged').length;
  const uncoveredCount = SOURCE_COVERAGE.filter((r) => r.status === 'uncovered').length;

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Source-of-Truth Rule 5 · Syllabus Audit
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Source Coverage Matrix
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Every uploaded OvGU lecture PDF, slide count, appendix, and backup slide range
          mapped to its topic page so nothing in the syllabus goes uncovered.
        </p>
      </header>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Lectures Indexed</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {LECTURE_SOURCES.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Slides</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {totalSlides}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Covered Ranges</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {coveredCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Flagged / Uncovered</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-amber-700 dark:text-amber-400">
            {flaggedCount} / {uncoveredCount}
          </p>
        </div>
      </div>

      {LECTURE_SOURCES.length === 0 ? (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            0 Lecture PDFs Received — Password-Protected Upload Blocked
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
            The environment did not receive the encrypted lecture PDFs (password{' '}
            <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
              ct-gr2627
            </code>
            ). Because <code className="font-mono text-xs">STUDY_SPEC.md</code> forbids
            guessing physics or fabricating slide tags, this matrix remains cleanly empty
            until the unlocked PDFs are uploaded.
          </p>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              Next step to populate Source Coverage, Learning Graph, and Topic Stubs
            </p>
            <p>
              Remove the PDF password locally (macOS Preview → File → Export as PDF, or{' '}
              <code className="font-mono text-xs">
                qpdf --password=ct-gr2627 --decrypt in.pdf out.pdf
              </code>
              ) and attach the unlocked PDFs in your next message. Every lecture slide,
              appendix, and backup slide will then be audited and linked here.
            </p>
          </div>
        </section>
      ) : (
        <>
          {/* Lecture Inventory Table */}
          <section aria-labelledby="lecture-inventory-heading" className="space-y-3">
            <h2
              id="lecture-inventory-heading"
              className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
            >
              Lecture Inventory
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Lecture
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Title
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Slides
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Appendices / Backup
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {LECTURE_SOURCES.map((lec) => (
                    <tr key={lec.id}>
                      <td className="py-3 px-4 font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {lec.id}
                      </td>
                      <td className="py-3 px-4 text-slate-800 dark:text-slate-200">
                        <div>{lec.title}</div>
                        <div className="font-mono text-xs text-slate-500">{lec.filename}</div>
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {lec.slideCount}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                        {lec.appendixRange ?? 'None'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Slide Range Mapping Table */}
          <section aria-labelledby="slide-mapping-heading" className="space-y-3">
            <h2
              id="slide-mapping-heading"
              className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
            >
              Slide-Range Coverage
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Source
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Slide Section
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Mapped Topic
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SOURCE_COVERAGE.map((row) => {
                    const topic = row.topicId ? getTopicMeta(row.topicId) : undefined;
                    return (
                      <tr key={row.id}>
                        <td className="py-3 px-4 font-mono text-xs whitespace-nowrap text-slate-700 dark:text-slate-300">
                          [{row.lectureId} {row.slideRange}]
                        </td>
                        <td className="py-3 px-4 text-slate-800 dark:text-slate-200">
                          <div>{row.sectionTitle}</div>
                          {row.note && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {row.note}
                            </p>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {topic ? (
                            <button
                              type="button"
                              onClick={() =>
                                navigateTo({ name: 'topic', topicId: topic.id })
                              }
                              className="text-sky-700 dark:text-sky-400 hover:underline text-left font-medium"
                            >
                              {topic.order}. {topic.shortTitle}
                            </button>
                          ) : (
                            <span className="text-slate-400">Unassigned</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-xs font-medium whitespace-nowrap">
                          {row.status === 'covered' && (
                            <span className="text-emerald-700 dark:text-emerald-400">
                              Covered
                            </span>
                          )}
                          {row.status === 'flagged' && (
                            <span className="text-amber-700 dark:text-amber-400">
                              Check with lecturer
                            </span>
                          )}
                          {row.status === 'uncovered' && (
                            <span className="text-rose-700 dark:text-rose-400">
                              Uncovered
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
