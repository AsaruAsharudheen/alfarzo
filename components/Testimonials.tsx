"use client";

import { testimonials } from "@/data/testimonials";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-4 max-w-[1280px]">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4"
          >
            What Our Customers Say
          </motion.h2>
          <div className="w-16 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-nowrap md:grid md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[280px] md:min-w-0 bg-white p-8 rounded-3xl shadow-sm border border-black/5 snap-center relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/10" size={48} />
              
              <div className="flex space-x-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              
              <p className="text-text-muted leading-relaxed mb-8 relative z-10 font-medium">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto">
                <p className="font-bold text-text-dark">
                  {testimonial.name}
                </p>
                <p className="text-xs text-primary font-semibold mt-1">
                  Verified Customer
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
