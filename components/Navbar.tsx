"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const leftLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Categories", href: "/categories" },
];

const rightLinks = [
  { name: "Gifting", href: "/gifting" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const allNavLinks = [...leftLinks, ...rightLinks];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-black/5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-[1280px]">
          <div className="flex items-center justify-between lg:grid lg:grid-cols-3 lg:items-center">
            
            {/* Desktop Left Links */}
            <nav className="hidden lg:flex items-center space-x-8 justify-end pr-10">
              {leftLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? "text-primary font-semibold"
                        : "text-text-dark/85 hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Brand Logo (Left on mobile, Centered on desktop) */}
            <div className="flex items-center justify-start lg:justify-center">
              <Link href="/" className="inline-flex items-center z-50 relative group">
                <Image
                  src="/logo-burgundy.png"
                  alt="ALFARZO Dates & Nuts"
                  width={195}
                  height={268}
                  priority
                  className="h-11 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Desktop Right Links */}
            <div className="hidden lg:flex items-center justify-start pl-10 space-x-7">
              <nav className="flex items-center space-x-7">
                {rightLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-sm font-medium transition-colors ${
                        isActive
                          ? "text-primary font-semibold"
                          : "text-text-dark/85 hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center justify-end z-50">
              <button
                aria-label="Toggle menu"
                className="p-2 -mr-2 text-text-dark hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white z-[100] flex flex-col lg:hidden"
          >
            {/* Overlay Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/5 bg-white">
              <Link href="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
                <Image
                  src="/logo-burgundy.png"
                  alt="ALFARZO Dates & Nuts"
                  width={195}
                  height={268}
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <button
                aria-label="Close menu"
                className="p-2 -mr-2 text-primary-dark"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={28} className="font-bold stroke-[3]" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col">
              <nav className="flex flex-col">
                {allNavLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-4 text-base font-bold transition-colors border-b ${
                        isActive
                          ? "text-gold border-gold"
                          : "text-text-dark border-black/5 hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8 flex flex-col space-y-4">
                <a
                  href="https://wa.me/919747371690"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-primary-dark text-white font-bold text-sm hover:bg-primary transition-colors shadow-md"
                >
                  <MessageCircle size={18} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
