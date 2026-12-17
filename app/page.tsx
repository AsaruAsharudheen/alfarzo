import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import KunafaFeature from "@/components/KunafaFeature";
import GiftingSection from "@/components/GiftingSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import GalleryPreview from "@/components/GalleryPreview";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategorySection />
      <FeaturedProducts />
      <KunafaFeature />
      <GiftingSection />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <CTASection />
    </>
  );
}
