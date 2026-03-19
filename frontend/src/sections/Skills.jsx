import React from "react";
import SectionHeader from "../components/SectionHeader.jsx";
import useReveal from "../hooks/useReveal.js";

const skillGroups = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    category: "AI / ML",
    skills: [
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    ],
  },
  {
    category: "Backend & DB",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Power BI", icon: "https://img.icons8.com/color/48/power-bi.png" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
    ],
  },
];

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" className="section-pad bg-black relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="// expertise" title="Skills & Tools" />

        <div ref={ref} className={`flex flex-col gap-10 reveal ${visible ? "visible" : ""}`}>
          {skillGroups.map((group, gi) => (
            <div key={gi}>
              <p className="font-mono text-[11px] text-gold/60 tracking-[3px] uppercase mb-4">{group.category}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {group.skills.map((skill, si) => (
                  <div
                    key={si}
                    className="gold-card flex items-center gap-3 px-4 py-3 hover:-translate-y-0.5 transition-all duration-300 group"
                    style={{ transitionDelay: `${si * 50}ms` }}
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="w-7 h-7 object-contain flex-shrink-0"
                      style={skill.name === "Express" || skill.name === "GitHub" ? { filter: "invert(1) brightness(0.6)" } : {}}
                    />
                    <span className="text-muted group-hover:text-white text-sm font-body font-medium transition-colors duration-300">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
