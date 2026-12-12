import { PageHeader } from "@/components/PageHeader";
import { ServicesSection } from "@/components/ServicesSection";
import { OutstationSection } from "@/components/OutstationSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Services",
  description: `Explore Bengaluru Local Travel, Airport & Railway Transfers, Outstation Cab Services, Family Vacations, Group Tours, Karnataka Tours, South India Tours, and All India Travel Services with ${businessConfig.name}.`,
  path: "/services/",
  keywords: [
    "Bangalore local cab services",
    "Bengaluru airport pickup and drop",
    "Railway station pickup and drop Bangalore",
    "Bangalore outstation cab service",
    "Karnataka tour transportation",
    "South India tour transportation",
    "All India cab service from Bangalore",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Travel Services"
        title="Bengaluru, Outstation & All-India Travel Services"
        description={`From local Bengaluru rides and airport transfers to South India holidays and nationwide group tours with ${businessConfig.name}.`}
        currentPage="Services"
      />
      <ServicesSection />
      <OutstationSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
    </>
  );
}
