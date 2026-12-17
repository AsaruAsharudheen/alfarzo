"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const category = categories.find(c => c.slug === slug);
  const categoryProducts = products.filter(p => p.categorySlug === slug);

  if (!category) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-cream pt-20">
        <h1 className="text-3xl font-bold text-text-dark mb-4">Category Not Found</h1>
        <Link href="/products" className="text-primary font-bold hover:underline">
          Return to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-cream">
      
      {/* Category Header */}
      <div className="bg-primary-dark text-white py-20 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20"></div>
        <div className="container mx-auto px-4 max-w-[1280px] relative z-10 text-center">
          <Link href="/products" className="inline-flex items-center text-white/70 hover:text-white text-sm font-medium mb-6">
            <ArrowLeft size={16} className="mr-2" />
            Back to All Products
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-white">{category.name}</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            {category.description}
          </p>
        </div>
      </div>

      {/* Category Products */}
      <div className="container mx-auto px-4 max-w-[1280px]">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-text-muted font-medium text-lg">
            Showing <span className="font-bold text-text-dark">{categoryProducts.length}</span> products
          </p>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {categoryProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-16 text-center border border-black/5 shadow-sm max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-text-dark mb-4">New products coming soon!</h3>
            <p className="text-text-muted mb-8">
              We are currently updating our {category.name} collection. Please check back later or explore our other premium products.
            </p>
            <Link 
              href="/products"
              className="inline-flex px-8 py-3 bg-primary text-white rounded-full font-bold hover:bg-primary-dark transition-colors"
            >
              Explore All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
