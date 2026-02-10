// Trinity Landing Page
import { Header, Footer } from "@/components/layout";
import { AmbientBackground } from "@/components/ui";
import {
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  TestimonialsSection,
  FAQSection,
  CTASection
} from "@/components/landing";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background Effects */}
      <AmbientBackground />

      {/* Navigation */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow z-10 flex flex-col pt-20">
        {/* Hero: Main value proposition */}
        <HeroSection />

        {/* Features: The three pillars with images */}
        <FeaturesSection />

        {/* How It Works: 3-step process + dashboard preview */}
        <HowItWorksSection />

        {/* Social Proof: Stats + testimonials */}
        <TestimonialsSection />

        {/* FAQ: Common questions */}
        <FAQSection />

        {/* Final CTA: Convert visitors */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
