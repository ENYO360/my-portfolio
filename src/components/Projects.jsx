// src/components/Projects.jsx
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PROJECTS } from "../data/portfolioData";

function ProjectCard({ project }) {
  return (
    <div
      className="group bg-white dark:bg-gray-900 rounded-2xl p-6
        border border-gray-200 dark:border-gray-800
        hover:border-blue-300 dark:hover:border-blue-700
        hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/10
        transition-all duration-300"
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <img src={project.icon} alt={project.title} className="w-18 rounded-lg" />
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-lg
              bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400
              hover:bg-blue-600 hover:text-white transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-lg
              bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400
              hover:bg-blue-600 hover:text-white transition-colors"
          >
            <FiExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* Title */}
      <h3
        className="font-black text-lg text-gray-900 dark:text-white mb-3
          group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">
        {project.desc}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-3 py-1 rounded-full
              bg-blue-50 dark:bg-blue-900/30
              text-blue-700 dark:text-blue-300
              border border-blue-200 dark:border-blue-800"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
            What I've Built
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">
            A selection of real-world projects I've designed, built, and shipped.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/ENYO360"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
              border border-gray-300 dark:border-gray-700
              text-gray-700 dark:text-gray-300 font-semibold
              hover:border-blue-500 hover:text-blue-600 dark:hover:border-blue-500
              dark:hover:text-blue-400 transition-colors"
          >
            <FiGithub size={18} /> See more on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}