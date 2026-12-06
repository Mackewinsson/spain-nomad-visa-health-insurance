import type { ComparisonTableData } from "@/types/seo";

interface ComparisonTableProps {
  table: ComparisonTableData;
}

export function ComparisonTable({ table }: ComparisonTableProps) {
  return (
    <section className="max-w-full">
      <div className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full border-collapse text-left text-sm">
          <caption className="border-b border-slate-200 bg-white px-5 py-4 text-left text-base sm:text-lg font-bold text-slate-900">
            {table.caption}
          </caption>
          <thead className="border-b border-slate-200 bg-slate-100 text-xs uppercase tracking-wide text-slate-700">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="px-4 py-3.5 font-bold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  row.highlighted
                    ? "bg-teal-50/70 font-medium text-slate-900"
                    : "hover:bg-slate-50 text-slate-600 transition-colors"
                }
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3.5 ${
                      cellIndex === 0 ? "font-bold text-slate-900 whitespace-nowrap" : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote ? (
        <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">{table.footnote}</p>
      ) : null}
    </section>
  );
}
