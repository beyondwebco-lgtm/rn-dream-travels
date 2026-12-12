import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  HelpCircle,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DestinationVehicleRecommendations } from "@/components/DestinationVehicleRecommendations";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import { destinationCategories } from "@/data/destinations";
import { createPageMetadata, getServiceJsonLd } from "@/lib/seo";
import { getVerificationStatus } from "@/lib/verification";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

const allIndiaData = destinationCategories.find((d) => d.slug === "all-india")!;

export const metadata = createPageMetadata({
  title: allIndiaData.seoTitle,
  description: allIndiaData.seoDescription,
  path: "/services/all-india-travel/",
  keywords: allIndiaData.keywords,
});

export default function AllIndiaTravelPage() {
  const status = getVerificationStatus();
  const whatsappUrl = status.hasWhatsapp
    ? buildDirectWhatsAppUrl(
        `Hello ${businessConfig.name}, I would like to enquire about All India travel services.`
      )
    : null;

  const schema = getServiceJsonLd({
    name: "All India Travel & Interstate Passenger Transportation",
    description: allIndiaData.seoDescription,
    urlPath: "/services/all-india-travel/",
    areaServed: "India",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        eyebrow="Nationwide Transportation"
        title="All India Travel Services from Bengaluru"
        description={allIndiaData.shortDescription}
        currentPage="All India Travel"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#081426] shadow-xl">
              <img
                src={allIndiaData.heroImage.src}
                alt={allIndiaData.heroImage.alt}
                width={1200}
                height={675}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Interstate &amp; Long-Distance Enquiries</span>
            </div>

            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Customized Long-Distance Travel Across India
            </h2>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600">
              {allIndiaData.overviewParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {allIndiaData.attractions.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F5F7FA] px-4 py-3 text-sm font-medium text-[#081426]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#quick-booking"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                <span>Enquire for All India Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`tel:${businessConfig.contact.phone.e164}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#081426] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Call {businessConfig.contact.phone.display}</span>
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <DestinationVehicleRecommendations
        destinationName="All India Travel"
        bookingValue="All India Travel"
      />

      <div className="bg-[#F5F7FA] pt-14">
        <QuickBookingForm
          compactHeading
          defaultDestination="All India Travel"
          defaultTripType="Customized Trip"
          sectionTitle="Customized All India Travel Enquiry"
        />
      </div>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              All India Travel Questions
            </h2>
          </div>

          <div className="mt-8 space-y-4">
            {allIndiaData.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6"
              >
                <h3 className="flex items-start gap-2.5 font-heading text-base font-bold text-[#081426]">
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
