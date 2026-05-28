"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuPreview() {
  const categories = [
    "Grills",
    "Rice Dishes",
    "Cocktails",
    "Desserts",
    "Seafood",
  ];
  const [activeCategory, setActiveCategory] = useState("Grills");

  const menuItems = [
    {
      name: "Smoked Wagyu Suya Ribs",
      price: "₦38,000",
      desc: "Slow-roasted Wagyu ribs glazed in specialized indigenous spices and honey.",
      category: "Grills",
    },
    {
      name: "Orbit Signature Mixed Platter",
      price: "₦45,000",
      desc: "Assortment of grilled turkey, lamb rack, prawns, sweet potato mash.",
      category: "Grills",
    },
    {
      name: "Smoked Seafood Jollof",
      price: "₦25,000",
      desc: "Premium woodfired basmati rice cooked in robust rich tomato essence.",
      category: "Rice Dishes",
    },
    {
      name: "Truffle Fried Rice",
      price: "₦22,000",
      desc: "Aromatic jasmine rice tossed in authentic Italian black truffle paste.",
      category: "Rice Dishes",
    },
    {
      name: "The Cosmic Eclipse",
      price: "₦12,000",
      desc: "Premium dark rum, charcoal reduction, fresh mint, splash of champagne.",
      category: "Cocktails",
    },
    {
      name: "Gold Leaf Crème Brûlée",
      price: "₦15,000",
      desc: "Velvety vanilla bean custard with hardened sugar crust and 24K edible gold.",
      category: "Desserts",
    },
    {
      name: "Glazed Jumbo Lobster Tail",
      price: "₦52,000",
      desc: "Grilled fresh Atlantic lobster buttered with local spices and lemon-herb sauce.",
      category: "Seafood",
    },
  ];

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory,
  );

  return (
    <section
      id="menu"
      className="relative w-full py-24 bg-neutral-950/90 border-t border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em]">
            Sensory Delights
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase mt-4">
            Curated Taste
          </h2>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 border ${
                activeCategory === cat
                  ? "border-amber-500 text-black bg-amber-500"
                  : "border-white/10 text-neutral-400 hover:text-white hover:border-white/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-75">
          <AnimatePresence >
            {filteredItems.map((item) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-between p-6 rounded-xl glassmorphism"
              >
                <div>
                  <div className="flex justify-between items-baseline mb-3">
                    <h3 className="text-lg md:text-xl font-bold text-white tracking-wide">
                      {item.name}
                    </h3>
                    <span className="text-amber-500 font-extrabold text-sm md:text-lg whitespace-nowrap ml-4">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-neutral-400 text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 border-t border-white/5 pt-3 flex justify-between items-center text-[10px] uppercase tracking-widest text-neutral-500">
                  <span>Dine-In • Takeaway • Delivery</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
