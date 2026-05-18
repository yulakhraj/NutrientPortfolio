import { Hero } from "@/components/home/hero";
import { AboutSnapshot } from "@/components/home/about-snapshot";
import { TrustStats } from "@/components/home/trust-stats";
import { ServicesPreview } from "@/components/home/services-preview";
import { Transformations } from "@/components/home/transformations";
import { FeaturedProducts } from "@/components/home/featured-products";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { FAQ } from "@/components/home/faq";
import { BlogPreview } from "@/components/home/blog-preview";
import { NewsletterCTA } from "@/components/home/newsletter-cta";
import { HealthClubPreview } from "@/components/home/health-club-preview";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <AboutSnapshot />
      <TrustStats />
      <ServicesPreview />
      <HealthClubPreview />
      <Transformations />
      <FeaturedProducts />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <BlogPreview />
      <NewsletterCTA />
    </div>
  );
}
