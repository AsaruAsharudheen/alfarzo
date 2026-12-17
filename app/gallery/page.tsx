"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const galleryImages = [
  { id: 1, category: "Store", title: "ALFARZO Boutique Wall", span: "md:col-span-2 md:row-span-2", src: "/WhatsApp Image 2026-09-23 at 10.59.43 PM.jpeg", fit: "cover" as const },
  { id: 2, category: "Chocolates", title: "Toblerone Swiss Chocolate", span: "col-span-1 row-span-1", src: "/toblerone.png", fit: "contain" as const },
  { id: 3, category: "Gifting", title: "Store Interior & Gifting Stand", span: "col-span-1 row-span-2", src: "/WhatsApp Image 2026-09-26 at 8.08.18 PM.jpeg", fit: "cover" as const },
  { id: 4, category: "Kunafa", title: "Dubai Kunafa Chocolate", span: "col-span-1 row-span-1", src: "/dubaikunafa.png", fit: "contain" as const },
  { id: 5, category: "Kunafa", title: "Belgian Kunafa Chocolate Bar", span: "col-span-1 row-span-1", src: "/kunafachoclate.png", fit: "contain" as const },
  { id: 6, category: "Store", title: "ALFARZO Cherpulassery Storefront", span: "md:col-span-2 row-span-1", src: "/WhatsApp Image 2026-09-26 at 8.08.18 PM (1).jpeg", fit: "cover" as const },
  { id: 7, category: "Products", title: "Imported Snacks & Ferrero Shelf", span: "col-span-1 row-span-1", src: "/WhatsApp Image 2026-09-22 at 9.23.56 PM.jpeg", fit: "cover" as const },
  { id: 8, category: "Chocolates", title: "Galaxy Flutes", span: "col-span-1 row-span-1", src: "/galaxy.png", fit: "contain" as const },
  { id: 9, category: "Chocolates", title: "Kinder Bueno", span: "col-span-1 row-span-1", src: "/kinder-bueno.png", fit: "contain" as const },
  { id: 10, category: "Products", title: "Arun Ice Creams Freezer", span: "col-span-1 row-span-1", src: "/WhatsApp Image 2026-09-22 at 9.25.05 PM.jpeg", fit: "cover" as const },
  { id: 11, category: "Chocolates", title: "Dairy Milk Silk Bubbly", span: "col-span-1 row-span-1", src: "/bubbly.png", fit: "contain" as const },
  { id: 12, category: "Products", title: "Chocolates & Snacks Wall", span: "col-span-1 row-span-1", src: "/WhatsApp Image 2026-09-22 at 9.25.56 PM.jpeg", fit: "cover" as const },
];

const categories = ["All", "Store", "Products", "Chocolates", "Gifting", "Kunafa"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };
  
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-cream">
      <div className="container mx-auto px-4 max-w-[1280px]">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6">Our Gallery</h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-10">
            Take a visual journey through our store, our premium product collections, and beautifully crafted gift hampers.
          </p>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === cat 
                    ? "bg-primary text-white shadow-md" 
                    : "bg-white text-text-muted hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[200px]">
          <AnimatePresence>
            {filteredImages.map((img, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.fit === "contain" ? "bg-white border border-black/5" : "bg-gray-200"} ${img.span}`}
                onClick={() => openLightbox(index)}
              >
                <Image 
                  src={img.src}
                  alt={img.title}
                  fill
                  className={`${img.fit === "contain" ? "object-contain p-4" : "object-cover object-[center_30%]"} transition-transform duration-700 group-hover:scale-105`}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <span className="text-gold text-xs font-bold uppercase tracking-wider mb-1">{img.category}</span>
                  <h3 className="text-white font-bold text-lg">{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 rounded-full p-2 backdrop-blur-md transition-colors z-10">
              <X size={24} />
            </button>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 font-medium text-sm tracking-widest bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
              {selectedImage + 1} / {filteredImages.length}
            </div>

            <button 
              className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-4 backdrop-blur-md transition-all"
              onClick={prevImage}
            >
              <ChevronLeft size={32} />
            </button>

            <div className="relative w-full max-w-5xl h-[80vh] flex flex-col items-center justify-center p-4">
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden shadow-2xl"
              >
                <Image
                  src={filteredImages[selectedImage].src}
                  alt={filteredImages[selectedImage].title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>
              <div className="mt-6 text-center">
                <h3 className="text-white font-bold text-2xl">{filteredImages[selectedImage].title}</h3>
                <p className="text-gold font-medium mt-2">{filteredImages[selectedImage].category}</p>
              </div>
            </div>

            <button 
              className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-4 backdrop-blur-md transition-all"
              onClick={nextImage}
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
