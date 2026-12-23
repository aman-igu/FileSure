import type { ValidationResult } from "../types";

export function validateLLPIN(input: string): ValidationResult {
  const llpin = input.trim().toUpperCase();

  const errors: string[] = [];

  // Check LLPIN format: AAA-1234
   if (/^[A-Z]{3}\d{4}$/.test(llpin)) {
    errors.push(`Missing hyphen. Did you mean ${llpin.slice(0, 3)}-${llpin.slice(3)}?`);
  } else if (!/^[A-Z]{3}-\d{4}$/.test(llpin)) {
    errors.push("Invalid LLPIN format: expected 3 letters, a hyphen and 4 digits (e.g. AAA-1234).");
  }

  return {
    input: llpin,
    valid: errors.length === 0,
    entityType: "LLP",
    errors,
    details: undefined,
  };
}