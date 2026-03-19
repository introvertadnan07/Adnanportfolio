import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-gold/10 px-[6%] py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm font-body">
          © 2025 <span className="text-gold-light font-medium">Md Adnan Qaisar</span>. Crafted with precision.
        </p>
        <div className="flex gap-5">
          <a href="https://github.com/introvertadnan07" target="_blank" rel="noreferrer"
            className="text-muted hover:text-gold-light transition-colors text-lg">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/md-adnan-qaisar-2b1843262/" target="_blank" rel="noreferrer"
            className="text-muted hover:text-gold-light transition-colors text-lg">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
}
