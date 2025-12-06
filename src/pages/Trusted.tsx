import React from "react";
import "../assets/css/styles.css";

const Trusted = () => {
  return (
    <section className="trusted container">
      <div className="trusted-inner">
        <div className="trusted-label">
            Trusted by CX-first teams across:
          </div>
          <div className="trusted-logos">
            <div className="trusted-logo-pill">
              <span></span>
              Direct‑to‑Consumer
            </div>
            <div className="trusted-logo-pill">
              <span></span>
              Fintech &amp; Banking
            </div>
            <div className="trusted-logo-pill">
              <span></span>
              Healthcare &amp; Clinics
            </div>
            <div className="trusted-logo-pill">
              <span></span>
              SaaS &amp; B2B
            </div>
          </div>
      </div>
    </section>
  );
};

export default Trusted;
