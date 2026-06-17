// src/components/Skills.jsx
import { useState, useEffect, useRef } from "react";
import { FiMonitor, FiServer, FiTool } from "react-icons/fi";
import { SKILLS } from "../data/portfolioData";

const CAT_ICONS = {
  Frontend: <FiMonitor size={20} />,
  Backend: <FiServer size={20} />,
  Tools: <FiTool size={20} />,
};

function SkillBar({ name, level, animate }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {name}
        </span>
        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
          {level}%
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full
            transition-all duration-1000 ease-out"
          style={{ width: animate ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const categories = [...new Set(SKILLS.map((s) => s.cat))];

  return (
    <section id="skills" className="py-28 px-6 bg-white dark:bg-gray-950" ref={ref}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
            My Tech Stack
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">
            Technologies I work with daily to build fast, modern, and scalable products.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6
                border border-gray-200 dark:border-gray-800"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl
                  bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                  {CAT_ICONS[cat]}
                </div>
                <h3 className="font-black text-lg text-gray-900 dark:text-white">
                  {cat}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-5">
                {SKILLS.filter((s) => s.cat === cat).map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    animate={animate}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}