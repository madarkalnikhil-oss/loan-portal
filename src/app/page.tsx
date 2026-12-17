export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/">Northstar <strong>Bank</strong></a>
        <a className="nav-link" href="/apply">Apply for a loan</a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">PERSONAL LOANS</span>
          <h1>Funding for the life you&apos;re building.</h1>
          <p>
            Apply securely, receive an instant eligibility decision, and
            understand every result before you proceed.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/apply">
              Start application
            </a>
            <a className="button button-secondary" href="#how-it-works">
              How it works
            </a>
          </div>
        </div>
        <div className="hero-panel">
          <span>Typical loan range</span>
          <strong>₹50K - ₹25L</strong>
          <div className="panel-rule" />
          <div className="panel-grid">
            <div><span>Interest</span><strong>From 12%</strong></div>
            <div><span>Tenure</span><strong>Up to 84 months</strong></div>
          </div>
        </div>
      </section>

      <section className="steps" id="how-it-works">
        <article><span>01</span><h2>Tell us about yourself</h2><p>Complete the secure application form.</p></article>
        <article><span>02</span><h2>Check eligibility</h2><p>We calculate EMI and debt-to-income ratio.</p></article>
        <article><span>03</span><h2>Review the decision</h2><p>Eligible, rejected, or manual review.</p></article>
      </section>
    </main>
  );
}
