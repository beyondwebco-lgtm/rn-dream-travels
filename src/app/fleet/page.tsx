import { PageHeader } from "@/components/PageHeader";
import { FleetSection } from "@/components/FleetSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { BusinessTrustSection } from "@/components/BusinessTrustSection";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Fleet",
  description: `Browse 12 vehicle options from ${businessConfig.name} in Bengaluru: Swift Dzire, Toyota Etios, Maruti Suzuki Ertiga, Toyota Innova, Toyota Innova Crysta (6+1 & 7+1), Tempo Traveller (12+1 & 16+1), SML Ultra Luxury Bus (21+1 & 27+1), and 40/50-seater buses.`,
  path: "/fleet/",
  keywords: [
    "Innova rental Bangalore",
    "Innova Crysta rental Bangalore",
    "Tempo Traveller rental Bangalore",
    "12 seater Tempo Traveller Bangalore",
    "16 seater Tempo Traveller Bangalore",
    "Luxury bus rental Bangalore",
    "40 seater bus rental Bangalore",
    "50 seater bus rental Bangalore",
  ],
});

export default function FleetPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Fleet"
        title="12 Passenger Vehicles Across 5 Categories"
        description={`Choose from sedans, SUVs, Tempo Travellers, SML luxury mini buses, and 40/50-seater buses operated by ${businessConfig.name}.`}
        currentPage="Our Fleet"
      />
      <FleetSection />
      <HowItWorksSection />
      <BusinessTrustSection />
    </>
  );
}
