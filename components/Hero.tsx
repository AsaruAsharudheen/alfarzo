"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const heroHighlights = [
  {
    id: "quality",
    tab: "Premium Quality Selection",
    shortTab: "Quality Selection",
    lines: ["Curated", "Dates, Nuts &", "Chocolates"],
    ctaText: "Explore now",
    href: "/products",
    leftImage: "/hero-kunafa-transparent.png",
    leftAlt: "Dubai Kunafa Chocolate",
    rightImage: "/hero-toblerone-transparent.png",
    rightAlt: "Toblerone Swiss Milk Chocolate",
  },
  {
    id: "natural",
    tab: "Natural and Nutritious",
    shortTab: "Natural & Fresh",
    lines: ["Simply", "Dates, Nuts &", "Dried Fruits"],
    ctaText: "Explore now",
    href: "/categories",
    leftImage: "/hero-left.png",
    leftAlt: "Bowl of roasted almonds and Medjool dates",
    rightImage: "/hero-right.png",
    rightAlt: "Bowl of dried apricots, pistachios and fresh figs",
  },
  {
    id: "variety",
    tab: "Variety and Versatility",
    shortTab: "Variety & Gifts",
    lines: ["Kunafa,", "Chocolates &", "Gift Hampers"],
    ctaText: "Explore gifting",
    href: "/gifting",
    leftImage: "/hero-kunafabar-transparent.png",
    leftAlt: "Belgian Kunafa Chocolate Bar",
    rightImage: "/hero-snickers-transparent.png",
    rightAlt: "Snickers Chocolate Bar",
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(1);

  // Auto-advance every 5 seconds; resets timer whenever activeTab changes manually
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveTab((prev) => (prev + 1) % heroHighlights.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const current = heroHighlights[activeTab];

  return (
    <section className="relative min-h-[100svh] md:min-h-[90vh] bg-white text-text-dark flex flex-col justify-between pt-24 pb-7 md:pt-32 md:pb-12 overflow-hidden">
      {/* Main Symmetrical Hero Stage */}
      <div className="relative flex-1 flex items-center justify-center w-full max-w-[1440px] mx-auto px-4 md:px-8">
        
        {/* Left Visual (Tablet & Desktop Side Framing) */}
        <div className="hidden md:block absolute left-[-3%] lg:left-2 xl:left-6 top-1/2 -translate-y-1/2 w-[240px] lg:w-[320px] xl:w-[380px] aspect-square pointer-events-none select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-left`}
              initial={{ opacity: 0, x: -26, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full"
            >
              <Image
                src={current.leftImage}
                alt={current.leftAlt}
                fill
                priority
                sizes="(max-width: 1024px) 240px, 380px"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center Typography, CTA & Mobile Editorial Stage */}
        <div className="relative z-10 w-full max-w-xl mx-auto text-center px-1 py-4 md:py-12">
          <p className="md:hidden text-[11px] font-semibold tracking-[0.24em] uppercase text-gold mb-3">
            Manjakkal, Cherpulassery
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h1 className="text-[2.4rem] sm:text-5xl md:text-[3.75rem] lg:text-[4.25rem] font-extrabold text-text-dark leading-[1.06] tracking-tight mb-6 md:mb-8">
                {current.lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <Link
                href={current.href}
                className="inline-flex items-center justify-center px-8 py-2.5 rounded-full border border-text-dark/40 text-text-dark text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary active:scale-[0.98] transition-all duration-200"
              >
                {current.ctaText}
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Staggered Boutique Visual Stage */}
          <div className="mt-8 relative h-[230px] sm:h-[260px] w-full max-w-[350px] mx-auto md:hidden">
            {/* Soft warm ivory ambient pedestals */}
            <div className="absolute left-2 top-2 w-36 h-36 rounded-full bg-[#FAF4EC] pointer-events-none" />
            <div className="absolute right-2 bottom-2 w-36 h-36 rounded-full bg-[#FAF4EC] pointer-events-none" />

            {/* Top-Left Staggered Visual */}
            <div className="absolute left-0 top-0 w-[166px] h-[166px] sm:w-[190px] sm:h-[190px] pointer-events-none select-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-mob-left`}
                  initial={{ opacity: 0, x: -16, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -12, scale: 0.94 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={current.leftImage}
                    alt={current.leftAlt}
                    fill
                    priority
                    sizes="190px"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom-Right Staggered Visual */}
            <div className="absolute right-0 bottom-0 w-[166px] h-[166px] sm:w-[190px] sm:h-[190px] pointer-events-none select-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-mob-right`}
                  initial={{ opacity: 0, x: 16, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 12, scale: 0.94 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={current.rightImage}
                    alt={current.rightAlt}
                    fill
                    priority
                    sizes="190px"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Visual (Tablet & Desktop Side Framing) */}
        <div className="hidden md:block absolute right-[-3%] lg:right-2 xl:right-6 top-1/2 -translate-y-1/2 w-[240px] lg:w-[320px] xl:w-[380px] aspect-square pointer-events-none select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-right`}
              initial={{ opacity: 0, x: 26, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full"
            >
              <Image
                src={current.rightImage}
                alt={current.rightAlt}
                fill
                priority
                sizes="(max-width: 1024px) 240px, 380px"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom 3-Pillar Interactive Selector (Single-row clean mobile grid + Desktop row) */}
      <div className="relative z-10 container mx-auto px-4 max-w-[960px] pt-4 md:pt-6">
        <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-14 sm:gap-y-3">
          {heroHighlights.map((item, idx) => {
            const isActive = idx === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`relative pb-2 text-[11px] sm:text-sm font-medium transition-colors cursor-pointer text-center whitespace-nowrap ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-text-dark/65 hover:text-text-dark"
                }`}
              >
                <span className="sm:hidden">{item.shortTab}</span>
                <span className="hidden sm:inline">{item.tab}</span>

                {/* Subtle base track + 5s animated active underline */}
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black/5 rounded-full overflow-hidden">
                  {isActive && (
                    <motion.span
                      key={`progress-${activeTab}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 5, ease: "linear" }}
                      className="block w-full h-full bg-primary origin-left"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
