import { notFound } from "next/navigation";
import { applicationStore } from "@/lib/applicationStore";

export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = applicationStore.get(id);
  if (!application) notFound();

  const statusClass =
    application.classification === "Eligible"
      ? "eligible"
      : application.classification === "Rejected"
        ? "rejected"
        : "manual";

  const title =
    application.classification === "Eligible"
      ? "Application approved"
      : application.classification === "Rejected"
        ? "Application not eligible"
        : "Application under review";

  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="/">Northstar <strong>Bank</strong></a>
        <a className="nav-link" href="/apply">New application</a>
      </nav>

      <div className="result-wrap">
        <section className="result-card">
          <span className={`status-badge ${statusClass}`}>
            {application.classification}
          </span>
          <h1>{title}</h1>
          <code>Application ID: {application.id}</code>

          <div className="metrics">
            <div className="metric">
              <span>Estimated monthly EMI</span>
              <strong>₹{application.estimatedEmi.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
            </div>
            <div className="metric">
              <span>Debt-to-income ratio</span>
              <strong>{(application.dtiRatio * 100).toFixed(2)}%</strong>
            </div>
            <div className="metric">
              <span>Requested loan</span>
              <strong>₹{application.loanAmount.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          {application.rejectionReasons.length > 0 && (
            <>
              <h2>Reasons</h2>
              <ul className="reason-list">
                {application.rejectionReasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </>
          )}

          {application.reviewDetails.length > 0 && (
            <>
              <h2>Items requiring review</h2>
              <ul className="reason-list">
                {application.reviewDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </>
          )}

          <a className="button button-primary" href="/apply">Submit another application</a>
        </section>
      </div>
    </main>
  );
}
