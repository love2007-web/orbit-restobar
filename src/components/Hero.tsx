"use client";
import { motion } from "framer-motion";
import CanvasOrbit from "./CanvasOrbit";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-neutral-950">
      <CanvasOrbit />

      {/* Cinematic radial glow overlay */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism-light mb-8 text-xs font-semibold uppercase tracking-[0.3em] text-amber-500/90"
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          The Epitome of Fine Dining & Nightlife
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-6"
        >
          Where Luxury <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-500 via-amber-400 to-orange-500">
            Meets Flavor
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="text-neutral-400 max-w-xl mx-auto text-base sm:text-lg tracking-wide font-light mb-10 leading-relaxed"
        >
          Ibadan’s premium 24-hour sensory dining and elite rooftop nightlife
          experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-center items-center gap-5"
        >
          <a
            href="#reservation"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-linear-to-r from-amber-500 to-amber-600 text-black font-bold uppercase tracking-widest text-sm shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300"
          >
            Reserve Table
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 rounded-full glassmorphism text-white font-semibold uppercase tracking-widest text-sm hover:bg-white/10 transition-all duration-300 border border-white/10"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1 h-3 rounded-full bg-amber-500"
        />
      </div>
    </section>
  );
}
