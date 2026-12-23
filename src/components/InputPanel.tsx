interface InputPanelProps {
  input: string;
  onInputChange: (value: string) => void;
}

const EXAMPLE = [
  "L17110MH1973PLC019786",
  "U72200KA2007PTC043210",
  "AAA-1234",
  "AAA1234",
  "L17110XX1973PLC019786",
].join("\n");

function InputPanel({ input, onInputChange }: InputPanelProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <label htmlFor="identifiers" className="text-lg font-semibold text-slate-900">
        Paste CINs or LLPINs
      </label>
      <p className="mb-3 mt-1 text-sm text-slate-500">
        One per line. Capitals don’t matter.
      </p>

      <textarea
        id="identifiers"
        className="w-full rounded-lg border border-slate-300 p-4 font-mono text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:text-sm"
        rows={6}
        spellCheck={false}
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder={"L17110MH1973PLC019786\nAAA-1234"}
      />

      <div className="mt-3 flex gap-3">
        <button
          type="button"
          onClick={() => onInputChange(EXAMPLE)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Try an example
        </button>
        <button
          type="button"
          onClick={() => onInputChange("")}
          disabled={!input}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default InputPanel;