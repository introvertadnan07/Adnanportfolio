import React from "react";

export default function SectionHeader({ tag, title, light = false }) {
  return (
    <div className="mb-16">
      <p className="font-mono text-[11px] text-gold tracking-[4px] uppercase mb-3">{tag}</p>
      <h2 className={`font-display text-4xl md:text-5xl font-bold leading-tight ${light ? "text-white" : "text-white"}`}>
        {title}
      </h2>
      <div className="mt-4 w-12 h-px bg-gradient-to-r from-gold to-transparent" />
    </div>
  );
}
