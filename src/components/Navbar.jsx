
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFileDownload,
} from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "About", id: "about" },
  { name: "Skills", id: "tech-stack" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/matheeshagit",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/matheesha-shehan-24502623a",
    label: "LinkedIn",
  },
  {
    icon: FaEnvelope,
    href: "mailto:12matheesha@gmail.com",
    label: "Email",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ["hero", ...navLinks.map((link) => link.id)];

      let current = "hero";

      sections.forEach((id) => {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top <= 180) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const socialIcon = (item) => {
    const Icon = item.icon;

    return (
      <a
        key={item.label}
        href={item.href}
        aria-label={item.label}
        target={item.href.startsWith("http") ? "_blank" : undefined}
        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="text-slate-400 hover:text-primary hover:-translate-y-1 transition-all duration-300"
      >
        <Icon size={19} />
      </a>
    );
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080e1b]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-2xl font-extrabold tracking-tight text-white"
          >
            Matheesha<span className="gradient-text">.</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative text-sm font-medium transition-colors duration-300 py-2 ${
                  activeSection === link.id
                    ? "text-primary"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {link.name}

                {activeSection === link.id && (
                  <motion.span
                    layoutId="navbar-indicator"
                    className="absolute left-0 -bottom-1 w-full h-0.5 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Desktop social links */}
          <div className="hidden md:flex items-center gap-5">
            {socialLinks.map(socialIcon)}

            <a
              href="/Matheesha_Shehan_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaFileDownload />
              Download CV
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="md:hidden text-white text-2xl hover:text-primary transition"
          >
            <HiMenuAlt3 />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              className="fixed top-0 right-0 h-full w-[min(85%,360px)] bg-[#0f172a] border-l border-white/10 z-[70] p-7 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
            >
              <div className="flex items-center justify-between mb-14">
                <span className="text-xl font-bold text-white">
                  Matheesha<span className="gradient-text">.</span>
                </span>

                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="text-slate-400 hover:text-white text-2xl"
                >
                  <HiX />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`text-left p-4 rounded-xl font-medium transition ${
                      activeSection === link.id
                        ? "bg-emerald-500/10 text-primary border border-emerald-500/20"
                        : "text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>

              <div className="mt-auto space-y-7">
                <a
                  href="/Matheesha_Shehan_CV.pdf"
                  download
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold"
                >
                  <FaFileDownload />
                  Download CV
                </a>

                <div className="flex items-center justify-center gap-7 text-2xl">
                  {socialLinks.map(socialIcon)}
                </div>

                <p className="text-center text-xs text-slate-500">
                  © {new Date().getFullYear()} Matheesha Shehan
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
