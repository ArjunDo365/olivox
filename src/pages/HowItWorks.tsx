import "../assets/css/styles.css";

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="container">
      <div className="section-header">
        <div className="section-eyebrow">How it works</div>
        <h2 className="section-title">
          One platform for <span>speech, understanding, and action</span>.
        </h2>
        <p className="section-subtitle">
          Olivox orchestrates real‑time speech, LLMs, and your systems of
          record.
        </p>
      </div>
      <div className="how-grid">
        <ol className="how-steps">
          <li className="how-step">
            <div className="how-step-index">1</div>
            <div className="how-step-body">
              <h3>Connect telephony</h3>
              <p>Provision phone numbers or plug into SIP.</p>
            </div>
          </li>
          <li className="how-step">
            <div className="how-step-index">2</div>
            <div className="how-step-body">
              <h3>Define intents & flows</h3>
              <p>Use flow builder or JSON DSL to define intents.</p>
            </div>
          </li>
          <li className="how-step">
            <div className="how-step-index">3</div>
            <div className="how-step-body">
              <h3>Integrate your data</h3>
              <p>Connect CRMs and APIs for real-time actions.</p>
            </div>
          </li>
          <li className="how-step">
            <div className="how-step-index">4</div>
            <div className="how-step-body">
              <h3>Monitor & scale</h3>
              <p>Measure containment and CSAT, then scale.</p>
            </div>
          </li>
        </ol>
        <aside className="how-grid-sidecard">
          <strong>Built to be operated—not just demoed.</strong>
          <span>
            Every call is captured as a structured trace—audio, transcripts,
            events, and decisions.
          </span>
          <div className="how-grid-metrics">
            <div className="metric">
              <strong>98%</strong>
              <span>Intent accuracy</span>
            </div>
            <div className="metric">
              <strong>70%</strong>
              <span>Self‑service containment</span>
            </div>
            <div className="metric">
              <strong>&lt;350ms</strong>
              <span>Avg latency</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default HowItWorks;
