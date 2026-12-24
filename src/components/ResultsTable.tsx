import type { ValidationResult } from "../types";

// Each CIN is shown cut into its parts; a part that failed turns red.
function Breakdown({ result }: { result: ValidationResult }) {
  const { input, details } = result;
  if (!details) {
    return <p className="break-all font-mono text-base font-semibold text-slate-900">{input}</p>;
  }

  const parts = [
    ["Listing", input.slice(0, 1), details.listingStatus],
    ["Industry", input.slice(1, 6), details.industryCode],
    ["State", input.slice(6, 8), details.state],
    ["Year", input.slice(8, 12), details.incorporationYear],
    ["Company type", input.slice(12, 15), details.companyType],
    ["Registration", input.slice(15), details.registrationNumber],
  ] as const;

  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1.4fr_1fr_2fr_1.2fr]">
      {parts.map(([label, code, meaning]) => (
        <div key={label} className={`border-t-4 pt-2 ${meaning === undefined ? "border-red-500" : "border-blue-600"}`}>
          <dt className="text-xs text-slate-500">{label}</dt>
          <dd className="font-mono text-base font-semibold text-slate-900">{code}</dd>
          <dd className={`text-sm ${meaning === undefined ? "text-red-700" : "text-slate-600"}`}>
            {meaning === undefined ? "Not recognised" : label === "Industry" || label === "Year" || label === "Registration" ? "" : meaning}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ResultsTable({ results }: { results: ValidationResult[] }) {
  if (results.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-slate-300 p-8 text-center text-slate-500">
        Paste an identifier above, or try the example, to see it decoded.
      </p>
    );
  }

  return (
    <section className="space-y-3">
      <p className="text-xs text-slate-500">Format check only. It doesn’t confirm that the entity exists.</p>
      {results.map((result, index) => (
        <article key={`${result.input}-${index}`} className="rounded-md border border-slate-300 bg-white">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2">
            <h2 className="min-w-0 break-all font-mono text-sm text-slate-700">
              {result.input} <span className="font-sans text-slate-500">({result.entityType})</span>
            </h2>
            <span className={`shrink-0 rounded px-2 py-0.5 text-xs font-bold ${result.valid ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
              {result.valid ? "Valid" : "Invalid"}
            </span>
          </div>
          <div className="p-4">
            <Breakdown result={result} />
            {result.entityType === "LLP" && result.valid && (
              <p className="mt-1 text-sm text-slate-500">An LLPIN doesn’t encode state, year, type or listing.</p>
            )}
            {result.errors.map((error) => (
              <p key={error} className="mt-3 text-sm text-red-700">{error}</p>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

export default ResultsTable;