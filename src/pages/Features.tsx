import React from "react";
import "../assets/css/styles.css";
import { CalendarCheck, Headphones, Headset, PhoneCall, PhoneForwarded, UserCheck, UsersRound } from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="container">
      <div className="section-header">
        <div className="section-eyebrow">Capabilities</div>
        <h2 className="section-title">
          Everything you need to run <span>production-ready voice agents</span>.
        </h2>
        <p className="section-subtitle">
          From answering everyday questions to handling complex workflows.
        </p>
      </div>
      <div className="features-grid">
        <article className="feature-card">
          <div className="bg-sky-500/20 text-[#38bdf8] rounded-lg w-14 h-14 flex items-center justify-center">
            <UserCheck />
          </div>
          <h3 className="feature-title text-[#38bdf8] !text-base">
            Lead Qualification
          </h3>
          <p className="feature-body">
            Olivox automatically engages prospects in natural, dynamic
            conversations and qualifies them in real time.
          </p>
          <div className="faq-intro">
            <ul>
              <li>Identifies buyer intent</li>
              <li>Collects essential data</li>
              <li>Scores and routes qualified leads</li>
              <li>Boosts sales team productivity</li>
              <li>Improves conversions by prioritizing closing.</li>
            </ul>
          </div>
        </article>
        <article className="feature-card">
          <div className="bg-purple-500/20 text-[#C084FC] rounded-lg w-14 h-14 flex items-center justify-center">
            <UsersRound />
          </div>
          <h3 className="feature-title text-[#C084FC] !text-base">
            AI Customer Service
          </h3>
          <p className="feature-body">
            Deliver instant, human-like support across any time zone — no hold
            times, no voicemails.
          </p>
          <div className="faq-intro">
            <ul>
              <li>Warm, natural responses</li>
              <li>Accurate scheduling & information retrieval</li>
              <li>Multilingual support</li>
              <li>Consistent service quality</li>
              <li>Seamless CRM + telephony integration</li>
            </ul>
          </div>
        </article>
        <article className="feature-card">
          <div className="bg-emerald-500/20 text-emerald-400 rounded-lg w-14 h-14 flex items-center justify-center">
            <PhoneCall />
          </div>
          <h3 className="feature-title text-[#34D399] !text-base">
            AI Receptionist
          </h3>
          <p className="feature-body">
            Your always-on virtual receptionist that answers calls instantly and
            represents your brand with warmth.
          </p>
          <div className="faq-intro">
            <ul>
              <li>Greets every caller professionally</li>
              <li>Handles high call volumes</li>
              <li>Manages scheduling requests</li>
              <li>Provides information instantly</li>
              <li>Transfers calls with full context</li>
            </ul>
          </div>
        </article>
        <article className="feature-card">
          <div className="bg-rose-500/20 text-[#FB7185] rounded-lg w-14 h-14 flex items-center justify-center">
            <CalendarCheck />
          </div>
          <h3 className="feature-title text-[#FB7185] !text-base">
            AI Appointment Setter
          </h3>
          <p className="feature-body">
            Olivox books appointments, manages calendars, sends reminders, and
            reduces no-shows — across voice, SMS, and chat.
          </p>
          <div className="faq-intro">
            <ul>
              <li>Detects intent</li>
              <li>Suggests available slots in real time</li>
              <li>Handles cancellations and rescheduling</li>
              <li>Conducts prescreening flows</li>
              <li>Syncs with CRM &amp; calendars instantly</li>
            </ul>
          </div>
        </article>
        <article className="feature-card">
          <div className="bg-amber-500/20 text-[#FBBF24] rounded-lg w-14 h-14 flex items-center justify-center">
            <PhoneForwarded />
          </div>
          <h3 className="feature-title text-[#FBBF24] !text-base">
            AI Telemarketing
          </h3>
          <p className="feature-body">
            Reach thousands of leads simultaneously with human-like outbound &
            inbound AI calling.
          </p>
          <div className="faq-intro">
            <ul>
              <li>Smart routing with intent detection</li>
              <li>Warm transfers with context</li>
              <li>Automated qualification &amp; surveys</li>
              <li>Real-time data access from your systems</li>
              <li>Scales to thousands of calls instantly</li>
            </ul>
          </div>
        </article>
        <article className="feature-card">
          <div className="bg-indigo-500/20 text-[#818CF8] rounded-lg w-14 h-14 flex items-center justify-center">
            <Headset />
          </div>
          <h3 className="feature-title text-[#818CF8] !text-base">
            AI Call Center Automation
          </h3>
          <p className="feature-body">
            AI agents that never get tired, never make mistakes, and operate
            24/7 at a fraction of the cost.
          </p>
          <div className="faq-intro">
            <ul>
              <li>Dynamic call routing</li>
              <li>Automated IVR navigation</li>
              <li>Real-time CRM/ticket data retrieval</li>
              <li>Automated scheduling</li>
              <li>Proactive voice/SMS/email notifications</li>
              <li>Smooth escalation to human agents</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Features;
