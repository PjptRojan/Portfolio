import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { navLinks, personalInfo } from "../data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface-950/80 backdrop-blur-xl border-b border-surface-800/50 shadow-lg shadow-surface-950/20"
          : "bg-transparent"
      } ${theme === "light" ? "!bg-white/80 !border-surface-200/50" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="hero"
            smooth
            duration={500}
            className="text-xl font-bold cursor-pointer group"
          >
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent group-hover:from-primary-300 group-hover:to-primary-500 transition-all duration-300">
              {personalInfo.name.split(" ")[0]}
            </span>
            <span className="text-surface-400 group-hover:text-surface-300 transition-colors">
              .dev
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                spy
                smooth
                offset={-80}
                duration={500}
                activeClass="!text-primary-400"
                className="px-4 py-2 text-sm font-medium text-surface-400 hover:text-primary-400 transition-colors duration-200 cursor-pointer rounded-lg hover:bg-primary-500/5"
              >
                {link.name}
              </Link>
            ))}

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="ml-2 p-2.5 rounded-xl text-surface-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Resume */}
            <a
              href={personalInfo.resumeUrl}
              download={`${personalInfo.name}.pdf`}
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:from-primary-500 hover:to-primary-400 shadow-lg shadow-primary-600/25 hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-surface-400 hover:text-primary-400 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-surface-400 hover:text-primary-400 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden border-t ${
              theme === "light"
                ? "bg-white/95 border-surface-200"
                : "bg-surface-950/95 border-surface-800"
            } backdrop-blur-xl`}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy
                  smooth
                  offset={-64}
                  duration={500}
                  activeClass="!text-primary-400 !bg-primary-500/10"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-surface-400 hover:text-primary-400 hover:bg-primary-500/5 rounded-xl transition-all cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={personalInfo.resumeUrl}
                download
                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
