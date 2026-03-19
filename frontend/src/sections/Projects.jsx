import React, { useState } from "react";
import SectionHeader from "../components/SectionHeader.jsx";
import useReveal from "../hooks/useReveal.js";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    num: "01",
    title: "AnumiflyStay",
    subtitle: "Full-Stack Hotel Booking Platform",
    desc: "Production-grade hotel booking platform with AI room recommendations, real-time availability calendar, Stripe payments, Clerk authentication, pagination, photo gallery lightbox, and owner review replies. Seeded with Indian city hotel data.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Clerk", "Tailwind CSS", "Vite"],
    live: "https://anumifly.vercel.app",
    github: "https://github.com/introvertadnan07",
    status: "Live",
  },
  {
    num: "02",
    title: "AnumoraStay",
    subtitle: "Hotel Booking Web App",
    desc: "Server-rendered hotel booking app with branded email notifications, wishlist heart toggle, Flatpickr availability calendar, Helmet security headers, rate limiting, and a full mobile-first CSS overhaul with breakpoints across all devices.",
    tags: ["Node.js", "Express", "MongoDB", "EJS", "Nodemailer", "Flatpickr"],
    live: "https://anumorastay.onrender.com",
    github: "https://github.com/introvertadnan07",
    status: "Live",
  },
  {
    num: "03",
    title: "Hotel Management API",
    subtitle: "RESTful Backend Service",
    desc: "Clean RESTful API for hotel management covering booking logic, room availability, user authentication, and Stripe payment integration. Fully deployed on Vercel with proper error handling and environment-based configuration.",
    tags: ["Node.js", "Express", "MongoDB", "REST API", "Stripe", "Vercel"],
    live: "https://hotel-managements-backend.vercel.app",
    github: "https://github.com/introvertadnan07",
    status: "Live",
  },
  {
    num: "04",
    title: "Developer Portfolio",
    subtitle: "Personal Portfolio Website",
    desc: "This portfolio built with React, Tailwind CSS, and Vite frontend paired with a Node.js/Express backend. Features a contact form with MongoDB storage, email notifications via Nodemailer, and a gold & black minimal design system.",
    tags: ["React", "Tailwind CSS", "Vite", "Node.js", "MongoDB", "Nodemailer"],
    live: null,
    github: "https://github.com/introvertadnan07",
    status: "In Progress",
  },
];

export default function Projects() {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="section-pad bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,151,62,0.04) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <SectionHeader tag="// my work" title="Featured Projects" />
          <a href="https://github.com/introvertadnan07" target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-gold text-sm font-mono tracking-wider hover:text-gold-bright transition-colors mb-16">
            View All on GitHub <FaGithub />
          </a>
        </div>

        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-2 gap-6 reveal ${visible ? "visible" : ""}`}>
          {projects.map((p, i) => (
            <div
              key={i}
              className="gold-card p-7 relative overflow-hidden group cursor-default"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Top accent */}
              <div className={`absolute top-0 left-0 right-0 h-[1px] transition-all duration-500 ${hovered === i ? "bg-gradient-to-r from-gold via-gold-bright to-transparent" : "bg-transparent"}`} />

              {/* Number */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[11px] text-gold/40 tracking-[3px]">{p.num}</span>
                <span className={`text-[10px] font-mono tracking-widest px-2.5 py-1 border ${p.status === "Live" ? "border-green-500/30 text-green-400" : "border-gold/30 text-gold"}`}>
                  {p.status}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-1">{p.title}</h3>
              <p className="text-gold text-xs font-mono tracking-wider mb-4">{p.subtitle}</p>
              <p className="text-muted text-sm font-body leading-relaxed mb-6">{p.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map((tag, j) => (
                  <span key={j} className="text-[11px] font-mono text-muted border border-white/10 px-2.5 py-0.5">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-6 pt-4 border-t border-white/5">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 text-xs font-mono text-gold hover:text-gold-bright transition-colors tracking-wider uppercase">
                    <FaExternalLinkAlt size={10} /> Live Demo
                  </a>
                )}
                <a href={p.github} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-muted hover:text-white transition-colors tracking-wider uppercase">
                  <FaGithub size={12} /> Source
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
