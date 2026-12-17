"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Product } from "@/data/products";

import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappMsg = `Hello ALFARZO, I am interested in ${product.name}. Please share the details.`;
  const whatsappUrl = `https://wa.me/919747371690?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 flex flex-col h-full group">
      <Link href={`/products/${product.id}`} className="block p-2.5 pb-0">
        <div className={`relative aspect-square rounded-xl overflow-hidden ${product.imageFit === "contain" ? "bg-gradient-to-br from-[#FAF5EE] to-[#EFE5D8]" : "bg-gray-50"}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className={`${product.imageFit === "contain" ? "object-contain p-4 mix-blend-multiply" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
          />
          <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold text-primary shadow-sm z-10 border border-black/5">
            {product.category}
          </div>
        </div>
      </Link>
      
      <div className="p-3 sm:p-5 flex flex-col flex-grow">
        <Link href={`/products/${product.id}`} className="block flex-grow">
          <h3 className="font-bold text-sm sm:text-lg text-text-dark mb-1 sm:mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs sm:text-sm text-text-muted line-clamp-2 mb-3 sm:mb-4">
            {product.description}
          </p>
        </Link>
        
        <div className="mt-auto flex flex-row gap-2 pt-3 border-t border-black/5">
          <Link 
            href={`/products/${product.id}`}
            className="flex-1 flex items-center justify-center py-2 sm:py-2.5 rounded-xl bg-cream text-primary font-bold text-xs sm:text-sm hover:bg-primary hover:text-white transition-colors"
          >
            Details
          </Link>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center space-x-1 py-2 sm:py-2.5 rounded-xl bg-green-50 text-green-600 font-bold text-xs sm:text-sm hover:bg-green-500 hover:text-white transition-colors"
          >
            <MessageCircle size={14} className="hidden sm:block" />
            <MessageCircle size={12} className="block sm:hidden" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </div>
  );
}
