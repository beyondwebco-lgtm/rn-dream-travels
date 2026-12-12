import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description: `Contact ${businessConfig.name} at No. 47, Muthurayaswamy Doddi, Jigani, Anekal Taluk, Bengaluru – 560105 or call ${businessConfig.contact.phone.display} for vehicle enquiries.`,
  path: "/contact/",
  keywords: [
    "R N Dream Travels contact",
    "Travels in Jigani",
    "Cab services in Jigani",
    "Travels in Anekal",
  ],
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title={`Reach ${businessConfig.name}`}
        description={`Visit or call our Bengaluru office at ${businessConfig.contact.address.fullText} for vehicle availability and quotes.`}
        currentPage="Contact Us"
      />
      <ContactSection />
      <ServiceAreaSection />
      <div className="bg-[#F5F7FA] pt-16">
        <QuickBookingForm compactHeading />
      </div>
    </>
  );
}
