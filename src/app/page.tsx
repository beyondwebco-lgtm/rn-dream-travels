import { HeroSection } from "@/components/HeroSection";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { AboutSection } from "@/components/AboutSection";
import { FounderProfile } from "@/components/FounderProfile";
import { ServicesSection } from "@/components/ServicesSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { OutstationSection } from "@/components/OutstationSection";
import { FleetSection } from "@/components/FleetSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { BusinessTrustSection } from "@/components/BusinessTrustSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { GallerySection } from "@/components/GallerySection";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { ContactSection } from "@/components/ContactSection";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: `${businessConfig.name} | Local, Outstation & All-India Travel from Bengaluru`,
  description:
    "R N Dream Travels — Bengaluru travel agency established in 2018 offering local travel, Kempegowda Airport & railway transfers, outstation cabs to Mysore, Coorg, Ooty, Kerala, Kodaikanal, Karnataka tours, and all-India transportation.",
  path: "/",
  keywords: [
    "Travels in Bengaluru",
    "Bangalore outstation cab service",
    "Bangalore to Mysore cab service",
    "Bangalore to Coorg cab service",
    "Bangalore to Ooty taxi service",
    "Bangalore to Kerala travel service",
    "Karnataka tour transportation",
    "South India tour transportation",
    "All India cab service from Bangalore",
    "Tempo Traveller rental for outstation trips",
    "Luxury bus rental for group tours",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBookingForm />
      <AboutSection />
      <FounderProfile />
      <ServicesSection />
      <DestinationsSection />
      <OutstationSection />
      <FleetSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <BusinessTrustSection />
      <ReviewsSection />
      <GallerySection />
      <ServiceAreaSection />
      <ContactSection />
    </>
  );
}
