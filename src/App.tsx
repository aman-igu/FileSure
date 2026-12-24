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
  const shown = invalidOnly ? results.filter((r) => !r.valid) : results;

  const handleInputChange = (value: string) => {
    setInput(value);
    setLimit(100);
    if (!value) setInvalidOnly(false);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="mx-auto max-w-5xl space-y-4 p-4 sm:p-6">
        <InputPanel input={input} onInputChange={handleInputChange} />

        {total > 0 && (
          <>
            <SummaryCards
              total={total}
              valid={valid}
              invalid={total - valid}
              companies={results.filter((r) => r.entityType === "Company").length}
              llps={results.filter((r) => r.entityType === "LLP").length}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" checked={invalidOnly} onChange={(e) => { setInvalidOnly(e.target.checked); setLimit(100); }} />
                Invalid only
              </label>
              <button type="button" onClick={() => downloadCsv(shown)} disabled={shown.length === 0} className="rounded border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">
                Download CSV
              </button>
            </div>
          </>
        )}

        {total > 0 && shown.length === 0 ? (
          <p className="rounded-md border border-slate-300 bg-white p-6 text-center text-slate-500">
            No invalid identifiers. Everything passed the format check.
          </p>
        ) : (
          <ResultsTable results={shown.slice(0, limit)} />
        )}

        {shown.length > limit && (
          <button type="button" onClick={() => setLimit(limit + 100)} className="w-full rounded border border-slate-300 bg-white py-2 text-sm font-semibold text-slate-700">
            Show 100 more ({shown.length - limit} left)
          </button>
        )}
      </main>
    </div>
  );
}

export default App;