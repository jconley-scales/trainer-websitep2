import { AboutSection } from "@/components/marketing/AboutSection";
import { ContactSection } from "@/components/marketing/ContactSection";
import { Hero } from "@/components/marketing/Hero";
import { HighlightsBar } from "@/components/marketing/HighlightsBar";
import { ServicesSection } from "@/components/marketing/ServicesSection";
import { StepsSection } from "@/components/marketing/StepsSection";
import { TestimonialsSection } from "@/components/marketing/TestimonialsSection";

/**
 * Home: a landing page. The promise and the ways to start, quick facts, how
 * getting started works, the kinds of training, the trainer, two clients'
 * words, then a closing call to action. Sections link on to /about,
 * /pricing, /testimonials, /contact and /book.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <HighlightsBar />
      <StepsSection tone="alt" />
      <ServicesSection />
      <AboutSection variant="preview" tone="alt" />
      <TestimonialsSection variant="preview" />
      <ContactSection variant="preview" tone="alt" />
    </>
  );
}
