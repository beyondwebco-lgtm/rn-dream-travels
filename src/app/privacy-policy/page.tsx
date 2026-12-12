import { PageHeader } from "@/components/PageHeader";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy explaining how ${businessConfig.name} handles booking enquiry details shared through this website.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${businessConfig.name} respects and handles the travel enquiry details you choose to share.`}
        currentPage="Privacy Policy"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Last updated: {businessConfig.legal.lastUpdated}
          </p>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              1. Information You Provide
            </h2>
            <p className="mt-2">
              This static website does not maintain user accounts or a
              server-side database. When you fill out the booking enquiry form
              (such as your name, mobile number, pickup and drop locations,
              journey date, time, passenger count, and additional notes), the
              details are formatted in your browser solely so you can share them
              with {businessConfig.name} via WhatsApp, phone, or copy them for
              your enquiry.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              2. How Enquiry Information Is Used
            </h2>
            <p className="mt-2">
              Information you share with {businessConfig.name} (
              {businessConfig.contact.address.fullText}) is used strictly to
              check vehicle availability, prepare quotations, and coordinate
              requested passenger transportation in Bengaluru and surrounding
              routes.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              3. Third-Party Links
            </h2>
            <p className="mt-2">
              When you open Google Maps directions or verified WhatsApp links,
              interactions with those third-party platforms are governed by
              their respective privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#081426]">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              For questions about your enquiry details, call{" "}
              {businessConfig.name} at{" "}
              <a
                href={`tel:${businessConfig.contact.phone.e164}`}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                {businessConfig.contact.phone.display}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
