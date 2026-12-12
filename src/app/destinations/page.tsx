import { PageHeader } from "@/components/PageHeader";
import { DestinationsSection } from "@/components/DestinationsSection";
import { OutstationSection } from "@/components/OutstationSection";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Popular Tourist Destinations from Bengaluru",
  description: `Discover Mysore, Coorg, Ooty, Kerala, Kodaikanal, Karnataka tours, and All India travel services from Bengaluru with ${businessConfig.name}.`,
  path: "/destinations/",
  keywords: [
    "Bangalore to Mysore cab service",
    "Bangalore to Coorg cab service",
    "Bangalore to Ooty taxi service",
    "Bangalore to Kerala travel service",
    "Bangalore to Kodaikanal cab service",
    "Karnataka tour transportation",
    "South India tour transportation",
  ],
});

export default function DestinationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Destinations"
        title="Discover Incredible Destinations"
        description="From royal heritage cities to misty mountains and peaceful backwaters, explore your favourite destinations with R N Dream Travels."
        currentPage="Destinations"
      />
      <DestinationsSection />
      <OutstationSection />
      <div className="bg-[#F5F7FA] pt-16">
        <QuickBookingForm
          compactHeading
          defaultDestination="Mysore"
          defaultTripType="Multi-Day Tour"
        />
      </div>
    </>
  );
}
