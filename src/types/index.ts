export type EntityType = "Company" | "LLP" | "Unknown";

export interface CompanyDetails {
  listingStatus: "Listed" | "Unlisted";
  industryCode: string;
  stateCode: string;
  state: string;
  incorporationYear: number;
  companyType: string;
  registrationNumber: string;
}

export interface ValidationResult {
  input: string;
  valid: boolean;
  entityType: EntityType;
  errors: string[];
  details?: Partial<CompanyDetails>;
}