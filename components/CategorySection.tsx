"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { motion } from "framer-motion";

export default function CategorySection() {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-4 md:px-8 max-w-[1280px]">
        {/* Section Header */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-gold mb-3"
          >
            Curated Varieties
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl md:text-4xl lg:text-[2.65rem] font-extrabold text-text-dark mb-3 tracking-tight"
          >
            Explore Our Collection
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-base md:text-lg font-normal"
          >
            Something special for every taste and every occasion.
          </motion.p>
        </div>

        {/* Unified Boutique Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.45 }}
              className="h-full"
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group flex flex-col h-full rounded-3xl bg-white border border-black/[0.06] shadow-[0_6px_24px_rgba(43,34,32,0.04)] hover:shadow-[0_18px_40px_rgba(151,55,56,0.10)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* Inset Framed Media Stage */}
                <div className="p-3 pb-0">
                  <div className="aspect-[4/3] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FAF5EE] to-[#EFE5D8]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`${
                        category.imageFit === "contain"
                          ? "object-contain p-5 mix-blend-multiply"
                          : "object-cover"
                      } transition-transform duration-500 group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 pt-4 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-text-dark mb-1.5 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed line-clamp-2 mb-4">
                    {category.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-black/5 flex items-center justify-between text-primary text-xs sm:text-sm font-bold">
                    <span>Explore Collection</span>
                    <ArrowRight
                      size={15}
                      className="transform transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
