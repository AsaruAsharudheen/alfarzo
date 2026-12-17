"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import Image from "next/image";

const giftingCategories = [
  {
    id: "birthday",
    title: "Birthday Hampers",
    description: "Celebrate their special day with a beautiful selection of chocolates, sweets, and premium treats.",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wedding",
    title: "Engagement & Wedding",
    description: "Elegant hampers and gifts to celebrate love and new beginnings.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "festival",
    title: "Festival Gifting",
    description: "Special collections for Eid, Diwali, Christmas, and other celebrations.",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "corporate",
    title: "Corporate Gifts",
    description: "Premium curated boxes for clients, partners, and employees.",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80"
  }
];

export default function GiftingSection() {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-4 max-w-[1280px]">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-text-dark mb-6"
          >
            Make Every Occasion <span className="text-primary">Special</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-lg leading-relaxed"
          >
            Thoughtfully curated gifts for celebrations, milestones and memorable moments. 
            Choose from our pre-designed hampers or create a custom box.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {giftingCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link href={`/gifting#${category.id}`} className="group block h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 flex flex-col sm:flex-row">
                <div className="w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-gray-100 relative overflow-hidden">
                  <Image 
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 40vw"
                  />
                </div>
                <div className="p-6 sm:p-8 w-full sm:w-3/5 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-text-dark mb-3 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-text-muted mb-6 leading-relaxed">
                    {category.description}
                  </p>
                  <div className="mt-auto flex items-center text-primary font-bold">
                    <span>View Collection</span>
                    <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Custom Hamper Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary-dark rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-primary-dark to-primary-dark opacity-80"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Create Your Perfect Gift</h3>
            <p className="text-white/80 text-lg mb-8">
              Choose your favourite chocolates, dates, dry fruits and treats. We'll help you create a beautiful hamper for your occasion.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="px-8 py-3 bg-white text-primary rounded-full font-bold hover:bg-cream transition-colors">
                Contact to Customize
              </Link>
              <a href="https://wa.me/919747371690" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-transparent border border-white/30 rounded-full font-bold hover:bg-white/10 transition-colors">
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
