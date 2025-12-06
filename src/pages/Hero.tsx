import React from "react";
import "../assets/css/styles.css";

const Hero = () => {

  const playSound = () => {
    const audio = new Audio("/sounds/click.mp3");
    audio.play();
  };

  return (
    <section id="hero" className="hero container">
      <div className="hero-grid">
        <div>
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-pill">Live Demo</div>
            <div className="hero-eyebrow-text">Hear Olivox in action</div>
          </div>
          <h1 className="hero-title">
            Deploy <span>human-like AI voice agents</span> across your contact
            center, support, and sales workflows.
          </h1>
          <p className="hero-subtitle">
            Handle calls, qualify leads, and resolve issues with Olivox.
          </p>

          <div className="hero-bullets">
            <div className="chip">
              <span className="chip-dot chip-dot--green" /> Real-time
              transcription
            </div>
            <div className="chip">
              <span className="chip-dot chip-dot--blue" /> Multi-language
            </div>
            <div className="chip">
              <span className="chip-dot" /> PCI-safe redaction
            </div>
          </div>

          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() =>
                document
                  .getElementById("cta")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Book a demo
            </button>
            <button className="btn btn-outline">Contact sales</button>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <div className="hero-meta-pill">↗</div>
              <div className="hero-meta-label">
                <strong>Enterprise ready</strong>
                <span>SSO, SOC2, HIPAA</span>
              </div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-pill">⚡</div>
              <div className="hero-meta-label">
                <strong>Low latency</strong>
                <span>&lt;350ms response</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="hero-demo-card" id="voice-demo">
            <div className="hero-demo-header">
              <div className="hero-demo-title">Live voice demo</div>
              <div className="hero-demo-status">
                <span className="hero-demo-status-dot" />
                Demo mode
              </div>
            </div>

            <div className="hero-demo-main">
              <div className="hero-waveform">
                <div className="hero-waveform-overlay" />
                <div className="hero-waveform-bars cursor-pointer" onClick={playSound}>
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div
                      key={i}
                      className="hero-bar"
                      style={{ height: `${20 + (i % 6) * 8}px` }}
                    />
                  ))}
                </div>
                <div className="hero-waveform-mic " >
                  <div className="hero-mic-icon" aria-hidden>
                    🎤
                  </div>
                </div>

                <div className="hero-demo-tag">
                  <strong>Browser demo</strong> — simulated
                </div>
              </div>

              <div className="hero-demo-panel">
                <div className="hero-demo-conversation">
                  <div className="bubble bubble-agent">
                    <div className="bubble-label">
                      <span className="bubble-label-dot" /> Olivox &nbsp;
                    </div>
                    Hi — how can I help today?
                  </div>
                  <div className="bubble bubble-user">
                    I need help with my order.
                  </div>
                </div>

                <div className="hero-demo-footer">
                  <div className="hero-demo-statusbar">
                    <strong>Latency</strong>
                    <span>~250ms</span>
                  </div>
                  <div className="pill-micro">
                    <span />
                    <span />
                  </div>
                  <button
                    className="btn-mic"
                    aria-pressed={false}
                    title="Start talking"
                    onClick={() =>
                      document
                        .getElementById("voice-demo-panel")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    <span className="btn-mic-iconwrap">
                      <span className="btn-mic-icon" />
                      <span className="btn-mic-pulse" />
                    </span>
                    {/* <span className="btn-mic-label">
                      <strong>Start talking</strong>
                      <span>Browser mic permission required</span>
                    </span> */}
                  </button>
                </div>
              </div>
            </div>

            <p className="voice-demo-footnote">
              This is a Web Speech API demo for illustration only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
