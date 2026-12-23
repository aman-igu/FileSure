import type { ValidationResult } from "../types";

// Quote every cell, and stop Excel treating pasted text as a formula
const cell = (value: string | number) => {
  const text = String(value).replace(/^[=+\-@]/, "'$&");
  return `"${text.replace(/"/g, '""')}"`;
};

export function downloadCsv(results: ValidationResult[]) {
  const header = ["Identifier", "Entity", "Status", "Listing", "State", "Year", "Company Type", "Notes"];

  const rows = results.map((r) => [
    r.input,
    r.entityType,
    r.valid ? "Valid" : "Invalid",
    r.details?.listingStatus ?? "",
    r.details?.state ?? "",
    r.details?.incorporationYear ?? "",
    r.details?.companyType ?? "",
    r.errors.join(" "),
  ]);

  const csv = [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));

  const link = document.createElement("a");
  link.href = url;
  link.download = "cin-check-results.csv";
  link.click();
  URL.revokeObjectURL(url);
}