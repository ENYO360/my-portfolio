// src/components/About.jsx
import { FiCode, FiLayers, FiZap } from "react-icons/fi";

const HIGHLIGHTS = [
  {
    icon: <FiCode size={22} />,
    title: "Clean Code",
    desc: "I write maintainable, scalable code with clear structure and consistent patterns.",
  },
  {
    icon: <FiLayers size={22} />,
    title: "Full Stack",
    desc: "From Firestore rules and Cloud Functions to pixel-perfect UIs. I cover it all.",
  },
  {
    icon: <FiZap size={22} />,
    title: "Fast Delivery",
    desc: "I build production-ready features quickly without cutting corners on quality.",
  },
];

const STATS = [
  { value: "4+", label: "Projects Built" },
  { value: "2+", label: "Years Experience" },
  { value: "100%", label: "Commitment" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
            About Me
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
            Who I Am
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left — Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Main avatar box */}
              <div className="w-72 h-80 rounded-2xl overflow-hidden relative
                bg-gradient-to-br from-blue-400 to-blue-800
                shadow-2xl shadow-blue-600/30">
                {/* Replace this div with your <img> tag */}
                <div className="absolute inset-0 flex items-center justify-center text-8xl">
                  👨‍💻
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -bottom-5 -right-5 bg-white dark:bg-gray-800
                rounded-2xl px-5 py-4 shadow-xl border border-gray-100 dark:border-gray-700">
                <p className="text-2xl font-black text-blue-600 dark:text-blue-400">2+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Years Coding</p>
              </div>

              <div className="absolute -top-5 -left-5 bg-blue-600
                rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-2xl font-black text-white">4+</p>
                <p className="text-xs text-blue-200 font-medium">Projects</p>
              </div>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-5">
              Turning ideas into{" "}
              <span className="text-blue-600 dark:text-blue-400">digital products</span>
            </h3>

            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              <p>
                I'm a self-taught Javascript and Firebase developer with a passion for building
                production-grade web applications. I specialize in crafting seamless user
                experiences backed by robust, scalable backends.
              </p>
              <p>
                I've shipped
                full-stack products that real businesses depend on every day. I care deeply
                about code quality, performance, and great user experience.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center
                    border border-gray-200 dark:border-gray-700"
                >
                  <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{s.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Highlight cards */}
            <div className="space-y-3">
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.title}
                  className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800
                    rounded-xl border border-gray-200 dark:border-gray-700
                    hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg
                    bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 shrink-0">
                    {h.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">{h.title}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}