export type EmploymentStatus =
  | "Employed"
  | "Self-Employed"
  | "Unemployed"
  | "Student";

export type DocumentStatus = "Verified" | "Pending" | "Rejected";

export type ApplicationInput = {
  customerId: string;
  customerName: string;
  age: number;
  monthlyIncome: number;
  employmentStatus: EmploymentStatus;
  loanAmount: number;
  loanTenure: number;
  creditScore: number;
  existingMonthlyEmi: number;
  documentStatus: DocumentStatus;
};

export type Classification = "Eligible" | "Rejected" | "Manual Review";

export type LoanDecision = {
  classification: Classification;
  estimatedEmi: number;
  dtiRatio: number;
  rejectionReasons: string[];
  reviewDetails: string[];
  annualInterestRate: number;
  maxDebtToIncomeRatio: number;
};

export const ANNUAL_INTEREST_RATE = 0.12;
export const MAX_DEBT_TO_INCOME_RATIO = 0.60;

export function calculateEstimatedEmi(
  loanAmount: number,
  loanTenure: number,
  annualInterestRate = ANNUAL_INTEREST_RATE,
): number {
  if (loanAmount <= 0 || loanTenure <= 0) return 0;

  const monthlyRate = annualInterestRate / 12;
  if (monthlyRate === 0) return loanAmount / loanTenure;

  const multiplier =
    (monthlyRate * Math.pow(1 + monthlyRate, loanTenure)) /
    (Math.pow(1 + monthlyRate, loanTenure) - 1);
  return loanAmount * multiplier;
}

export function calculateDti(
  existingMonthlyEmi: number,
  estimatedEmi: number,
  monthlyIncome: number,
): number {
  if (monthlyIncome <= 0) return 0;
  return (existingMonthlyEmi + estimatedEmi) / monthlyIncome;
}

export function processLoanApplication(
  input: ApplicationInput,
): LoanDecision {
  const estimatedEmi = calculateEstimatedEmi(
    input.loanAmount,
    input.loanTenure,
  );
  const dtiRatio = calculateDti(
    input.existingMonthlyEmi,
    estimatedEmi,
    input.monthlyIncome,
  );

  const rejectionReasons: string[] = [];
  const reviewDetails: string[] = [];

  if (!input.customerId.trim()) {
    reviewDetails.push("Customer ID is empty");
  }
  if (!input.customerName.trim()) {
    reviewDetails.push("Customer Name is empty");
  }
  if (!Number.isFinite(input.age) || input.age < 21) {
    reviewDetails.push("Age is missing or below 21");
  }
  if (!Number.isFinite(input.monthlyIncome) || input.monthlyIncome <= 0) {
    reviewDetails.push("Monthly Income is missing or not positive");
  }
  if (!Number.isFinite(input.loanAmount) || input.loanAmount <= 0) {
    reviewDetails.push("Loan Amount is missing or not positive");
  }
  if (
    !Number.isFinite(input.loanTenure) ||
    input.loanTenure <= 0 ||
    !Number.isInteger(input.loanTenure)
  ) {
    reviewDetails.push("Loan Tenure is missing or invalid");
  }
  if (
    !Number.isFinite(input.creditScore) ||
    input.creditScore < 300 ||
    input.creditScore > 900
  ) {
    reviewDetails.push("Credit Score must be between 300 and 900");
  }
  if (
    !Number.isFinite(input.existingMonthlyEmi) ||
    input.existingMonthlyEmi < 0
  ) {
    reviewDetails.push("Existing Monthly EMI is missing or negative");
  }
  if (input.documentStatus !== "Verified") {
    reviewDetails.push("Document Verification Status is not Verified");
  }

  if (reviewDetails.length > 0) {
    return {
      classification: "Manual Review",
      estimatedEmi,
      dtiRatio,
      rejectionReasons,
      reviewDetails,
      annualInterestRate: ANNUAL_INTEREST_RATE,
      maxDebtToIncomeRatio: MAX_DEBT_TO_INCOME_RATIO,
    };
  }

  if (input.monthlyIncome < 25000) {
    rejectionReasons.push("Monthly income below 25000");
  }
  if (input.creditScore < 650) {
    rejectionReasons.push("Credit score below 650");
  }
  if (
    input.employmentStatus !== "Employed" &&
    input.employmentStatus !== "Self-Employed"
  ) {
    rejectionReasons.push("Employment status is not eligible");
  }
  if (dtiRatio > MAX_DEBT_TO_INCOME_RATIO) {
    rejectionReasons.push("Debt-to-income ratio exceeds 60%");
  }

  return {
    classification: rejectionReasons.length === 0 ? "Eligible" : "Rejected",
    estimatedEmi,
    dtiRatio,
    rejectionReasons,
    reviewDetails,
    annualInterestRate: ANNUAL_INTEREST_RATE,
    maxDebtToIncomeRatio: MAX_DEBT_TO_INCOME_RATIO,
  };
}
