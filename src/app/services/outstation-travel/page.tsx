import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, Route } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DestinationsSection } from "@/components/DestinationsSection";
import { DestinationVehicleRecommendations } from "@/components/DestinationVehicleRecommendations";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import { createPageMetadata, getServiceJsonLd } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Outstation Travel & Cab Services from Bangalore",
  description:
    "Book Bangalore outstation cab services, one-way drops, round-trip getaways, and multi-day Tempo Traveller or luxury bus tours with R N Dream Travels.",
  path: "/services/outstation-travel/",
  keywords: [
    "Bangalore outstation cab service",
    "Tempo Traveller rental for outstation trips",
    "Family trip vehicle rental Bangalore",
    "Karnataka tour transportation",
  ],
});

export default function OutstationTravelPage() {
  const schema = getServiceJsonLd({
    name: "Outstation Cab & Group Travel Services from Bengaluru",
    description: businessConfig.outstation.description,
    urlPath: "/services/outstation-travel/",
    areaServed: "Karnataka, South India & All India",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        eyebrow="Outstation Travel Services"
        title={businessConfig.outstation.heading}
        description={businessConfig.outstation.description}
        currentPage="Outstation Travel"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#081426] shadow-xl">
              <img
                src="/images/hero-bengaluru-suv.webp"
                alt="Toyota Innova Crysta cruising on a highway for outstation cab trips"
                width={1200}
                height={675}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
              <Route className="h-4 w-4" aria-hidden="true" />
              <span>One-Way, Round-Trip &amp; Multi-Day Enquiries</span>
            </div>

            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Flexible Outstation Vehicles from Bengaluru
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              From short weekend drives to Mysore and Coorg to multi-day South
              India hill tours and group pilgrimages, choose from 11 passenger
              vehicles tailored to your family or group size.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {businessConfig.outstation.highlights.map((item) => (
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
                <span>Book Outstation Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`tel:${businessConfig.contact.phone.e164}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#081426] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Call {businessConfig.contact.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <DestinationsSection />
      <DestinationVehicleRecommendations
        destinationName="Outstation Trips"
        bookingValue="Karnataka Tour"
      />

      <div className="bg-[#F5F7FA] pt-14">
        <QuickBookingForm
          compactHeading
          defaultDestination="Mysore"
          defaultTripType="Round Trip"
          sectionTitle="Outstation Trip Availability Enquiry"
        />
      </div>
    </>
  );
}
