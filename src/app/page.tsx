"use client";
import React from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import MenuPreview from "@/components/MenuPreview";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Rservation";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  // Initialize Lenis kinetic smooth-scrolling
  useSmoothScroll();

  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      {/* Immersive cursor experience */}
      <CustomCursor />

      {/* Primary Sticky Header */}
      <Navbar />

      {/* Main Single Page Sections */}
      <Hero />
      <About />
      <Experience />
      <MenuPreview />
      <Gallery />
      <Reservation />
      <Location />

      {/* Footer */}
      <Footer />
    </main>
  );
}
