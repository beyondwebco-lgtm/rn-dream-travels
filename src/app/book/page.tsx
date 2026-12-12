import { PageHeader } from "@/components/PageHeader";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Book Now",
  description: `Submit a vehicle booking enquiry to ${businessConfig.name} for Bengaluru local travel, airport transfers, railway transfers, or group transportation.`,
  path: "/book/",
});

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Booking Enquiry"
        title="Book Your Ride Enquiry"
        description={`Share your pickup, drop, date, trip type, and preferred vehicle from our 12 options to request availability from ${businessConfig.name}.`}
        currentPage="Book Now"
      />
      <div className="bg-[#F5F7FA] pt-16">
        <QuickBookingForm compactHeading />
      </div>
      <HowItWorksSection />
      <WhyChooseUsSection />
    </>
  );
}
