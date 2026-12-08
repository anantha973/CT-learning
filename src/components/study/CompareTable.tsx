import type { CompareTableData } from '../../types/study';
import { RichText } from './MathFormula';

interface CompareTableProps {
  data: CompareTableData;
}

export function CompareTable({ data }: CompareTableProps) {
  return (
    <section
      aria-label={data.title}
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden print-break-inside-avoid"
    >
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          <RichText text={data.title} />
        </h3>
        {data.caption && (
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <RichText text={data.caption} />
          </p>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
              <th className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                Criterion
              </th>
              {data.columns.map((col, idx) => (
                <th
                  key={idx}
                  className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100"
                >
                  <RichText text={col} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {data.rows.map((row, rIdx) => (
              <tr key={rIdx} className="align-top">
                <th
                  scope="row"
                  className="py-3.5 px-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap"
                >
                  <div>
                    <RichText text={row.criterion} />
                  </div>
                  {row.sourceTag && (
                    <div className="font-mono text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                      {row.sourceTag}
                    </div>
                  )}
                </th>
                {row.values.map((val, cIdx) => (
                  <td
                    key={cIdx}
                    className="py-3.5 px-4 text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <RichText text={val} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
