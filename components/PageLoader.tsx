"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="page-loader"
          className="fixed inset-0 z-[120] pointer-events-none"
          exit={{ transition: { staggerChildren: 0.08 } }}
        >
          {/* Secondary gold trailing curtain that slides up right behind the main screen */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-gold"
          />

          {/* Primary burgundy luxury curtain */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-[#231011] overflow-hidden"
          >
            {/* Subtle ambient glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(151,55,56,0.38)_0%,_rgba(35,16,17,0.95)_68%)]" />

            {/* Decorative sliding horizontal shimmer */}
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "100%", opacity: [0, 0.35, 0] }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-gold/10 to-transparent skew-x-[-20deg]"
            />

            <div className="relative z-10 flex flex-col items-center px-6 text-center">
              {/* Transparent Brand Logo Reveal */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/logo-transparent.png"
                  alt="ALFARZO Dates & Nuts"
                  width={195}
                  height={268}
                  priority
                  className="h-28 sm:h-32 w-auto object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                />
              </motion.div>

              {/* Sliding progress track */}
              <div className="w-44 sm:w-52 h-[2px] bg-white/15 rounded-full overflow-hidden mt-7">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.15, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
                  className="h-full w-full bg-gradient-to-r from-gold/60 via-gold to-cream"
                />
              </div>

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-4 text-[11px] font-medium tracking-[0.25em] uppercase text-cream/60"
              >
                Cherpulassery • Dates &amp; Gifting
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
