import type { ValidationResult, CompanyDetails } from "../types";
import { STATE_CODES, COMPANY_TYPES } from "./constants";

export function validateCIN(input: string): ValidationResult {
  const cin = input.trim().toUpperCase();

  const errors: string[] = [];

  // 1. Check total length
  if (cin.length !== 21) {
    errors.push(
      `Invalid length: expected 21 characters, received ${cin.length}.`
    );
  }

  // 2. Check listing status
  const listingCode = cin[0];

  if (listingCode !== "L" && listingCode !== "U") {
    errors.push("Invalid listing status: expected L or U.");
  }

  // 3. Check industry code
  const industryCode = cin.substring(1, 6);

  if (!/^\d{5}$/.test(industryCode)) {
    errors.push("Invalid industry code: expected 5 digits.");
  }

  // 4. Check state code
  const stateCode = cin.substring(6, 8);
  const state = STATE_CODES[stateCode];

  if (!/^[A-Z]{2}$/.test(stateCode)) {
    errors.push("Invalid state code: expected 2 letters.");
  } else if (!state) {
    errors.push(`Unrecognized state code: ${stateCode}.`);
  }

  // 5. Check incorporation year
  const yearString = cin.substring(8, 12);
  const year = Number(yearString);

  if (!/^\d{4}$/.test(yearString)) {
    errors.push("Invalid incorporation year: expected 4 digits.");
  } else if (year > new Date().getFullYear()) {
    errors.push("Invalid incorporation year: year cannot be in the future.");
  }  else if (year < 1850) {
    errors.push(`Invalid incorporation year: ${year} is too early.`);
  }

  // 6. Check company classification
  const typeCode = cin.substring(12, 15);
  const companyType = COMPANY_TYPES[typeCode];

  if (!/^[A-Z]{3}$/.test(typeCode)) {
    errors.push("Invalid company classification: expected 3 letters.");
  } else if (!companyType) {
    errors.push(`Unrecognized company classification: ${typeCode}.`);
  }

  // 7. Check registration number
  const registrationNumber = cin.substring(15, 21);

  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push("Invalid registration number: expected 6 digits.");
  }

   // 8. Keep each part that decoded correctly.
  // With the wrong length, positions may be shifted, so show nothing.
  let details: Partial<CompanyDetails> | undefined;

  if (cin.length === 21) {
    details = {
      listingStatus:
        listingCode === "L" ? "Listed" : listingCode === "U" ? "Unlisted" : undefined,
      industryCode: /^\d{5}$/.test(industryCode) ? industryCode : undefined,
      stateCode: state ? stateCode : undefined,
      state,
      incorporationYear:
        /^\d{4}$/.test(yearString) && year >= 1850 && year <= new Date().getFullYear()
          ? year
          : undefined,
      companyType,
      registrationNumber: /^\d{6}$/.test(registrationNumber) ? registrationNumber : undefined,
    };
  }

  return {
    input: cin,
    valid: errors.length === 0,
    entityType: "Company",
    errors,
    details,
  };
}