import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";

const links = ["home", "about", "skills", "projects", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[rgba(8,8,8,0.92)] backdrop-blur-xl border-b border-[rgba(201,151,62,0.15)]" : "bg-transparent"}`}>
      <div className="flex items-center justify-between px-[6%] py-5">
        {/* Logo */}
        <span className="font-display text-xl font-bold tracking-tight">
          <span className="text-white">Adnan</span>
          <span className="gold-shimmer">.</span>
        </span>

        {/* Desktop */}
        <ul className="hidden md:flex gap-10 list-none">
          {links.map((l) => (
            <li key={l}>
              <Link to={l} smooth duration={600} spy activeClass="text-gold-light"
                className="text-muted hover:text-white text-xs uppercase tracking-[2px] font-body font-medium cursor-pointer transition-colors duration-300">
                {l}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="mailto:staryounger012@gmail.com"
          className="hidden md:inline-flex items-center gap-2 border border-gold/40 hover:border-gold-light text-gold-light hover:bg-gold/5 text-xs uppercase tracking-[2px] font-medium px-5 py-2.5 transition-all duration-300">
          Hire Me
        </a>

        {/* Hamburger */}
        <button className="md:hidden flex flex-col gap-1.5" onClick={() => setOpen(!open)}>
          <span className={`block w-6 h-px bg-gold-light transition-all duration-300 ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-4 h-px bg-gold-light transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-gold-light transition-all duration-300 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#080808] border-t border-gold/10 px-[6%] py-6 flex flex-col gap-5">
          {links.map((l) => (
            <Link key={l} to={l} smooth duration={600} onClick={() => setOpen(false)}
              className="text-muted hover:text-gold-light text-xs uppercase tracking-[2px] font-medium cursor-pointer transition-colors">
              {l}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
