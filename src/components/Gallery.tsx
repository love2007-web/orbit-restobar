"use client";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800",
      aspect: "aspect-square",
    },
    {
      src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
      aspect: "aspect-[3/4]",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
      aspect: "aspect-[4/3]",
    },
    {
      src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800",
      aspect: "aspect-square",
    },
  ];

  return (
    <section id="gallery" className="relative w-full py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em]">
            Ambience
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase mt-4">
            Visual Pleasures
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`relative break-inside-avoid rounded-xl overflow-hidden group border border-white/10 ${img.aspect}`}
            >
              <img
                src={img.src}
                alt="Orbit Ambience Gallery"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 cursor-pointer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
