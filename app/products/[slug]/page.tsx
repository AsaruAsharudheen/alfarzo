"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { ArrowLeft, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";

import Image from "next/image";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const product = products.find(p => p.id === slug);
  const relatedProducts = products.filter(p => p.categorySlug === product?.categorySlug && p.id !== slug).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-cream pt-20">
        <h1 className="text-3xl font-bold text-text-dark mb-4">Product Not Found</h1>
        <Link href="/products" className="text-primary font-bold hover:underline">
          Return to Products
        </Link>
      </div>
    );
  }

  const whatsappMsg = `Hello ALFARZO, I am interested in ${product.name}. Please share the details.`;
  const whatsappUrl = `https://wa.me/919747371690?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className="pt-28 pb-20 min-h-screen bg-ivory">
      <div className="container mx-auto px-4 max-w-[1280px]">
        
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center text-sm font-medium text-text-muted">
          <Link href="/products" className="hover:text-primary flex items-center">
            <ArrowLeft size={16} className="mr-1" />
            Back to Products
          </Link>
          <span className="mx-3">/</span>
          <Link href={`/categories/${product.categorySlug}`} className="hover:text-primary">
            {product.category}
          </Link>
          <span className="mx-3">/</span>
          <span className="text-text-dark">{product.name}</span>
        </div>

        {/* Product Detail Layout */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-black/5 flex flex-col lg:flex-row mb-20">
          
          {/* Image */}
          <div className={`w-full lg:w-1/2 aspect-square md:aspect-auto md:min-h-[500px] relative ${product.imageFit === "contain" ? "bg-white" : "bg-gray-100"}`}>
            <Image 
              src={product.image}
              alt={product.name}
              fill
              className={product.imageFit === "contain" ? "object-contain p-8" : "object-cover"}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          
          {/* Content */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col">
            <div className="mb-2">
              <span className="inline-block px-3 py-1 rounded-full bg-cream text-primary text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text-dark mb-6 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-lg text-text-muted leading-relaxed mb-8">
              {product.description}
            </p>
            
            {product.highlights && (
              <div className="mb-10">
                <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider mb-4 border-b border-black/5 pb-2">
                  Highlights
                </h3>
                <ul className="space-y-3">
                  {product.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start text-text-dark">
                      <CheckCircle2 size={20} className="text-gold mr-3 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="mt-auto pt-8 border-t border-black/5 flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-full bg-green-500 text-white font-bold text-lg hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20"
              >
                <MessageCircle size={20} />
                <span>Enquire on WhatsApp</span>
              </a>
              <a 
                href="tel:+919747371690"
                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 py-4 px-8 rounded-full bg-cream text-primary font-bold hover:bg-primary/10 transition-colors"
              >
                <Phone size={20} />
                <span>Call Us</span>
              </a>
            </div>
          </div>
          
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-text-dark">
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map(related => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
