import {
  HeroSection,
  FeaturesSection,
  TemplatesSection,
  HowItWorksSection,
  PricingSection,
  BlogSection,
  FAQSection,
  CTASection,
} from "@/components/sections";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <TemplatesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
