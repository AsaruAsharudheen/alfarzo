"use client";

import { Award, Heart, Gift, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Award, text: "Premium Quality" },
  { icon: Heart, text: "Curated Products" },
  { icon: Gift, text: "Perfect for Gifting" },
  { icon: Sparkles, text: "Fresh & Carefully Selected" },
];

export default function TrustStrip() {
  return (
    <div className="bg-white border-y border-black/5 py-8 mt-auto">
      <div className="container mx-auto px-4 max-w-[1280px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center space-y-3"
              >
                <div className="h-12 w-12 rounded-full bg-cream flex items-center justify-center text-gold shadow-sm">
                  <Icon size={24} />
                </div>
                <span className="font-bold text-sm text-text-dark">{feature.text}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
