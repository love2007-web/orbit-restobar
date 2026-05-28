"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-36 bg-neutral-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Storytelling Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2 }}
        >
          <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em]">
            Our Essence
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-wider mt-4 mb-8">
            The Orbit Philosophy
          </h2>
          <div className="space-y-6 text-neutral-400 font-light leading-relaxed text-base md:text-lg">
            <p>
              Orbit RestoBar is more than a restaurant — it is an immersive
              experience. Nestled in Ibadan, we offer a masterful balance of
              gourmet fine dining and high-energy nightlife.
            </p>
            <p>
              From custom cocktails curated by world-class mixologists to
              international-grade grills and local fusion signatures, every
              plate serves as a piece of edible art designed to stimulate the
              senses.
            </p>
            <p>
              When the sun sets, Orbit transitions into a high-end luxury lounge
              with state-of-the-art acoustics, kinetic light arrays, and VIP
              service standard to premium global hotspots.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
            <div>
              <span className="block text-2xl md:text-3xl font-black text-amber-500">
                24H
              </span>
              <span className="text-xs text-neutral-500 uppercase tracking-widest mt-1 block">
                Always Open
              </span>
            </div>
            <div>
              <span className="block text-2xl md:text-3xl font-black text-amber-500">
                5-Star
              </span>
              <span className="text-xs text-neutral-500 uppercase tracking-widest mt-1 block">
                Fine Dining
              </span>
            </div>
            <div>
              <span className="block text-2xl md:text-3xl font-black text-amber-500">
                Elite
              </span>
              <span className="text-xs text-neutral-500 uppercase tracking-widest mt-1 block">
                VIP Lounges
              </span>
            </div>
          </div>
        </motion.div>

        {/* Cinematic Imagery Right Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5 }}
          className="relative group"
        >
          {/* Decorative glowing backdrops */}
          <div className="absolute -inset-1.5 rounded-2xl bg-linear-to-r from-amber-500 to-orange-600 opacity-20 blur-2xl group-hover:opacity-35 transition duration-1000" />

          <div className="relative rounded-xl overflow-hidden aspect-4/5 bg-neutral-900 border border-white/10 shadow-2xl">
            {/* Visual Placeholder: Use high-end dark restaurant lounge graphics */}
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200"
              alt="Orbit RestoBar Interior Lounge"
              className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
