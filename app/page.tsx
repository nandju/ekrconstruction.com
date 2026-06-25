import { Header } from "@/components/header"
import { HeroSection } from "@/components/sections/hero"
import { ServicesSection } from "@/components/sections/philosophy"
import { AboutSection } from "@/components/sections/vision"
import { PortfolioSection } from "@/components/sections/dishes"
import { WhyChooseSection } from "@/components/sections/experience"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { QuoteBanner } from "@/components/sections/quote-banner"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <QuoteBanner />
      <ContactSection />
      <Footer />
    </main>
  )
}
