import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, Plane, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import { fleetVehicles } from "@/data/fleet";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Airport Pickup & Drop Services in Bengaluru",
  description:
    "Reliable Kempegowda International Airport (BLR) pickup and drop enquiries in Bengaluru with sedans, SUVs, Tempo Travellers, and luxury buses from R N Dream Travels.",
  path: "/airport-transfers/",
  keywords: [
    "Bengaluru airport pickup and drop",
    "Bangalore airport taxi service",
    "Kempegowda International Airport transfers",
    "Airport cab Jigani Bangalore",
  ],
});

export default function AirportTransfersPage() {
  const suggestedVehicles = fleetVehicles.slice(0, 7);

  return (
    <>
      <PageHeader
        eyebrow="Kempegowda International Airport (BLR)"
        title="Reliable Airport Pickup & Drop Services in Bengaluru"
        description={`Comfortable individual, family, and group transportation to and from Kempegowda International Airport with ${businessConfig.name}.`}
        currentPage="Airport Transfers"
      />

      {/* Airport Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#081426] shadow-xl">
              <img
                src="/images/services/airport-kia.webp"
                alt="Kempegowda International Airport Bengaluru terminal transfer pickup road at dusk"
                width={1200}
                height={675}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
              <Plane className="h-4 w-4" aria-hidden="true" />
              <span>Airport Pickup &amp; Airport Drop Enquiries</span>
            </div>

            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Smooth Transfers for Solo Flyers, Families &amp; Groups
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Whether you are departing from Bengaluru or arriving at
              Kempegowda International Airport, choose a vehicle suited to your
              group size—from 4+1 sedans and 6+1 / 7+1 SUVs to 12+1 / 16+1 Tempo
              Travellers and large group coaches.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Dedicated Airport Pickup and Airport Drop enquiry options",
                "Sedans (Swift Dzire, Toyota Etios) for individual and small-family airport travel",
                "SUVs (Toyota Innova, Toyota Innova Crysta) for extra family comfort",
                "Tempo Travellers & luxury buses for group airport arrivals and departures",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${businessConfig.contact.phone.e164}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#081426] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Call {businessConfig.contact.phone.display}</span>
              </a>
              <Link
                href="#quick-booking"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                <span>Enquire for Airport Transfer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Airport Booking Process + Vehicle Selection */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Recommended Airport Vehicle Options
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select your preferred seating capacity below, then submit your
              flight pickup or drop schedule in the enquiry form.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {suggestedVehicles.map((v) => (
              <div
                key={v.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F5F7FA] p-2">
                    <img
                      src={v.imageSrc}
                      alt={v.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-[#081426]">
                      {v.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F5F7FA] px-2 py-0.5 text-xs font-semibold text-[#081426]">
                      <Users className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                      {v.seatingCapacity}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    {v.shortDescription}
                  </p>
                </div>

                <Link
                  href={`/airport-transfers/?vehicle=${encodeURIComponent(
                    `${v.name} (${v.seatingCapacity})`
                  )}&tripType=${encodeURIComponent(
                    "Airport Pickup"
                  )}#quick-booking`}
                  className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#081426] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  <span>Select for Airport</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Airport Enquiry Form */}
      <div className="bg-[#F5F7FA] pt-10">
        <QuickBookingForm
          compactHeading
          defaultTripType="Airport Pickup"
          sectionTitle="Kempegowda Airport Pickup / Drop Enquiry"
        />
      </div>
    </>
  );
}
