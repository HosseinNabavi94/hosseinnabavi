import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductSection } from "@/components/product-section"
import { ScienceSection } from "@/components/science-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { MissionSection } from "@/components/mission-section"
import { Footer } from "@/components/footer"

// JSON-LD structured data for Persian SEO (Organization)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "بیومتیک",
  alternateName: "Biometic",
  url: "https://biometic.ir",
  description:
    "ارائه‌دهنده سامانه‌های هوشمند احراز هویت بیومتریک شامل تشخیص چهره، اثر انگشت و کنترل تردد برای سازمان‌های ایرانی.",
  areaServed: "IR",
  knowsLanguage: "fa-IR",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "info@biometic.ir",
    areaServed: "IR",
    availableLanguage: ["Persian"],
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <HeroSection />
      <ProductSection />
      <ScienceSection />
      <TestimonialsSection />
      <MissionSection />
      <Footer />
    </main>
  )
}
