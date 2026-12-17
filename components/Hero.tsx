"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToDestinations = () => {
    const el = document.getElementById("destinations");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-[85vh] sm:min-h-[92vh] lg:min-h-[94vh] flex items-center select-none overflow-hidden bg-[#131b14]">
      {/* Background Photography spanning full bleed edge to edge */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-lake-cottage.jpg"
          alt="Hillside cottage veranda overlooking a serene mountain lake at sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center] sm:object-[62%_center] md:object-center scale-105 transition-transform duration-[12000ms] ease-out"
        />

        {/* Cinematic rich warm gradient overlays for flawless text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/35" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Hero Content Container aligned with site grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-16 sm:pb-20">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Editorial Serif Headline */}
          <h1 className="hero-heading mb-4">
            <span className="hero-line-1">Stay slow</span>{" "}
            <span className="hero-line-2">
              Live <span className="hero-word-full">full</span>
            </span>
          </h1>

          {/* Warm Ochre Tagline */}
          <div className="hero-subtext">
            <p className="text-[#e2ba84] text-base sm:text-xl font-medium tracking-wide mb-8 drop-shadow-sm">
              Make memories, cherish moments, stay together
            </p>
          </div>

          {/* Interactive Call-To-Action Button */}
          <div className="hero-cta flex flex-wrap items-center justify-center gap-3.5 pt-1">
            {/* Primary Pill Button matching reference image */}
            <button
              onClick={scrollToDestinations}
              className="group inline-flex items-center space-x-2.5 px-6 sm:px-7 py-3 rounded-full bg-[#1b2b1f]/90 hover:bg-[#1b2b1f] text-[#f4efe6] text-xs sm:text-sm font-semibold tracking-wider uppercase border border-[#c29053]/70 hover:border-[#e2ba84] shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              <span>EXPLORE OUR STAYS</span>
              <ArrowRight className="w-4 h-4 text-[#e2ba84] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
