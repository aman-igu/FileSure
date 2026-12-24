interface SummaryCardsProps {
  total: number;
  valid: number;
  invalid: number;
  companies: number;
  llps: number;
}

function SummaryCards({ total, valid, invalid, companies, llps }: SummaryCardsProps) {
  const stats = [
    ["Total", total, "text-slate-900"],
    ["Valid", valid, "text-green-700"],
    ["Invalid", invalid, "text-red-700"],
    ["Companies", companies, "text-slate-900"],
    ["LLPs", llps, "text-slate-900"],
  ] as const;

  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-2 rounded-md border border-slate-300 bg-white px-4 py-3">
      {stats.map(([label, value, color]) => (
        <div key={label} className="flex items-baseline gap-2">
          <dt className="text-sm text-slate-500">{label}</dt>
          <dd className={`font-mono text-lg font-bold ${color}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default SummaryCards;