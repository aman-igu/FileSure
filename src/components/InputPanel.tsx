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

const button = "rounded border px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

function InputPanel({ input, onInputChange }: InputPanelProps) {
  return (
    <section className="rounded-md border border-slate-300 bg-white">
      <label htmlFor="ids" className="block border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">
        Paste CINs or LLPINs, one per line
      </label>
      <textarea
        id="ids"
        rows={6}
        spellCheck={false}
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder={"L17110MH1973PLC019786\nAAA-1234"}
        className="block w-full resize-y p-4 font-mono text-base leading-7 text-slate-900 outline-none focus:bg-blue-50 sm:text-sm"
      />
      <div className="flex gap-2 border-t border-slate-200 p-3">
        <button type="button" onClick={() => onInputChange(EXAMPLE)} className={`${button} border-blue-600 bg-blue-600 text-white`}>
          Try an example
        </button>
        <button type="button" onClick={() => onInputChange("")} disabled={!input} className={`${button} border-slate-300 text-slate-700 disabled:opacity-40`}>
          Clear
        </button>
      </div>
    </section>
  );
}

export default InputPanel;