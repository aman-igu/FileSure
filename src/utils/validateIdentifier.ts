import type { ValidationResult } from "../types";
import { validateCIN } from "./validateCIN";
import { validateLLPIN } from "./validateLLPIN";

export function validateIdentifier(input: string): ValidationResult {
  const value = input.trim().toUpperCase();

  // Complete LLPIN shape first, since it may also start with L or U
  if (/^[A-Z]{3}-?\d{4}$/.test(value)) {
    return validateLLPIN(value);
  }

  // CIN: 21 characters, or L/U followed by a digit
  if (value.length === 21 || /^[LU]\d/.test(value)) {
    return validateCIN(value);
  }

  // Partial or slightly wrong LLPIN
  if (/^[A-Z]{1,4}-?\d{0,5}$/.test(value)) {
    return validateLLPIN(value);
  }

  return {
    input: value,
    valid: false,
    entityType: "Unknown",
    errors: [
      "Unrecognized identifier: expected a 21-character CIN or an LLPIN like AAA-1234.",
    ],
  };
}