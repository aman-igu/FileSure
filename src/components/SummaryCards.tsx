interface SummaryCardsProps {
  total: number;
  valid: number;
  invalid: number;
  companies: number;
  llps: number;
}

function SummaryCards({
  total,
  valid,
  invalid,
  companies,
  llps,
}: SummaryCardsProps) {
  const cards = [
    { title: "Total Identifiers", value: total, color: "text-slate-900" },
    { title: "Valid", value: valid, color: "text-green-600" },
    { title: "Invalid", value: invalid, color: "text-red-600" },
    { title: "Companies", value: companies, color: "text-blue-600" },
    { title: "LLPs", value: llps, color: "text-purple-600" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm sm:px-4 sm:py-3"
        >
          <p className="text-xs text-slate-500">{card.title}</p>
          <p className={`text-xl font-bold sm:text-2xl ${card.color}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;