import React, { useEffect, useState } from "react";
import "../assets/css/styles.css";

const Pricing = () => {
  const [annual, setAnnual] = useState(false);
  useEffect(() => {
    const elYear = document.getElementById("year");
    if (elYear) elYear.textContent = new Date().getFullYear().toString();
  }, []);

  return (
    <section id="pricing" className="pricing container">
      <div className="pricing-header">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div className="section-eyebrow">Pricing</div>
          <h2 className="section-title">
            Usage-based pricing that <span>scales with every call</span>.
          </h2>
          <p className="section-subtitle">
            Start small and scale up — no per-seat fees.
          </p>
        </div>
        {/* <div className="billing-toggle">
          <div className="billing-toggle-label">
            <span>Monthly</span>
            <label
              className="billing-switch"
              aria-label="Toggle annual billing"
            >
              <input
                type="checkbox"
                checked={annual}
                onChange={(e) => setAnnual(e.target.checked)}
              />
              <div className="billing-knob" />
            </label>
            <span>Annual</span>
          </div>
          <div className="billing-tag">Save up to 20%</div>
        </div> */}
      </div>
      <section className="p-0">
        <div className="container !p-0">
          <div className="glass-card rounded-2xl p-12 md:p-16 text-center reveal">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
              Ready to Power Up Your Business ?
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
              Get AI voice automation that boosts productivity, reduces costs,
              and delivers human-like customer experiences. Talk to our sales
              team to find the perfect plan for your business.
            </p>
            <button
              onClick={() =>
                document
                  .getElementById("cta")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-primary font-bold text-lg px-8 py-4 rounded-lg cta-button inline-block hover:bg-sky-600"
            >
              Connect with our sales team
            </button>
          </div>
        </div>
      </section>
      {/* <article className="industry-panel is-active" id="panel-support">
        <div className="hero-actions no-mb">
          <p className="section-subtitle">Talk to our product specialist</p>

          <button
            className="btn btn-outline"
            onClick={() =>
              document
                .getElementById("cta")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact sales
          </button>
        </div>
      </article> */}
      {/* <div className="pricing-grid">
        <div>
          <article className="pricing-card">
            <div className="pricing-card-header">
              <h3>Launch</h3>
            </div>
            <div className="pricing-price">
              <span className="pricing-amount" id="price-launch-amount">
                {annual ? "$0.18" : "$0.20"}
              </span>
              <span className="pricing-duration">per AI minute</span>
            </div>
            <p className="pricing-desc">Pilot with one or two entry points.</p>
            <ul className="pricing-features">
              <li>Basic routing</li>
              <li>Standard voices</li>
            </ul>
            <div className="pricing-cta-row">
              <button
                className="btn btn-outline"
                onClick={() =>
                  document
                    .getElementById("cta")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Request demo
              </button>
            </div>
          </article>

          <article className="pricing-card pricing-card--primary">
            <div className="pricing-card-header">
              <h3>Scale</h3>
              <span className="pricing-badge">Most popular</span>
            </div>
            <div className="pricing-price">
              <span className="pricing-amount" id="price-scale-amount">
                {annual ? "$0.21" : "$0.25"}
              </span>
              <span className="pricing-duration">per AI minute</span>
            </div>
            <p className="pricing-desc">
              Run multiple agents across contact center.
            </p>
            <ul className="pricing-features">
              <li>Unlimited agents</li>
              <li>Priority support</li>
            </ul>
            <div className="pricing-cta-row">
              <button
                className="btn btn-primary"
                onClick={() =>
                  document
                    .getElementById("cta")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get a tailored quote
              </button>
              <span className="pricing-footnote">
                Volume discounts available
              </span>
            </div>
          </article>
        </div>

        <aside className="pricing-compare">
          <strong>Have complex compliance or volume requirements?</strong>
          <span>
            Enterprise plan adds dedicated infra, SSO, and custom agreements.
          </span>
          <div className="pricing-compare-grid">
            <div className="pricing-compare-item">
              <span>Enterprise</span>
              <small>SOC2, HIPAA BAAs</small>
            </div>
            <div className="pricing-compare-item">
              <span>Custom models</span>
              <small>Fine-tuned LLMs & ASR</small>
            </div>
            <div className="pricing-compare-item">
              <span>Services</span>
              <small>Design & integrations</small>
            </div>
          </div>
        </aside>
      </div> */}
    </section>
  );
};

export default Pricing;
