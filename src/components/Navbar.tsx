"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experiences", href: "#experiences" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Find Us", href: "#location" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled ? "glassmorphism py-4 shadow-lg" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2 text-xl md:text-2xl font-black tracking-[0.25em] text-white"
          >
            <Compass className="w-6 h-6 text-amber-500 animate-spin-slow" />
            ORBIT <span className="text-amber-500 font-light">BAR</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest text-neutral-300 hover:text-amber-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              className="px-6 py-2.5 rounded-full border border-amber-500/50 text-xs font-semibold uppercase tracking-widest text-amber-500 bg-amber-500/5 hover:bg-amber-500 hover:text-black transition-all duration-300"
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile Hamburguer */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-neutral-950/95 flex flex-col justify-center items-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-semibold uppercase tracking-widest text-neutral-200 hover:text-amber-500"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setIsOpen(false)}
              className="mt-4 px-8 py-3 rounded-full bg-amber-500 text-black font-semibold uppercase tracking-widest"
            >
              Reserve Table
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
