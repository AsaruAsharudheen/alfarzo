"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import { Search, Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
                          
    const matchesCategory = selectedCategory === "all" || product.categorySlug === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-20 min-h-screen bg-cream">
      {/* Header & Search */}
      <div className="bg-primary-dark text-white py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-primary-dark to-primary-dark opacity-80"></div>
        
        <div className="container mx-auto px-4 max-w-[1280px] relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Products</h1>
          
          <div className="max-w-2xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="absolute left-4 text-primary" size={20} />
              <input
                type="text"
                placeholder="Search chocolates, dates, nuts, snacks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-white rounded-full text-text-dark font-medium shadow-xl focus:outline-none focus:ring-4 focus:ring-primary/30 transition-shadow"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-text-muted hover:text-text-dark"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-[1280px]">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="w-full lg:w-64 shrink-0">
            <div className="bg-white lg:rounded-2xl p-4 lg:p-6 rounded-xl shadow-sm border border-black/5 lg:sticky top-24">
              <div className="hidden lg:flex items-center space-x-2 mb-6 text-text-dark font-bold pb-4 border-b border-black/5">
                <Filter size={18} />
                <span>Categories</span>
              </div>
              
              <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 lg:gap-2 pb-2 lg:pb-0 scrollbar-hide -mx-2 px-2 lg:mx-0 lg:px-0">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full text-left px-4 py-2 lg:py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    selectedCategory === "all" 
                      ? "bg-primary text-white" 
                      : "bg-cream/50 lg:bg-transparent text-text-muted hover:bg-cream hover:text-text-dark"
                  }`}
                >
                  All Products
                </button>
                
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full text-left px-4 py-2 lg:py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      selectedCategory === category.slug 
                        ? "bg-primary text-white" 
                        : "bg-cream/50 lg:bg-transparent text-text-muted hover:bg-cream hover:text-text-dark"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-text-muted font-medium">
                Showing {filteredProducts.length} results
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                <AnimatePresence>
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-black/5 shadow-sm">
                <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <Search size={32} />
                </div>
                <h3 className="text-2xl font-bold text-text-dark mb-3">No products found</h3>
                <p className="text-text-muted max-w-md mx-auto">
                  Try searching for another product, or explore our categories to find what you're looking for.
                </p>
                <button 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="mt-8 px-6 py-2.5 bg-primary text-white rounded-full font-bold hover:bg-primary-dark transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
