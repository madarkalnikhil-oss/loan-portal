"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function ApplyPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message ?? "Unable to submit application.");
      }

      router.push(`/application/${result.id}`);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to submit application.",
      );
      setSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="/">Northstar <strong>Bank</strong></a>
        <a className="nav-link" href="/">Back to home</a>
      </nav>

      <div className="form-layout">
        <aside className="form-aside">
          <span className="eyebrow">NEW APPLICATION</span>
          <h1>Loan details</h1>
          <p>Complete the form to receive an instant initial decision.</p>
        </aside>

        <form className="form-card" onSubmit={submitApplication}>
          <h2>Applicant information</h2>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="customerId">Customer ID</label>
              <input id="customerId" name="customerId" required placeholder="CUST-1001" />
            </div>
            <div className="field">
              <label htmlFor="customerName">Full name</label>
              <input id="customerName" name="customerName" required placeholder="Rohit Sharma" />
            </div>
            <div className="field">
              <label htmlFor="age">Age</label>
              <input id="age" name="age" type="number" min="18" required />
            </div>
            <div className="field">
              <label htmlFor="monthlyIncome">Monthly income (₹)</label>
              <input id="monthlyIncome" name="monthlyIncome" type="number" min="0" required />
            </div>
            <div className="field">
              <label htmlFor="employmentStatus">Employment status</label>
              <select id="employmentStatus" name="employmentStatus" required>
                <option value="Employed">Employed</option>
                <option value="Self-Employed">Self-Employed</option>
                <option value="Unemployed">Unemployed</option>
                <option value="Student">Student</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="creditScore">Credit score</label>
              <input id="creditScore" name="creditScore" type="number" min="300" max="900" required />
            </div>
            <div className="field">
              <label htmlFor="loanAmount">Loan amount (₹)</label>
              <input id="loanAmount" name="loanAmount" type="number" min="1" required />
            </div>
            <div className="field">
              <label htmlFor="loanTenure">Loan tenure (months)</label>
              <input id="loanTenure" name="loanTenure" type="number" min="1" required />
            </div>
            <div className="field">
              <label htmlFor="existingMonthlyEmi">Existing monthly EMI (₹)</label>
              <input id="existingMonthlyEmi" name="existingMonthlyEmi" type="number" min="0" defaultValue="0" required />
            </div>
            <div className="field">
              <label htmlFor="documentStatus">Document verification</label>
              <select id="documentStatus" name="documentStatus" required>
                <option value="Verified">Verified</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="submit-row">
            <button className="button button-primary button-submit" disabled={submitting}>
              {submitting ? "Processing..." : "Submit application"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
