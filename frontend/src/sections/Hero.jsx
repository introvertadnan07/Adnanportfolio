import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

const roles = ["AI/ML Engineer", "Full Stack Developer", "Deep Learning Enthusiast", "Future Tech Founder"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
    let i = typing ? displayed.length : displayed.length - 1;
    const speed = typing ? 60 : 35;

    if (typing && i >= current.length) {
      const t = setTimeout(() => setTyping(false), 1800);
      return () => clearTimeout(t);
    }
    if (!typing && i < 0) {
      setRoleIdx((prev) => (prev + 1) % roles.length);
      setTyping(true);
      return;
    }

    const t = setTimeout(() => {
      setDisplayed(typing ? current.slice(0, i + 1) : current.slice(0, i));
    }, speed);
    return () => clearTimeout(t);
  }, [displayed, typing, roleIdx]);

  return (
    <section id="home" className="min-h-screen flex items-center px-[6%] pt-24 pb-12 relative overflow-hidden">
      {/* Background grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(201,151,62,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,151,62,1) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      {/* Gold glow top-right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,151,62,0.06) 0%, transparent 70%)" }} />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT — Text */}
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 border border-gold/30 px-4 py-1.5 mb-8 text-[11px] font-mono text-gold tracking-[3px] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Open to opportunities
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-[1.0] mb-4 text-white">
            Md Adnan<br />
            <span className="gold-shimmer">Qaisar</span>
          </h1>

          {/* Typewriter */}
          <div className="h-9 mb-6 flex items-center gap-1">
            <span className="font-mono text-lg md:text-xl text-muted">{displayed}</span>
            <span className="w-0.5 h-5 bg-gold-light animate-pulse" />
          </div>

          <p className="text-muted leading-relaxed text-base max-w-md mb-10 font-body">
            Final-year CSE student building intelligent systems and scalable applications.
            Targeting engineering roles at Google &amp; Microsoft. Aspiring AI startup founder.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link to="projects" smooth duration={600}
              className="inline-flex items-center gap-2 bg-gold text-black font-semibold text-sm px-7 py-3.5 hover:bg-gold-bright transition-colors duration-300 cursor-pointer font-body">
              View Projects
            </Link>
            <a href="/images/adnan-cv.pdf" download
              className="inline-flex items-center gap-2 border border-gold/40 text-gold-light font-semibold text-sm px-7 py-3.5 hover:bg-gold/5 hover:border-gold-light transition-all duration-300 font-body">
              Download CV
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-5">
            <div className="w-8 h-px bg-gold/30" />
            {[
              { icon: <FaGithub />, href: "https://github.com/introvertadnan07" },
              { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/in/md-adnan-qaisar-2b1843262/" },
              { icon: <FaEnvelope />, href: "mailto:staryounger012@gmail.com" },
            ].map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noreferrer"
                className="text-muted hover:text-gold-light text-lg transition-colors duration-300">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — Photo */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Decorative corner frames */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-gold/60" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-gold/60" />

            {/* Gold outer ring */}
            <div className="absolute -inset-[6px] border border-gold/20" />

            {/* Photo */}
            <div className="relative w-72 h-96 md:w-80 md:h-[440px] overflow-hidden">
              <img
                src="/images/adnan-podium.jpg"
                alt="Md Adnan Qaisar"
                className="w-full h-full object-cover object-top"
                style={{ filter: "contrast(1.05) brightness(0.95)" }}
              />
              {/* Gold overlay tint */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(8,8,8,0.7) 100%), linear-gradient(135deg, rgba(201,151,62,0.08) 0%, transparent 60%)" }} />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-6 bg-[#111] border border-gold/30 px-4 py-2.5 flex items-center gap-3">
              <div className="text-center">
                <div className="text-gold-bright font-display font-bold text-xl leading-none">10+</div>
                <div className="text-muted text-[10px] uppercase tracking-widest font-mono mt-0.5">Projects</div>
              </div>
              <div className="w-px h-8 bg-gold/20" />
              <div className="text-center">
                <div className="text-gold-bright font-display font-bold text-xl leading-none">2+</div>
                <div className="text-muted text-[10px] uppercase tracking-widest font-mono mt-0.5">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold animate-float" />
        <span className="text-[10px] font-mono text-gold tracking-[3px] uppercase">scroll</span>
      </div>
    </section>
  );
}
