import React, { useEffect, useRef, useState } from "react";
import "../assets/css/styles.css";
import { CommonService } from "../service/commonservice.page";
import { CommonHelper } from "../helper/helper";
import cap from "../../public/cap.png";

const VoiceDemo = () => {
  const countries = [
    { name: "India", code: "+91", maxLength: 10 },
    { name: "USA", code: "+1", maxLength: 10 },
    { name: "UK", code: "+44", maxLength: 10 },
    { name: "Australia", code: "+61", maxLength: 9 },
  ];
  const logRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [recognizing, setRecognizing] = useState(false);
  const [mobile, setMobile] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setRecognizing(true);
    recognition.onend = () => setRecognizing(false);
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      appendMessage("user", text);
      setTimeout(() => appendMessage("agent", generateBotReply(text)), 700);
    };

    const btn = document.getElementById("voice-demo-button");
    if (btn) {
      btn.addEventListener("click", () => {
        if (recognizing) {
          recognition.stop();
        } else {
          recognition.start();
        }
      });
    }

    function appendMessage(role, text) {
      const el = logRef.current;
      if (!el) return;
      const line = document.createElement("div");
      line.style.marginBottom = "0.25rem";
      line.style.fontSize = "0.8rem";
      line.style.color = role === "user" ? "#e5e7eb" : "#9ca3af";
      const label = document.createElement("strong");
      label.style.marginRight = "0.25rem";
      label.textContent = role === "user" ? "You:" : "Olivox:";
      line.appendChild(label);
      line.appendChild(document.createTextNode(" " + text));
      el.appendChild(line);
      el.scrollTop = el.scrollHeight;
    }

    function generateBotReply(text) {
      const lower = text.toLowerCase();
      if (/pricing|cost|price/.test(lower))
        return "Great question — pricing depends on minutes and integrations.";
      if (/demo|trial/.test(lower))
        return "We can spin up a pilot in one to two weeks.";
      if (/hi|hello/.test(lower)) return "Hi! I'm Olivox.";
      return "Thanks for the question. A member of our team will follow up.";
    }

    return () => {
      if (btn) btn.removeEventListener("click", () => {});
      recognition.abort?.();
    };
  }, [recognizing]);

  const handleNumberChange = (e) => {
    const val = e.target.value.replace(/\D/g, ""); // only digits
    if (val.length <= selectedCountry.maxLength) {
      setMobile(val);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (mobile.length === selectedCountry.maxLength) {
      const payload = {
        mobile_no: mobile,
      };
      try {
        const res = await CommonService.CommonPost(payload, "/callBack.php");
        // console.log("testing res from send mail", res);
        if (res.status == "success") {
          setLoading(false);
          // CommonHelper.SuccessToaster("Olivox will reach out soon.");
          setSubmitted(true);
          setMobile("");
        } else {
          setLoading(false);
          CommonHelper.ErrorToaster(res.message || "error submitting data");
        }
      } catch (err) {
        setLoading(false);
        console.error("Error submitting data in olivox db:", err);
        CommonHelper.ErrorToaster("An error occurred");
      }
    } else {
      setLoading(false);
      CommonHelper.ErrorToaster(
        `Please enter a valid ${selectedCountry.maxLength}-digit mobile number`
      );
      // alert(
      //   `Please enter a valid ${selectedCountry.maxLength}-digit mobile number`
      // );
    }
  };

  const handleBack = () => {
    setMobile(""); // clear field
    setSubmitted(false); // show form again
  };

  return (
    <section id="voice-demo-panel" className="voice-demo container">
      <div className="section-header">
        <div className="section-eyebrow">Live Voice Demo</div>
        <h2 className="section-title">
          Talk to <span>our AI voice agent</span>.
        </h2>
        <p className="section-subtitle">
          Experience Olivox live—enter your mobile number for a quick callback.
        </p>
      </div>
      <div className="voice-demo-panel">
        <div className="voice-demo-header">
          <div className="voice-demo-title">
            <h3>Talk to Olivox</h3>
            {/* <span>demo</span> */}
          </div>
          <div className="voice-demo-mode">
            <div className="voice-demo-mode-pill">
              <span className="badge-dot"></span>
              Real-time
            </div>
            <span>demo</span>
          </div>
        </div>
        <div className="flex items-center gap-10">
          {!submitted ? (
            <form
              className="feature-card newDemo w-[50%] jc"
              aria-label="Request a demo"
              onSubmit={handleSubmit}
            >
              <div>
                <div className="field">
                  <h2 className="section-title flexibleTitle">
                    <span>Enter Your Mobile Number</span>
                  </h2>
                  <div className="mob">
                    {/* <select
                    id="countrySelect"
                    value={selectedCountry.name}
                    onChange={(e) =>
                      setSelectedCountry(
                        countries.find((c) => c.name === e.target.value)
                      )
                    }
                    className="country-select mob-fs"
                  >
                    {countries.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                  </select> */}
                    <div className="mob">
                      <span className="countryCode mob-fs">
                        {selectedCountry.code}
                      </span>
                      <input
                        id="field-name"
                        type="tel"
                        placeholder="your mobile number"
                        required
                        value={mobile}
                        className="fullw mob-fs"
                        onChange={handleNumberChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="cta-form-footer jc">
                  <button
                    className="btn btn-primary fullw"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Call Me"}
                  </button>
                  <p>By submitting, you agree to receive call from Olivox.</p>
                </div>
              </div>
            </form>
          ) : (
            <div className="submitted-card w-[50%]">
              <h2>
                You will receive a call from Olivox (+91 8031274959) in a moment
              </h2>
              <button className="btn btn-secondary mt-3" onClick={handleBack}>
                ← Back
              </button>
            </div>
          )}
          <div>
            <img
              className="w-[500px] h-[350px] rounded-lg object-cover"
              src={cap}
              alt="image about olivox integration capabilities"
            />
          </div>
        </div>
        {/* <div className="voice-demo-body">
          <div className="voice-transcript" aria-live="polite">
            <div className="voice-transcript-label">Transcript</div>
            <div
              className="voice-transcript-content"
              id="voice-demo-log"
              ref={logRef}
            >
              <div className="voice-transcript-placeholder">
                Start the demo and speak into your microphone.
              </div>
            </div>
          </div>

          <div className="voice-demo-controls">
            <div className="voice-demo-indicators">
              <strong>Latency</strong>
              <span>~250ms</span>
            </div>
            <div>
              <button
                className="btn-mic"
                id="voice-demo-button"
                aria-pressed={recognizing}
              >
                <span className="btn-mic-iconwrap">
                  <span className="btn-mic-icon" />
                  <span className="btn-mic-pulse" />
                </span>
                <span className="btn-mic-label">
                  <strong id="voice-demo-button-label">Start talking</strong>
                  <span id="voice-demo-button-sub">
                    Browser mic permission required
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default VoiceDemo;
