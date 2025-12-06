import React, { useRef, useState } from "react";
import "../assets/css/styles.css";
import oliLogo from "../../public/logo192.png";
import { Play } from "lucide-react";

const NewHero = () => {
  const [selectedAudio, setSelectedAudio] = useState("");
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = (item: string) => {
    if (isPlaying) {
      setIsPlaying(false);
      setSelectedAudio("");
      playSound("");
      return;
    } else {
      setIsPlaying(true);
      setSelectedAudio(item);
      playSound(item);
    }
  };

  // console.log("checking isplaying: ", isPlaying);
  // console.log("checking selected sound: ", selectedAudio);

  const playSound = (item: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    let audioPath = "";
    switch (item) {
      case "lead":
        audioPath = "/sounds/lead.mp3";
        break;

      case "customer":
        audioPath = "/sounds/customer.mp3";
        break;

      case "recep":
        audioPath = "/sounds/tele.mp3";
        break;

      case "appointment":
        audioPath = "/sounds/appoint.mp3";
        break;

      case "tele":
        audioPath = "/sounds/tele.mp3";
        break;

      case "call":
        audioPath = "/sounds/customer.mp3";
        break;

      case "":
        break;
    }

    if (audioPath) {
      audioRef.current = new Audio(audioPath);
      audioRef.current.play();
    }
  };

  return (
    <section id="hero" className="hero container">
      <div className="hero-grid">
        <div>
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-pill">
              <span className="badge-dot"></span>
              Real-time voice
            </div>
            <div className="hero-eyebrow-text">
              Go live in under <strong>2 weeks</strong>
            </div>
          </div>
          <h1 className="hero-title">
            Deploy <span>human-like AI voice agents</span> across your contact
            center, support, and sales workflows.
          </h1>
          <p className="hero-subtitle">
            AI voice agents that qualify leads, handle customer service,
            schedule appointments, and automate your call center — 24/7.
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
                  .getElementById("voice-demo-panel")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Talk to the voice agent
            </button>
            <button
              className="btn btn-outline"
              onClick={() =>
                document
                  .getElementById("cta")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Schedule a live walkthrough
            </button>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <div className="hero-meta-pill">99.9%</div>
              <div className="hero-meta-label">
                <strong>Uptime SLA</strong>
                <span>Global anycast network</span>
              </div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-pill">60%</div>
              <div className="hero-meta-label">
                <strong>Cost reduction</strong>
                <span>&lt;vs. staffed call centers</span>
              </div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-pill">3x</div>
              <div className="hero-meta-label">
                <strong>Faster resolution</strong>
                <span>first-contact success</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="hero-demo-card" id="voice-demo">
            <div className="hero-demo-header">
              <div className="hero-demo-title">Voice demo - Simulated</div>
              <div className="hero-demo-status">
                <span className="hero-demo-status-dot" />
                Demo mode
              </div>
            </div>

            <div className="hero-demo-main">
              <div className="hero-waveform">
                {/* <select
                  id="field-usecase"
                  className="featureDrop"
                  onChange={(e) => setSelectedAudio(e.target.value)}
                >
                  <option value="">Choose one</option>
                  <option value="lead">Lead Qualification</option>
                  <option value="customer">Customer service</option>
                  <option value="recep">Receptionist</option>
                  <option value="appointment">Appointment Setter</option>
                  <option value="tele">Telemarketing</option>
                  <option value="call">Call center</option>
                </select> */}
                <div
                  className="btn-pill-cnt bt-left-top"
                  onClick={() => togglePlay("lead")}
                >
                  <span>Lead Qualification</span>
                  {isPlaying && selectedAudio == "lead" ? (
                    <div className="waveform">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="wave-bar" />
                      ))}
                    </div>
                  ) : (
                    <Play size={18} color="white" />
                  )}
                </div>
                <div
                  className="btn-pill-cnt bt-right-top"
                  onClick={() => togglePlay("appointment")}
                >
                  <span>Appointment Setter</span>
                  {isPlaying && selectedAudio == "appointment" ? (
                    <div className="waveform">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="wave-bar" />
                      ))}
                    </div>
                  ) : (
                    <Play size={18} color="white" />
                  )}
                </div>
                <div
                  className="btn-pill-cnt bt-left-bottom"
                  onClick={() => togglePlay("customer")}
                >
                  <span>Customer Support</span>
                  {isPlaying && selectedAudio == "customer" ? (
                    <div className="waveform">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="wave-bar" />
                      ))}
                    </div>
                  ) : (
                    <Play size={18} color="white" />
                  )}
                </div>
                <div
                  className="btn-pill-cnt bt-right-bottom"
                  onClick={() => togglePlay("tele")}
                >
                  <span>Telemarketing</span>
                  {isPlaying && selectedAudio == "tele" ? (
                    <div className="waveform">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="wave-bar" />
                      ))}
                    </div>
                  ) : (
                    <Play size={18} color="white" />
                  )}
                </div>
                {/* <div className="playwave-container" onClick={togglePlay}>
                  {!isPlaying ? (
                    <div className="play-btn">▶</div>
                  ) : (
                    <div className="waveform">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="wave-bar" />
                      ))}
                    </div>
                  )}
                </div> */}
                <div className="hero-waveform-overlay" />
                <div className="hero-waveform-bars">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div
                      key={i}
                      className="hero-bar"
                      style={{ height: `${20 + (i % 6) * 8}px` }}
                    />
                  ))}
                </div>
                <div
                  className="hero-waveform-mic"
                  // onClick={playSound}
                >
                  <img src={oliLogo} alt="logo of olivox" />
                </div>

                {/* <div className="hero-demo-tag">
                  <strong>Browser demo</strong> — simulated
                </div> */}
              </div>

              {/* <div className="hero-demo-panel">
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
                    <span className="btn-mic-label">
                      <strong>Start talking</strong>
                      <span>Browser mic permission required</span>
                    </span>
                  </button>
                </div>
              </div> */}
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

export default NewHero;
