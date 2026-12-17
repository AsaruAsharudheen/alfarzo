"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 bg-cream min-h-screen">
      
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-dark mb-6 leading-tight">
                About <span className="text-primary">ALFARZO</span>
              </h1>
              
              <div className="w-16 h-1 bg-gold mb-8 rounded-full"></div>
              
              <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-6 font-light">
                ALFARZO DATES & NUTS brings together premium dates, dry fruits, chocolates, snacks and gifting selections under one carefully curated destination.
              </p>
              
              <p className="text-lg text-text-muted leading-relaxed mb-10 font-light">
                Located in the heart of Cherpulassery, we are dedicated to providing our community with the finest quality products sourced globally, ensuring every bite and every gift is truly memorable.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Premium Dates & Dry Fruits",
                  "Quality Products",
                  "Thoughtful Gifting",
                  "Special Occasions",
                  "Carefully Curated Selection",
                  "Exceptional Customer Service"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 text-text-dark font-semibold">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 w-full"
            >
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl border-8 border-white bg-gray-200">
                <Image 
                  src="/WhatsApp Image 2026-09-23 at 10.59.43 PM.jpeg" 
                  alt="ALFARZO Dates & Nuts Store Interior" 
                  fill 
                  className="object-cover" 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-primary-dark text-white rounded-t-[3rem] mt-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-primary-dark to-primary-dark opacity-80"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 blur-[100px] rounded-full"></div>
        
        <div className="container mx-auto px-4 max-w-[1280px] relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Promise</h2>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              We believe that premium quality is not just a standard, but an experience we deliver with every product.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { title: "Uncompromising Quality", desc: "Every product on our shelves is tasted and tested to meet our high standards of excellence." },
              { title: "Artful Gifting", desc: "We transform premium ingredients into beautiful gifts that express exactly what you want to say." },
              { title: "Community First", desc: "Serving Cherpulassery with pride, bringing global tastes to our local community." }
            ].map((value, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm">
                <div className="w-16 h-16 rounded-full bg-white/10 mx-auto mb-6 flex items-center justify-center text-gold text-2xl font-bold">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-white/70 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
}
