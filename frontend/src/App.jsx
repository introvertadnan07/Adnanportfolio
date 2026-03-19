import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveDot = (e) => setCursor({ x: e.clientX, y: e.clientY });
    const moveRing = (e) => setRing({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", moveDot);
    const t = setTimeout(() => window.addEventListener("mousemove", moveRing), 80);
    return () => { window.removeEventListener("mousemove", moveDot); window.removeEventListener("mousemove", moveRing); clearTimeout(t); };
  }, []);

  return (
    <div className="bg-black min-h-screen">
      {/* Custom cursor */}
      <div className="cursor-dot hidden md:block" style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-ring hidden md:block" style={{ left: ring.x, top: ring.y }} />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
