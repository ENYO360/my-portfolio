// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { NAV_LINKS } from "../data/portfolioData";

export default function Navbar({ dark, toggleTheme }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href) => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        setMobileOpen(false);
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
                    ${scrolled
                        ? "bg-white/90 dark:bg-gray-950/90 backdrop-blur-lg shadow-lg shadow-black/10 border-b border-gray-200 dark:border-gray-800"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    {/* Logo */}
                    <span className="text-xl font-black tracking-tight text-blue-600 dark:text-blue-400">
                        &lt;Enyo /&gt;
                    </span>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <li key={link.label}>
                                <button
                                    onClick={() => handleNavClick(link.href)}
                                    className="text-sm font-medium text-gray-600 dark:text-gray-400
                                     hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Right side */}
                    <div className="flex items-center gap-3">
                        {/* Theme toggle */}
                        <button
                            onClick={toggleTheme}
                            className="w-9 h-9 flex items-center justify-center rounded-lg
                             bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300
                             hover:bg-blue-50 cursor-pointer dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400
                                transition-colors"
                        >
                            {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
                        </button>

                        {/* Mobile menu toggle */}
                        <button
                            onClick={() => setMobileOpen((o) => !o)}
                            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg
                            bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                        >
                            {<FiMenu size={18} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-40 transition-all duration-300 ${mobileOpen
                    ? "bg-black/40 backdrop-blur-sm opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                    }`}
                onClick={() => setMobileOpen(false)}
            />

            {/* Mobile Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-72 z-50
                bg-white dark:bg-gray-950
                    shadow-2xl shadow-black/30
                    border-l border-gray-200 dark:border-gray-800
                    transform transition-transform duration-300 ease-in-out
                    ${mobileOpen ? "translate-x-0" : "translate-x-full"}
        `}
            >
                <div className="flex flex-col gap-6 px-6 py-5">
                    <button
                        onClick={() => setMobileOpen(false)}
                        className="ml-auto flex justify-center w-9 h-9 items-center rounded-lg
                        bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                    >
                        <FiX size={18} />
                    </button>

                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.label}
                            onClick={() => handleNavClick(link.href)}
                            className="text-lg font-medium text-gray-700 dark:text-gray-300
                                hover:text-blue-600 cursor-pointer dark:hover:text-blue-400
                                transition-colors text-left"
                        >
                            {link.label}
                        </button>
                    ))}

                </div>
            </div>
        </>
    );
}