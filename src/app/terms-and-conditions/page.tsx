import { PageHeader } from "@/components/PageHeader";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions governing travel booking enquiries submitted through the ${businessConfig.name} website.`,
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms governing travel booking enquiries and website usage for ${businessConfig.name}.`}
        currentPage="Terms & Conditions"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Last updated: {businessConfig.legal.lastUpdated}
          </p>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              1. Enquiry-Based Website
            </h2>
            <p className="mt-2">
              This website functions as an enquiry portal for{" "}
              {businessConfig.name} (Udyam Registration:{" "}
              {businessConfig.udyamRegistrationNumber}). Submitting the quick
              booking form does not create an automatic or confirmed booking.
              Vehicle availability, quotations, and pickup schedules are
              confirmed directly by our team after reviewing your request.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              2. Accurate Journey Details
            </h2>
            <p className="mt-2">
              Travellers are responsible for providing accurate pickup/drop
              locations, journey dates, times, passenger counts, and vehicle
              preferences so appropriate options can be arranged.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              3. Quotations &amp; Confirmations
            </h2>
            <p className="mt-2">
              All trip quotations, waiting terms, toll/parking terms, and
              cancellation conditions are shared and agreed directly during
              confirmation with {businessConfig.name} (
              {businessConfig.contact.phone.display}).
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              4. Governing Jurisdiction
            </h2>
            <p className="mt-2">
              These terms are governed by the applicable laws of{" "}
              {businessConfig.legal.jurisdiction}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
