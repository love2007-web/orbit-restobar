"use client";
import { motion } from "framer-motion";
import { Wine, Flame, Sparkles, Moon, Music, Clock } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      icon: Flame,
      title: "Fine Dining",
      desc: "Curated multi-sensory global culinary creations and local fusions.",
    },
    {
      icon: Wine,
      title: "Cocktails & Craft Drinks",
      desc: "Exotic and classic mocktails crafted by elite mixologists.",
    },
    {
      icon: Moon,
      title: "Elite Nightlife",
      desc: "The heartbeat of Ibadan nightlife featuring dynamic light shows.",
    },
    {
      icon: Sparkles,
      title: "VIP Lounge",
      desc: "Plush private lounges with premium bottle services.",
    },
    {
      icon: Music,
      title: "Live Entertainment",
      desc: "Rotating rosters of top local and international DJs.",
    },
    {
      icon: Clock,
      title: "24/7 Access",
      desc: "A timeless safe-haven ready whenever your cravings kick in.",
    },
  ];

  return (
    <section id="experiences" className="relative w-full py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em]">
            Sensory Offerings
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase mt-4">
            The Orbit Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group p-8 rounded-2xl glassmorphism hover:border-amber-500/30 transition-all duration-300 flex flex-col items-start cursor-pointer"
              >
                {/* Glow Backdrop */}
                <div className="absolute inset-0 bg-linear-to-br from-amber-500/0 via-amber-500/0 to-orange-500/0 group-hover:from-amber-500/5 group-hover:to-orange-500/5 transition-all duration-500 rounded-2xl pointer-events-none" />

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-amber-500 mb-6 group-hover:text-black group-hover:bg-amber-500 transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                  {exp.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
                  {exp.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
