// src/components/Experience.jsx
import { FiBriefcase } from "react-icons/fi";
import { EXPERIENCE } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
            My Journey
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px
            bg-gradient-to-b from-blue-600 via-blue-400 to-transparent
            hidden md:block" />

          <div className="space-y-8">
            {EXPERIENCE.map((item, index) => (
              <div key={index} className="relative flex gap-8 items-start group">

                {/* Timeline dot */}
                <div className="hidden md:flex shrink-0 w-10 justify-center pt-1">
                  <div
                    className="w-4 h-4 rounded-full bg-white dark:bg-gray-950
                      border-2 border-blue-600 group-hover:bg-blue-600
                      transition-colors z-10 relative"
                  />
                </div>

                {/* Card */}
                <div
                  className="flex-1 bg-gray-50 dark:bg-gray-900 rounded-2xl p-6
                    border border-gray-200 dark:border-gray-800
                    hover:border-blue-300 dark:hover:border-blue-700
                    transition-colors"
                >
                  {/* Top row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-black text-lg text-gray-900 dark:text-white">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <FiBriefcase size={13} className="text-blue-500" />
                        <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
                          {item.company}
                        </span>
                      </div>
                    </div>
                    <span
                      className="text-xs font-medium px-3 py-1.5 rounded-full
                        bg-blue-50 dark:bg-blue-900/30
                        text-blue-700 dark:text-blue-300
                        border border-blue-200 dark:border-blue-800"
                    >
                      {item.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}