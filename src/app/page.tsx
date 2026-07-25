import { Hero } from "@/components/home/Hero";
import { FeaturedPackages } from "@/components/home/FeaturedPackages";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { CabPreview } from "@/components/home/CabPreview";
import { AIPlannerPreview } from "@/components/home/AIPlannerPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { FAQSection } from "@/components/home/FAQSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <PopularDestinations />
      <CabPreview />
      <AIPlannerPreview />
      <WhyChooseUs />
      <TestimonialsSection />
      <GalleryPreview />
      <FAQSection />
      <ContactSection />
    </>
  );
}
