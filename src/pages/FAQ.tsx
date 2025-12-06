import React, { useState } from "react";
import "../assets/css/styles.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const items = [
    {
      q: "How do Olivox agents route calls to human agents?",
      a: "Olivox integrates with your existing queueing and routing layer...",
    },
    {
      q: "Which telephony platforms and CRMs do you support?",
      a: "We support SIP, WebRTC, Twilio, Five9, Amazon Connect, Salesforce, HubSpot, Zendesk.",
    },
    {
      q: "Can I control what the AI is allowed to say or access?",
      a: "Yes. Every agent runs with a strict, declarative policy...",
    },
    {
      q: "What about data privacy, security, and compliance?",
      a: "Olivox supports SOC2, HIPAA BAAs, and region-based data residency.",
    },{
      q: "How natural does Olivox sound?",
      a: "Extremely natural. Olivox uses cutting-edge voice models that mimic tone, pacing, emotion, and conversational flow — almost indistinguishable from real humans.",
    },
    {
      q: "Can Olivox integrate with my existing CRM or phone system?",
      a: "Yes. Olivox integrates seamlessly with popular CRMs, telephony systems, ticketing platforms, and custom workflows.",
    },
    {
      q: "Can it handle both inbound and outbound calls?",
      a: "Yes — inbound support + outbound telemarketing + appointment booking + follow-ups.",
    },
  ];

  return (
    <section id="faq" className="faq container">
      <div className="section-header">
        <div className="section-eyebrow">FAQ</div>
        <h2 className="section-title">
          Answers to common <span>voice agent questions</span>.
        </h2>
      </div>
      <div className="faq-grid">
        {/* <div className="faq-intro">
          <p>
            We&rsquo;ve helped teams replace outdated IVRs with AI voice agents
            that customers actually like talking to.
          </p>
          <ul>
            <li>How do voice agents route to humans?</li>
            <li>Will this work with my current telephony stack?</li>
          </ul>
        </div> */}
        <div className="faq-list" role="list">
          {items.map((it, idx) => (
            <article
              key={idx}
              className={`faq-item ${openIndex === idx ? "is-open" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                aria-expanded={openIndex === idx}
              >
                {<span>{it.q}</span>}
                <span className="faq-toggle">›</span>
              </button>
              <div className="faq-answer">{it.a}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
