import { PageHeader } from "@/components/PageHeader";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { BusinessTrustSection } from "@/components/BusinessTrustSection";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { ContactSection } from "@/components/ContactSection";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description: `Learn about ${businessConfig.name}, a Bengaluru travel agency established in 2018 offering local rides, airport & railway transfers, Karnataka tours, South India holidays, and all-India group transportation.`,
  path: "/about/",
  keywords: [
    "R N Dream Travels Bengaluru",
    "Travels in Jigani",
    "Travels in Anekal",
    "South India tour transportation",
    "All India cab service from Bangalore",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={businessConfig.about.heading}
        description={`Established on ${businessConfig.establishedDate} in Jigani, Anekal Taluk, ${businessConfig.name} serves Bengaluru local travel, South India destinations, and all-India journeys.`}
        currentPage="About Us"
      />
      <AboutSection showLearnMore={false} />
      <BusinessTrustSection />
      <WhyChooseUsSection />
      <ServiceAreaSection />
      <ContactSection />
    </>
  );
}
