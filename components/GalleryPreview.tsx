"use client";

import Link from "next/link";
import { ArrowRight, ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

import Image from "next/image";

const previewImages = [
  { src: "/WhatsApp Image 2026-09-23 at 10.59.43 PM.jpeg", alt: "ALFARZO Boutique Logo Wall", fit: "cover" as const },
  { src: "/WhatsApp Image 2026-09-26 at 8.08.18 PM.jpeg", alt: "ALFARZO Store Interior & Gifting", fit: "cover" as const },
  { src: "/WhatsApp Image 2026-09-22 at 9.23.56 PM.jpeg", alt: "Imported Snacks & Ferrero Rocher Shelf", fit: "cover" as const },
  { src: "/dubaikunafa.png", alt: "Dubai Kunafa Chocolate", fit: "contain" as const }
];

export default function GalleryPreview() {
  return (
    <section className="py-24 bg-ivory">
      <div className="container mx-auto px-4 max-w-[1280px]">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4">
              Inside ALFARZO
            </h2>
            <p className="text-text-muted text-lg">
              Take a look at our premium store and beautifully curated collections.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-6 md:mt-0"
          >
            <Link href="/gallery" className="inline-flex items-center space-x-2 text-primary font-bold hover:text-primary-dark transition-colors">
              <span>View Full Gallery</span>
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {previewImages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`rounded-2xl overflow-hidden relative group ${item.fit === "contain" ? "bg-white border border-black/5" : "bg-gray-200"} aspect-square ${
                index === 0 || index === 3 ? "md:aspect-square" : "md:aspect-[4/5]"
              }`}
            >
              <Image 
                src={item.src} 
                alt={item.alt} 
                fill 
                className={`${item.fit === "contain" ? "object-contain p-4" : "object-cover"} transition-transform duration-700 group-hover:scale-110`} 
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                  <ImageIcon size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
