import Resume from "../assets/Shaibu_Moses_React_Frontend_Developer_Resume.pdf"
import { FiArrowRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { MdOutlineFileDownload } from "react-icons/md";
import { useTypewriter } from "../hooks/useTypewriter";
import { SOCIALS } from "../data/portfolioData";

const WORDS = [
  "React Developer",
  "React Native Developer",
  "Firebase Engineer",
  "Tailwind CSS Expert",
  "Full Stack Builder",
];

export default function Hero() {
  const typed = useTypewriter(WORDS, 90);

  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center
        bg-white dark:bg-gray-950 px-6 pt-24 pb-16 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full
          bg-blue-600/5 dark:bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full
          bg-blue-600/5 dark:bg-blue-500/5 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full
          bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800
          text-blue-600 dark:text-blue-400 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Open to opportunities
        </div>

        {/* Greeting */}
        <p className="text-gray-500 dark:text-gray-400 md:text-lg font-medium tracking-wide mb-3">
          Hi there, I'm
        </p>

        {/* Name */}
        <h1 className="text-2xl md:text-8xl font-black tracking-tight leading-none mb-4
          text-gray-900 dark:text-white">
            Shaibu
          <span className="ml-1 md:ml-4 text-blue-600 dark:text-blue-400">Moses</span>
        </h1>

        {/* Typewriter */}
        <div className="text-xl md:text-2xl font-semibold text-gray-500 dark:text-gray-400
          mb-8 h-9 flex items-center justify-center gap-2">
          <span className="text-blue-500">&gt;</span>
          <span>{typed}</span>
          <span className="w-0.5 h-6 bg-blue-500 animate-pulse" />
        </div>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 md:text-lg
          leading-relaxed mb-12">
          I build fast, modern, and scalable web and mobile applications using{" "}
          <span className="font-semibold text-gray-800 dark:text-white">React</span>,{" "}
          <span className="font-semibold text-gray-800 dark:text-white">React Native</span>,{" "}
          <span className="font-semibold text-gray-800 dark:text-white">Tailwind CSS</span>, and{" "}
          <span className="font-semibold text-gray-800 dark:text-white">Firebase</span>.
          From inventory systems to real-time marketplaces, chat apps, crypto platforms, live blogs, e.t.c. I ship things that work.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <button
            onClick={() => scrollTo("#projects")}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl
              bg-blue-600 hover:bg-blue-700 text-white font-semibold
              transition-colors cursor-pointer shadow-lg shadow-blue-600/25"
          >
            View Projects <FiArrowRight />
          </button>

          <a
            href={Resume}
            download
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl
              border border-gray-300 dark:border-gray-700
              text-gray-700 dark:text-gray-300 font-semibold
              hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400
              dark:hover:border-blue-500 transition-colors"
          >
            <MdOutlineFileDownload size={20} /> Download CV
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/ENYO360"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-xl
              bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400
              hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white
              transition-colors"
          >
            <FiGithub size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/moses-shaibu-430973264/"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-xl
              bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400
              hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white
              transition-colors"
          >
            <FiLinkedin size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}