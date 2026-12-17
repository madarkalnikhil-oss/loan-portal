import { describe, expect, it } from "vitest";
import {
  calculateDti,
  calculateEstimatedEmi,
  processLoanApplication,
  type ApplicationInput,
} from "./loanRules";

const validApplication: ApplicationInput = {
  customerId: "CUST-1001",
  customerName: "Test Customer",
  age: 30,
  monthlyIncome: 50000,
  employmentStatus: "Employed",
  loanAmount: 500000,
  loanTenure: 36,
  creditScore: 750,
  existingMonthlyEmi: 3000,
  documentStatus: "Verified",
};

describe("loan processing rules", () => {
  it("calculates estimated EMI", () => {
    const emi = calculateEstimatedEmi(500000, 36, 0.12);
    expect(emi).toBeGreaterThan(15000);
    expect(emi).toBeLessThan(17000);
  });

  it("calculates debt-to-income ratio", () => {
    expect(calculateDti(3000, 3000, 10000)).toBeCloseTo(0.6);
  });

  it("marks a strong application eligible", () => {
    expect(processLoanApplication(validApplication).classification).toBe(
      "Eligible",
    );
  });

  it("rejects DTI above 60%", () => {
    const decision = processLoanApplication({
      ...validApplication,
      monthlyIncome: 30000,
      existingMonthlyEmi: 15000,
      loanAmount: 1000000,
      loanTenure: 12,
    });
    expect(decision.classification).toBe("Rejected");
    expect(decision.rejectionReasons).toContain(
      "Debt-to-income ratio exceeds 60%",
    );
  });

  it("sends incomplete applications to manual review", () => {
    const decision = processLoanApplication({
      ...validApplication,
      customerId: "",
      documentStatus: "Pending",
    });
    expect(decision.classification).toBe("Manual Review");
    expect(decision.reviewDetails.length).toBeGreaterThan(0);
  });

  it("rejects a low credit score", () => {
    const decision = processLoanApplication({
      ...validApplication,
      creditScore: 600,
    });
    expect(decision.classification).toBe("Rejected");
    expect(decision.rejectionReasons).toContain("Credit score below 650");
  });
});
