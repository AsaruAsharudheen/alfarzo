"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function KunafaFeature() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cream rounded-full -translate-y-1/2 translate-x-1/3 opacity-50 blur-3xl"></div>
      
      <div className="container mx-auto px-4 max-w-[1280px] relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl border-8 border-cream bg-white">
              <Image 
                src="/dubaikunafa.png" 
                alt="Dubai Kunafa Chocolate" 
                fill 
                className="object-contain p-4" 
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-flex items-center space-x-2 bg-cream text-primary px-4 py-2 rounded-full font-bold text-xs mb-8 tracking-wider uppercase">
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></div>
              <span>Signature Collection</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-dark leading-[1.1] mb-6">
              Discover the <span className="text-primary">Dubai Kunafa</span> Experience
            </h2>
            
            <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed max-w-xl">
              Indulge in rich chocolate creations inspired by the irresistible combination of roasted Kunafa, premium nuts, and fine Belgian chocolate. A truly luxurious treat.
            </p>
            
            <div className="space-y-4 mb-10">
              {["Authentic Middle Eastern Flavours", "Premium Belgian Chocolate", "Perfect for Gifting"].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-text-dark font-semibold">
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            
            <Link 
              href="/categories/kunafa-chocolates" 
              className="inline-flex items-center space-x-2 px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg hover:bg-primary-dark transition-colors group"
            >
              <span>Discover Kunafa Chocolates</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
