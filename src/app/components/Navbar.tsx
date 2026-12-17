"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Insights", href: "#insights" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 lg:px-8 pt-3"
      >
        {/* Floating pill that firms up into glass once the page scrolls */}
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between rounded-full pl-5 pr-2 transition-all duration-300 ${
            scrolled
              ? "bg-white/90 border border-line shadow-[0_14px_40px_-20px_rgba(30,45,160,0.35)] py-2"
              : "bg-transparent border border-transparent py-3"
          }`}
        >
          <a href="#" className="hover:opacity-80 transition-opacity">
            <Logo variant="wordmark" theme="light" className="h-9 w-auto" />
          </a>

          <div className="hidden md:flex items-center gap-1 rounded-full bg-white/70 border border-line/80 p-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-foreground hover:bg-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full pl-6 pr-2 py-2 font-display font-semibold text-sm bg-accent text-white hover:bg-accent-deep transition-all duration-300 hover:-translate-y-0.5 glow-accent"
            >
              Let&apos;s Talk
              <span className="w-8 h-8 rounded-full bg-white text-accent flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={15} />
              </span>
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-11 h-11 rounded-full bg-white/80 border border-line flex items-center justify-center text-foreground"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-28 px-6 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center justify-between border-b border-line py-4 text-2xl font-display font-semibold text-foreground"
                >
                  {link.label}
                  <ArrowRight size={20} className="text-accent" />
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-display font-semibold text-sm bg-accent text-white glow-accent"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
