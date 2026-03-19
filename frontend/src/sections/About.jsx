import React from "react";
import SectionHeader from "../components/SectionHeader.jsx";
import useReveal from "../hooks/useReveal.js";

const timeline = [
  { year: "2022", title: "Started CSE Degree", desc: "Enrolled in Computer Science & Engineering with AI/ML specialization." },
  { year: "2023", title: "Built First Full-Stack App", desc: "Developed Wanderlust listings platform with Express, MongoDB, and EJS." },
  { year: "2024", title: "AnumoraStay Launch", desc: "Built hotel booking platform with payments, email notifications, and mobile-first design." },
  { year: "2025", title: "AnumiflyStay & AI Work", desc: "Full MERN stack with Stripe, Clerk auth, AI room recommender. Final-year thesis in progress." },
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="section-pad bg-surface relative overflow-hidden">
      {/* Subtle background text */}
      <div className="absolute top-0 right-0 font-display text-[12rem] font-black text-white/[0.015] leading-none pointer-events-none select-none hidden md:block">
        ABOUT
      </div>

      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="// who I am" title="About Me" />

        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start reveal ${visible ? "visible" : ""}`}>
          {/* LEFT — Photo + quote */}
          <div className="flex flex-col items-start gap-6">
            <div className="relative w-full max-w-sm">
              <div className="absolute -top-3 -right-3 w-10 h-10 border-t-2 border-r-2 border-gold/50" />
              <div className="absolute -bottom-3 -left-3 w-10 h-10 border-b-2 border-l-2 border-gold/50" />
              <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img
                  src="/images/adnan-suit.jpg"
                  alt="Md Adnan Qaisar"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: "grayscale(20%) contrast(1.05)" }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 60%, rgba(17,17,17,0.6) 100%)" }} />
              </div>
            </div>

            {/* Quote block */}
            <blockquote className="border-l-2 border-gold/50 pl-5">
              <p className="text-muted font-body text-sm leading-relaxed italic">
                "I believe AI isn't just a career path — it's a tool to reshape industries.
                My ambition is to build technology that genuinely matters."
              </p>
              <footer className="mt-2 text-gold text-xs font-mono tracking-wider">— Md Adnan Qaisar</footer>
            </blockquote>
          </div>

          {/* RIGHT — Bio + Timeline */}
          <div>
            <p className="text-muted leading-relaxed mb-4 font-body text-base">
              I'm a final-year <span className="text-white font-medium">Computer Science & Engineering</span> student
              specializing in AI/ML, passionate about building systems at the intersection of
              intelligent algorithms and real-world applications.
            </p>
            <p className="text-muted leading-relaxed mb-10 font-body text-base">
              Beyond the code, I'm deeply interested in entrepreneurship, agricultural economics,
              and how technology can transform education and environmental policy.
              My long-term vision is to build an AI startup that creates lasting impact.
            </p>

            {/* Timeline */}
            <div className="relative pl-6 border-l border-gold/20 flex flex-col gap-8">
              {timeline.map((item, i) => (
                <div key={i} className="relative">
                  {/* Dot */}
                  <div className="absolute -left-[25px] w-3 h-3 rounded-full border-2 border-gold bg-surface" />
                  <span className="font-mono text-[11px] text-gold tracking-widest mb-1 block">{item.year}</span>
                  <h4 className="text-white font-semibold font-body text-sm mb-1">{item.title}</h4>
                  <p className="text-muted text-sm font-body leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
