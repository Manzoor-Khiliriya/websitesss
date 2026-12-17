
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import BusinessSection from "@/components/home/BusinessSection";
import NewsSection from "@/components/home/NewsSection";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <BusinessSection />
      <NewsSection />
      <ContactCTA />
    </>
  );
}
