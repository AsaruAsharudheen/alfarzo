"use client";

import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] aspect-square rounded-full border border-white/40"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] aspect-square rounded-full border border-white/30"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="w-16 h-1 bg-gold mx-auto mb-8 rounded-full"></div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Looking for the Perfect Gift?
          </h2>
          
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            From everyday treats to beautiful celebration hampers, discover something special at ALFARZO.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/products" 
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary rounded-full font-bold shadow-lg hover:bg-cream transition-colors flex items-center justify-center space-x-2 group"
            >
              <span>Explore Products</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a 
              href="https://wa.me/919747371690" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
