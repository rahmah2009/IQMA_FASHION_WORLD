import Hero from "@/components/storefront/Hero";
import FeaturedCollections from "@/components/storefront/FeaturedCollection";
import AboutSection from "@/components/storefront/AboutSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <AboutSection />
    </>
  );
}