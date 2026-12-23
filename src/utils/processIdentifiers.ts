import { validateIdentifier } from "./validateIdentifier";
import type { ValidationResult } from "../types";

export function processIdentifiers(
  input: string
): ValidationResult[] {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => validateIdentifier(line));
}