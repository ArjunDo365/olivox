import React, { useState } from "react";
import "../assets/css/styles.css";
import {
  BedDouble,
  Briefcase,
  Coffee,
  Forklift,
  GraduationCap,
  Headset,
  Hospital,
  House,
  IndianRupee,
  Sofa,
  Truck,
} from "lucide-react";

const Industries = () => {
  const [active, setActive] = useState("support");

  return (
    <section id="industries" className="container">
      <div className="section-header">
        <div className="section-eyebrow">Industries</div>
        <h2 className="section-title">
          Built for <span>Every Industry</span>
        </h2>
        <p className="section-subtitle">
          Olivox adapts to any workflow, any use case, any scale.
        </p>
      </div>
      <div
        className="tabs justify-center"
        role="tablist"
        aria-label="Industries tabs"
        style={{ marginBottom: "0.8rem" }}
      >
        <button
          className={`tab ${active === "support" ? "is-active" : ""}`}
          onClick={() => setActive("support")}
        >
          <span className="tab-icon">🎧</span>
          Support &amp; CX
        </button>
        <button
          className={`tab ${active === "sales" ? "is-active" : ""}`}
          onClick={() => setActive("sales")}
        >
          <span className="tab-icon">📞</span>
          Sales &amp; outbound
        </button>
        <button
          className={`tab ${active === "ops" ? "is-active" : ""}`}
          onClick={() => setActive("ops")}
        >
          <span className="tab-icon">🏥</span>
          Operations &amp; scheduling
        </button>
      </div>

      <div className="industry-panels">
        <article
          className={`industry-panel ${
            active === "support" ? "is-active" : ""
          }`}
          id="panel-support"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <Hospital />
          </div>
          <h3>Healthcare</h3>
          <p>
            Helps healthcare providers manage patient interactions effortlessly.
            It handles patient inquiries with accurate responses, sends
            automated appointment reminders, supports multilingual communication
            to make care more accessible, and assists with billing-related
            questions to reduce administrative workload.
          </p>
        </article>
        <article
          className={`industry-panel ${
            active === "support" ? "is-active" : ""
          }`}
          id="panel-support"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <GraduationCap />
          </div>
          <h3>Education</h3>
          <p>
            Supports all aspects of the student admission process, facilitates
            effective communication with parents, and provides accurate and
            up-to-date information about the campus and its academic
            environment.
          </p>
        </article>
        <article
          className={`industry-panel ${
            active === "support" ? "is-active" : ""
          }`}
          id="panel-support"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <BedDouble />
          </div>
          <h3>Hospitality</h3>
          <p>
            Delivers seamless reservations support, enhances the guest
            experience through responsive service, and provides reliable
            concierge assistance to ensure a smooth and enjoyable stay.
          </p>
        </article>
        <article
          className={`industry-panel ${
            active === "support" ? "is-active" : ""
          }`}
          id="panel-support"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <Headset />
          </div>
          <h3>Call Centers & BPOs</h3>
          <p>
            Enables efficient handling of high-volume customer interactions
            through intelligent automation, while supporting flexible AI–human
            hybrid workflows that improve response time, accuracy, and overall
            service quality.
          </p>
        </article>

        <article
          className={`industry-panel ${active === "sales" ? "is-active" : ""}`}
          id="panel-sales"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <Briefcase />
          </div>
          <h3>Professional Services</h3>
          <p>
            Streamlines lead qualification, simplifies meeting scheduling, and
            enhances client onboarding through intelligent automation—helping
            service teams operate efficiently, deliver consistent communication,
            and provide a superior client experience.
          </p>
        </article>
        <article
          className={`industry-panel ${active === "sales" ? "is-active" : ""}`}
          id="panel-sales"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <IndianRupee />
          </div>
          <h3>Finance & Insurance</h3>
          <p>
            Provides clear and timely responses to loan inquiries, simplifies
            complex policy explanations, and streamlines appointment
            scheduling—ensuring faster customer decisions, improved support
            efficiency, and a more professional client experience.
          </p>
        </article>
        <article
          className={`industry-panel ${active === "sales" ? "is-active" : ""}`}
          id="panel-sales"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <House />
          </div>
          <h3>Home Services</h3>
          <p>
            Manages and qualifies incoming leads, handles timely follow-ups, and
            intelligently routes urgent service requests—ensuring faster
            response times, higher booking rates, and a smoother experience for
            both customers and service teams.
          </p>
        </article>
        <article
          className={`industry-panel ${active === "sales" ? "is-active" : ""}`}
          id="panel-sales"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <GraduationCap />
          </div>
          <h3>Education</h3>
          <p>
            Provides clear, responsive enrollment support by guiding students
            and parents through admission steps, answering program-related
            questions, and ensuring they receive accurate information
            quickly—reducing administrative workload and improving the overall
            enrollment experience.
          </p>
        </article>

        <article
          className={`industry-panel ${active === "ops" ? "is-active" : ""}`}
          id="panel-ops"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <Hospital />
          </div>
          <h3>Healthcare</h3>
          <p>
            Streamlines patient interactions by managing appointment scheduling,
            collecting intake information, and providing timely
            responses—helping healthcare teams reduce administrative effort and
            deliver a smoother, more efficient patient experience.
          </p>
        </article>
        <article
          className={`industry-panel ${active === "ops" ? "is-active" : ""}`}
          id="panel-ops"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <Truck />
          </div>
          <h3>Logistics</h3>
          <p>
            Enhances operational efficiency by providing real-time shipment
            tracking updates, coordinating seamlessly with drivers, and
            automating dispatch workflows—ensuring faster responses, reduced
            manual effort, and smoother end-to-end delivery operations.
          </p>
        </article>
        <article
          className={`industry-panel ${active === "ops" ? "is-active" : ""}`}
          id="panel-ops"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <House />
          </div>
          <h3>Home Services</h3>
          <p>
            Simplifies day-to-day operations by managing job scheduling,
            optimizing technician routing, and keeping customers
            informed—reducing coordination time and helping service teams
            complete more jobs with greater efficiency.
          </p>
        </article>
        <article
          className={`industry-panel ${active === "ops" ? "is-active" : ""}`}
          id="panel-ops"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <Sofa />
          </div>
          <h3>Hospitality</h3>
          <p>
            Delivers seamless guest communication by providing timely itinerary
            updates, assisting with schedule changes, and ensuring travelers
            have the information they need—enhancing the overall guest
            experience with proactive, reliable support.
          </p>
        </article>
        <article
          className={`md:col-span-2 industry-panel ${active === "ops" ? "is-active" : ""}`}
          id="panel-ops"
        >
          <div className="bg-blue-500 text-white rounded-full w-14 h-14 flex items-center justify-center">
            <IndianRupee />
          </div>
          <h3>Finance & Insurance</h3>
          <p>
            Streamlines client interactions by efficiently handling appointment
            scheduling and conducting verification calls, ensuring faster
            processing, improved accuracy, and a more professional customer
            experience.
          </p>
        </article>
      </div>
    </section>
  );
};

export default Industries;
