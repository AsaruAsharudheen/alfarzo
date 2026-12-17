import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin, Phone } from "lucide-react";

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-text-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8 max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-transparent.png"
                alt="ALFARZO Dates & Nuts"
                width={195}
                height={268}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-cream/70">
              Premium dates, dry fruits, chocolates, and beautifully curated gift hampers for every occasion.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <FacebookIcon />
              </a>
              <a href="https://wa.me/919747371690" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-cream">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Products", "Categories", "Gifting", "Gallery", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="text-cream/70 hover:text-gold transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-cream">Categories</h4>
            <ul className="space-y-3">
              {["Dates", "Dry Fruits", "Chocolates", "Kunafa Chocolates", "Snacks", "Ice Creams", "Gift Hampers"].map((item) => (
                <li key={item}>
                  <Link href={`/categories/${item.toLowerCase().replace(/ /g, "-")}`} className="text-cream/70 hover:text-gold transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-cream">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-gold shrink-0 mt-0.5" size={20} />
                <span className="text-cream/70 text-sm leading-relaxed">
                  ALFARZO DATES & NUTS<br />
                  Manjakkal, Cherpulassery<br />
                  Kerala
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-gold shrink-0" size={20} />
                <a href="tel:+919747371690" className="text-cream/70 hover:text-gold transition-colors text-sm">
                  +91 97473 71690
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-cream/50">
            © 2026 ALFARZO DATES & NUTS. All rights reserved.
          </p>
          <div className="text-sm text-cream/50 flex space-x-4">
            <Link href="/privacy" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cream transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
