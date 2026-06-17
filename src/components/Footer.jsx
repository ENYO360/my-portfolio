// src/components/Footer.jsx
import { FiGithub, FiLinkedin, FiHeart } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { NAV_LINKS, SOCIALS } from "../data/portfolioData";

const SOCIAL_LINKS = [
  { icon: <FiGithub size={17} />, href: SOCIALS.github },
  { icon: <FiLinkedin size={17} />, href: SOCIALS.linkedin },
  { icon: <FaXTwitter size={17} />, href: SOCIALS.twitter },
];

export default function Footer() {
  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-10 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">

          {/* Logo */}
          <span className="text-xl font-black text-blue-600 dark:text-blue-400">
            &lt;Enyo /&gt;
          </span>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-gray-500 dark:text-gray-400
                  hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg
                  bg-gray-100 dark:bg-gray-800
                  text-gray-600 dark:text-gray-400
                  hover:bg-blue-600 hover:text-white
                  dark:hover:bg-blue-600 dark:hover:text-white
                  transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col md:flex-row
          items-center justify-between gap-3">
          <p className="text-xs text-gray-400 dark:text-gray-600 flex items-center gap-1.5">
            Built with <FiHeart size={12} className="text-blue-500" /> using React · Tailwind CSS
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-600">
            © {new Date().getFullYear()} Shaibu Moses. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}