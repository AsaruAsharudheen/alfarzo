import { categories } from "@/data/categories";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CategoriesIndexPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-cream">
      <div className="container mx-auto px-4 md:px-8 max-w-[1280px]">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-gold mb-3">
            Curated Varieties
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-4 tracking-tight">
            Explore Our Categories
          </h1>
          <p className="text-base md:text-lg text-text-muted">
            Browse our premium selection by category to find exactly what you&apos;re looking for.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-black/[0.06] shadow-[0_6px_24px_rgba(43,34,32,0.04)] hover:shadow-[0_18px_40px_rgba(151,55,56,0.10)] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="p-3 pb-0">
                <div className="aspect-[4/3] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FAF5EE] to-[#EFE5D8]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className={`${
                      category.imageFit === "contain"
                        ? "object-contain p-5 mix-blend-multiply"
                        : "object-cover"
                    } transition-transform duration-500 group-hover:scale-105`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="p-5 pt-4 flex flex-col flex-1">
                <h2 className="font-bold text-lg text-text-dark mb-1.5 group-hover:text-primary transition-colors">
                  {category.name}
                </h2>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4 line-clamp-2">
                  {category.description}
                </p>
                <div className="mt-auto pt-3 border-t border-black/5 flex items-center justify-between text-primary font-bold text-xs sm:text-sm">
                  <span>View Products</span>
                  <ArrowRight
                    size={15}
                    className="transform group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
