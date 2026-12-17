import { NextResponse } from "next/server";
import { applicationStore } from "@/lib/applicationStore";
import {
  processLoanApplication,
  type ApplicationInput,
  type EmploymentStatus,
  type DocumentStatus,
} from "@/lib/loanRules";

function numberValue(value: unknown): number {
  if (value === "" || value === null || value === undefined) return NaN;
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

export async function GET() {
  return NextResponse.json({
    applications: [...applicationStore.values()].reverse(),
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  const customerId = String(body.customerId ?? "").trim();
  if (
    [...applicationStore.values()].some(
      (application) =>
        application.customerId.toLowerCase() === customerId.toLowerCase(),
    )
  ) {
    return NextResponse.json(
      { message: "This Customer ID already has an application." },
      { status: 409 },
    );
  }

  const input: ApplicationInput = {
    customerId,
    customerName: String(body.customerName ?? "").trim(),
    age: numberValue(body.age),
    monthlyIncome: numberValue(body.monthlyIncome),
    employmentStatus: String(
      body.employmentStatus ?? "",
    ) as EmploymentStatus,
    loanAmount: numberValue(body.loanAmount),
    loanTenure: numberValue(body.loanTenure),
    creditScore: numberValue(body.creditScore),
    existingMonthlyEmi: numberValue(body.existingMonthlyEmi),
    documentStatus: String(body.documentStatus ?? "") as DocumentStatus,
  };

  const decision = processLoanApplication(input);
  const id = crypto.randomUUID();
  const application = {
    id,
    ...input,
    ...decision,
    createdAt: new Date().toISOString(),
  };

  applicationStore.set(id, application);

  return NextResponse.json(application, { status: 201 });
}
