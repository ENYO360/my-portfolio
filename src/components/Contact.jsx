// src/components/Contact.jsx
import { useState } from "react";
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { SOCIALS } from "../data/portfolioData";

const SOCIAL_LINKS = [
  { icon: <FiGithub size={20} />, label: "GitHub", href: SOCIALS.github },
  { icon: <FiLinkedin size={20} />, label: "LinkedIn", href: SOCIALS.linkedin },
  { icon: <FaXTwitter size={20} />, label: "Twitter", href: SOCIALS.twitter },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // 🔥 Replace this with your Firebase / EmailJS call
    await new Promise((r) => setTimeout(r, 1200)); // simulate async

    setSent(true);
    setLoading(false);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm font-medium outline-none
    border transition-colors bg-white dark:bg-gray-900
    text-gray-800 dark:text-gray-200
    placeholder-gray-400 dark:placeholder-gray-600
    border-gray-200 dark:border-gray-700
    focus:border-blue-500 dark:focus:border-blue-500`;

  return (
    <section id="contact" className="py-28 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Let's Work Together
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="flex justify-center">

          {/* Left — Info */}
          <div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">
              Get In Touch
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8">
              Whether you have a project, a question, or just want to connect,
              feel free to reach out. I typically respond within 24 hours.
            </p>

            {/* Email */}
            <a
              href="mailto:enyotronics@gmail.com"
              className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800
                rounded-xl border border-gray-200 dark:border-gray-700
                hover:border-blue-400 dark:hover:border-blue-600
                transition-colors mb-4 group"
            >
              <div className="w-11 h-11 flex items-center justify-center rounded-xl
                bg-blue-50 dark:bg-blue-900/40
                text-blue-600 dark:text-blue-400
                group-hover:bg-blue-600 group-hover:text-white
                transition-colors">
                <FiMail size={19} />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Email</p>
                <p className="text-sm font-bold text-gray-800 dark:text-white">{SOCIALS.email}</p>
              </div>
            </a>

            {/* Social icons */}
            <div className="flex justify-center sm:justify-start gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  className="w-12 h-12 flex items-center justify-center rounded-xl
                    bg-white dark:bg-gray-800
                    border border-gray-200 dark:border-gray-700
                    text-gray-600 dark:text-gray-400
                    hover:bg-blue-600 hover:text-white hover:border-blue-600
                    dark:hover:bg-blue-600 dark:hover:text-white dark:hover:border-blue-600
                    transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form 
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              required
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
            <textarea
              name="message"
              placeholder="Tell me about your project..."
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-sm flex items-center
                justify-center gap-2 transition-all
                ${sent
                  ? "bg-green-500 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25"
                }
                ${loading ? "opacity-80 cursor-not-allowed" : ""}`}
            >
              {sent ? (
                <><FiCheckCircle size={18} /> Message Sent!</>
              ) : loading ? (
                <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</>
              ) : (
                <><FiSend size={16} /> Send Message</>
              )}
            </button>
          </form>
          */}
        </div>
      </div>
    </section>
  );
}