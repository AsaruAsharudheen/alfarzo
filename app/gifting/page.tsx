"use client";

import Link from "next/link";
import { ArrowRight, Gift, PartyPopper, CalendarDays, Briefcase, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

const giftingCategories = [
  {
    id: "birthday",
    title: "Birthday Hampers",
    icon: PartyPopper,
    description: "Celebrate their special day with a beautiful selection of chocolates, sweets, and premium treats.",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-500"
  },
  {
    id: "wedding",
    title: "Engagement & Wedding",
    icon: Gift,
    description: "Elegant hampers and gifts to celebrate love and new beginnings.",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-500"
  },
  {
    id: "festival",
    title: "Festival Gifting",
    icon: CalendarDays,
    description: "Special collections for Eid, Diwali, Christmas, and other celebrations.",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-500"
  },
  {
    id: "corporate",
    title: "Corporate Gifts",
    icon: Briefcase,
    description: "Premium curated boxes for clients, partners, and employees.",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-500"
  }
];

export default function GiftingPage() {
  const hamperProducts = products.filter(p => p.categorySlug === "gift-hampers");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="pt-28 pb-0 min-h-screen bg-ivory">
      
      {/* Gifting Hero */}
      <section className="bg-primary text-white py-20 lg:py-28 relative overflow-hidden rounded-b-[3rem]">
        <div className="absolute inset-0 bg-[url('/patterns/topography.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 max-w-[1280px] relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white font-bold text-sm tracking-wider uppercase mb-6 backdrop-blur-sm">
                ALFARZO Gifting
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                Gifts that <span className="text-gold">Speak Volumes</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed mb-10">
                From intimate birthdays to grand corporate events, our premium hampers are designed to leave a lasting impression.
              </p>
              <button 
                onClick={() => scrollToSection('categories')}
                className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-cream transition-colors"
              >
                <span>Explore Collections</span>
                <ChevronDown size={20} />
              </button>
            </div>
            
            <div className="flex-1 w-full max-w-lg mx-auto lg:mx-0">
              <div className="aspect-[4/3] bg-white/10 rounded-3xl backdrop-blur-md border border-white/20 p-4 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-primary-dark/50 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80"
                    alt="Premium Hamper Showcase"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="py-24 bg-cream scroll-mt-20">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4">Gifting Occasions</h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {giftingCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  onClick={() => scrollToSection('featured-hampers')}
                >
                  <div className={`w-14 h-14 rounded-2xl ${category.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={category.iconColor} size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-text-dark mb-3">{category.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-6">{category.description}</p>
                  <div className="flex items-center text-primary font-bold text-sm">
                    <span>View Options</span>
                    <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Hampers */}
      <section id="featured-hampers" className="py-24 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-dark mb-4">Pre-designed Hampers</h2>
              <p className="text-text-muted text-lg max-w-2xl">
                Ready-to-gift beautiful boxes featuring our most popular dates, chocolates, and nuts.
              </p>
            </div>
            <Link href="/categories/gift-hampers" className="hidden md:flex items-center space-x-2 text-primary font-bold hover:text-primary-dark transition-colors">
              <span>View All Hampers</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          {hamperProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hamperProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-cream rounded-3xl p-12 text-center border border-black/5">
              <Gift className="mx-auto text-primary/30 mb-4" size={48} />
              <h3 className="text-xl font-bold text-text-dark mb-2">Hampers Updating</h3>
              <p className="text-text-muted">We are currently curating new hampers. Check back soon!</p>
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/categories/gift-hampers" className="inline-flex items-center space-x-2 text-primary font-bold">
              <span>View All Hampers</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Gifting CTA */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="bg-primary-dark rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary via-primary-dark to-primary-dark opacity-90"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-8 backdrop-blur-md">
                <Gift size={40} className="text-gold" />
              </div>
              
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Create a Custom Hamper</h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 font-light leading-relaxed">
                Can't find exactly what you're looking for? Let us help you build the perfect custom gift box tailored to your preferences and budget.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mb-12">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                  <div className="text-gold font-bold mb-2">1. Choose Box</div>
                  <p className="text-sm text-white/70">Select your preferred premium packaging size and style.</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                  <div className="text-gold font-bold mb-2">2. Pick Items</div>
                  <p className="text-sm text-white/70">Fill it with your choice of dates, nuts, chocolates & snacks.</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                  <div className="text-gold font-bold mb-2">3. Personalize</div>
                  <p className="text-sm text-white/70">Add a custom message and beautiful ribbon wrapping.</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-white text-primary rounded-full font-bold shadow-lg hover:bg-cream transition-colors text-lg">
                  Start Customizing
                </Link>
                <a href="https://wa.me/919747371690" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-colors text-lg">
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
