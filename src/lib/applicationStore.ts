import type { ApplicationInput, LoanDecision } from "./loanRules";

export type StoredApplication = ApplicationInput &
  LoanDecision & {
    id: string;
    createdAt: string;
  };

declare global {
  var loanApplicationStore: Map<string, StoredApplication> | undefined;
}

export const applicationStore =
  globalThis.loanApplicationStore ??
  (globalThis.loanApplicationStore = new Map<string, StoredApplication>());
