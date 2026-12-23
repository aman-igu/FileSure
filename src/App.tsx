import { useState } from "react";
import { processIdentifiers } from "./utils/processIdentifiers";
import { downloadCsv } from "./utils/downloadCsv";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import SummaryCards from "./components/SummaryCards";
import ResultsTable from "./components/ResultsTable";

function App() {
  const [input, setInput] = useState("");
  const [invalidOnly, setInvalidOnly] = useState(false);
  const [limit, setLimit] = useState(100);

  const results = processIdentifiers(input);

  const total = results.length;
  const valid = results.filter((r) => r.valid).length;
  const invalid = total - valid;
  const companies = results.filter((r) => r.entityType === "Company").length;
  const llps = results.filter((r) => r.entityType === "LLP").length;

  const shown = invalidOnly ? results.filter((r) => !r.valid) : results;
  const visible = shown.slice(0, limit);
  const nothingInvalid = invalidOnly && total > 0 && shown.length === 0;

  const handleInputChange = (value: string) => {
    setInput(value);
    setLimit(100);
    if (!value) setInvalidOnly(false);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-8">
        <p className="text-slate-600">
          Find out what a CIN or LLPIN says about a company or LLP.
        </p>

        <InputPanel input={input} onInputChange={handleInputChange} />

        {total > 0 && (
          <>
            <SummaryCards
              total={total}
              valid={valid}
              invalid={invalid}
              companies={companies}
              llps={llps}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={invalidOnly}
                  onChange={(e) => {
                    setInvalidOnly(e.target.checked);
                    setLimit(100);
                  }}
                />
                Invalid only
              </label>
              <p className="text-sm text-slate-500">
                Showing {visible.length} of {shown.length}
              </p>
              <button
                type="button"
                onClick={() => downloadCsv(shown)}
                disabled={shown.length === 0}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40"
              >
                Download CSV
              </button>
            </div>
          </>
        )}

        {nothingInvalid ? (
          <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-slate-500">
            No invalid identifiers. Everything passed the format check.
          </p>
        ) : (
          <>
            {/* Tablet and laptop: table */}
            <div className="hidden md:block">
              <ResultsTable results={visible} />
            </div>

            {/* Phone: cards */}
            <div className="space-y-3 md:hidden">
              {total === 0 ? (
                <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-slate-500">
                  Paste a CIN or LLPIN above to see what it means.
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  Format check only. It doesn’t confirm that the entity exists.
                </p>
              )}

              {visible.map((result, index) => (
                <div
                  key={`${result.input}-${index}`}
                  className="rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="min-w-0 break-all font-mono font-medium">
                      {result.input}
                    </span>
                    <span
                      className={`shrink-0 font-semibold ${
                        result.valid ? "text-green-700" : "text-red-700"
                      }`}
                    >
                      {result.valid ? "Valid" : "Invalid"}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-500">
                    Entity type: {result.entityType}
                  </p>

                  {result.entityType === "LLP" && result.valid && (
                    <p className="mt-1 text-sm italic text-slate-500">
                      State, year, type and listing are not encoded in an LLPIN.
                    </p>
                  )}

                  {result.details && (
                    <div className="mt-1 text-sm text-slate-500">
                      <p>Listing: {result.details.listingStatus ?? "—"}</p>
                      <p>State: {result.details.state ?? "—"}</p>
                      <p>Year: {result.details.incorporationYear ?? "—"}</p>
                      <p>Company type: {result.details.companyType ?? "—"}</p>
                    </div>
                  )}

                  {result.errors.length > 0 && (
                    <ul className="mt-2 list-inside list-disc text-sm text-red-600">
                      {result.errors.map((error, i) => (
                        <li key={i}>{error}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {visible.length < shown.length && (
              <button
                type="button"
                onClick={() => setLimit(limit + 100)}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 text-sm font-semibold text-slate-700"
              >
                Show 100 more
              </button>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;