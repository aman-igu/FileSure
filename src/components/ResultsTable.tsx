import type { ValidationResult } from "../types";

interface ResultsTableProps {
  results: ValidationResult[];
}

const headings = [
  "Identifier", "Entity", "Status", "Listing",
  "State", "Year", "Company Type", "Notes",
];

function ResultsTable({ results }: ResultsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Validation Results ({results.length})
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Format check only. It doesn’t confirm that the entity exists.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {headings.map((heading) => (
                <th key={heading} className="px-4 py-3">{heading}</th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-slate-600">
            {results.map((result, index) => (
              <tr key={`${result.input}-${index}`} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-4 font-mono font-medium text-slate-800">
                  {result.input}
                </td>
                <td className="px-4 py-4">{result.entityType}</td>
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      result.valid ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                    }`}
                  >
                    {result.valid ? "Valid" : "Invalid"}
                  </span>
                </td>

                {result.entityType === "LLP" && result.valid ? (
                  <td colSpan={4} className="px-4 py-4 italic text-slate-500">
                    Not encoded in an LLPIN
                  </td>
                ) : (
                  <>
                    <td className="px-4 py-4">{result.details?.listingStatus ?? "—"}</td>
                    <td className="px-4 py-4">{result.details?.state ?? "—"}</td>
                    <td className="px-4 py-4">{result.details?.incorporationYear ?? "—"}</td>
                    <td className="px-4 py-4">{result.details?.companyType ?? "—"}</td>
                  </>
                )}

                <td className="min-w-48 px-4 py-4">
                  {result.errors.length > 0 ? (
                    <span className="text-red-600">{result.errors.join(" ")}</span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
              </tr>
            ))}

            {results.length === 0 && (
              <tr>
                <td colSpan={headings.length} className="px-5 py-10 text-center text-slate-500">
                  Paste a CIN or LLPIN above to see what it means.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResultsTable;