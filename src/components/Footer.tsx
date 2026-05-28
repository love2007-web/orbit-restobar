"use client";
import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full py-16 bg-neutral-950 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-12">
        
        {/* Logo and Brand Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a href="#" className="flex items-center gap-2 text-2xl font-black tracking-[0.25em] text-white">
            <Compass className="w-6 h-6 text-amber-500" />
            ORBIT <span className="text-amber-500 font-light">BAR</span>
          </a>
          <p className="text-xs text-neutral-500 mt-4 max-w-sm font-light">
            Luxury fine dining and nightlife experiences in the heart of Ibadan. Open 24 Hours.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest text-neutral-400">
          <a href="#about" className="hover:text-amber-500 transition-colors">About</a>
          <a href="#experiences" className="hover:text-amber-500 transition-colors">Experiences</a>
          <a href="#menu" className="hover:text-amber-500 transition-colors">Menu</a>
          <a href="#reservation" className="hover:text-amber-500 transition-colors">Reservations</a>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex items-center gap-6 text-neutral-400">
            <a href="#" className="hover:text-amber-500 transition-colors"><Compass className="w-5 h-5" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Compass className="w-5 h-5" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Compass className="w-5 h-5" /></a>
          </div>
          <p className="text-[10px] text-neutral-600 tracking-wide">
            © {new Date().getFullYear()} Orbit RestoBar. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}