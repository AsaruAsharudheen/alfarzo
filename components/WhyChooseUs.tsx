"use client";

import { Star, ShieldCheck, HeartHandshake, PackageOpen, Sparkles, Gem } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { icon: Gem, title: "Premium Selection", desc: "Only the highest quality dates, nuts, and chocolates." },
  { icon: ShieldCheck, title: "Quality You Can Trust", desc: "Sourced from the best farms and chocolatiers globally." },
  { icon: HeartHandshake, title: "Perfect for Gifting", desc: "Beautifully packaged to make every occasion memorable." },
  { icon: PackageOpen, title: "Wide Variety", desc: "From healthy snacks to indulgent kunafa chocolates." },
  { icon: Sparkles, title: "Beautiful Presentation", desc: "Elegant aesthetics that match the premium taste." },
  { icon: Star, title: "Personalised Hampers", desc: "Customized gift boxes tailored to your needs and budget." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-[1280px]">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4"
          >
            Why Choose ALFARZO?
          </motion.h2>
          <div className="w-16 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-8 rounded-3xl bg-ivory/50 border border-black/5 hover:bg-cream transition-colors duration-300 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-6">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-text-dark mb-3">
                  {reason.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
