import React, { useState } from "react";
import SectionHeader from "../components/SectionHeader.jsx";
import useReveal from "../hooks/useReveal.js";
import { FaEnvelope, FaPhone, FaLinkedinIn, FaGithub, FaArrowRight } from "react-icons/fa";

const contactLinks = [
  { icon: <FaEnvelope />, label: "staryounger012@gmail.com", href: "mailto:staryounger012@gmail.com" },
  { icon: <FaEnvelope />, label: "mdadnanqaisar@gmail.com", href: "mailto:mdadnanqaisar@gmail.com" },
  { icon: <FaPhone />, label: "+91 9142109058", href: "tel:+919142109058" },
  { icon: <FaLinkedinIn />, label: "linkedin.com/in/md-adnan-qaisar", href: "https://www.linkedin.com/in/md-adnan-qaisar-2b1843262/" },
  { icon: <FaGithub />, label: "github.com/introvertadnan07", href: "https://github.com/introvertadnan07" },
];

const BACKEND = import.meta.env.VITE_BACKEND_URL;

export default function Contact() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState("");

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async () => {
    const { name, email, subject, message } = form;
    if (!name || !email || !subject || !message) {
      setStatus("error"); setMsg("Please fill in all fields."); return;
    }
    setStatus("loading");
    try {
      const res = await fetch(`${BACKEND}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMsg("Message sent. I'll get back to you shortly.");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else throw new Error(data.message);
    } catch {
      setStatus("error");
      setMsg("Something went wrong. Please email me directly.");
    }
  };

  const inputClass = "w-full bg-black border border-white/10 focus:border-gold/60 text-white text-sm font-body px-4 py-3 outline-none transition-colors duration-300 placeholder:text-white/20";

  return (
    <section id="contact" className="section-pad bg-black relative overflow-hidden">
      {/* Gold glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,151,62,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="// contact" title="Get In Touch" />

        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 reveal ${visible ? "visible" : ""}`}>
          {/* Left */}
          <div>
            <p className="text-muted font-body text-base leading-relaxed mb-10 max-w-sm">
              I'm actively looking for internships, full-time roles, and collaboration opportunities.
              Whether it's a project, a job offer, or just a conversation — my inbox is open.
            </p>

            <div className="flex flex-col gap-3 mb-10">
              {contactLinks.map((item, i) => (
                <a key={i} href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 py-3 border-b border-white/5 hover:border-gold/30 transition-all duration-300">
                  <span className="text-gold/60 group-hover:text-gold text-sm transition-colors">{item.icon}</span>
                  <span className="text-muted group-hover:text-white text-sm font-body transition-colors">{item.label}</span>
                  <FaArrowRight className="ml-auto text-xs text-transparent group-hover:text-gold/40 transition-colors" />
                </a>
              ))}
            </div>

            {/* Availability tag */}
            <div className="inline-flex items-center gap-2 border border-gold/30 px-4 py-2 text-[11px] font-mono text-gold tracking-[2px] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available from June 2025
            </div>
          </div>

          {/* Right — Form */}
          <div className="gold-card p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[11px] font-mono text-gold/60 tracking-[2px] uppercase mb-2">Name</label>
                <input name="name" value={form.name} onChange={handle} placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gold/60 tracking-[2px] uppercase mb-2">Email</label>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="your@email.com" className={inputClass} />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[11px] font-mono text-gold/60 tracking-[2px] uppercase mb-2">Subject</label>
              <input name="subject" value={form.subject} onChange={handle} placeholder="What's this about?" className={inputClass} />
            </div>

            <div className="mb-6">
              <label className="block text-[11px] font-mono text-gold/60 tracking-[2px] uppercase mb-2">Message</label>
              <textarea name="message" value={form.message} onChange={handle}
                placeholder="Tell me about your project or opportunity..."
                rows={5} className={`${inputClass} resize-y`} />
            </div>

            <button onClick={submit} disabled={status === "loading"}
              className="w-full bg-gold hover:bg-gold-bright text-black font-semibold text-sm font-body py-3.5 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {status === "loading" ? "Sending..." : (<>Send Message <FaArrowRight className="text-xs" /></>)}
            </button>

            {status && status !== "loading" && (
              <p className={`mt-4 text-sm font-body font-medium ${status === "success" ? "text-green-400" : "text-red-400"}`}>
                {msg}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
