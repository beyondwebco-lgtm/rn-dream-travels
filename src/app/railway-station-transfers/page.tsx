import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, Train, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import { fleetVehicles } from "@/data/fleet";
import { railwayStationsToConfirm } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Railway Station Pickup & Drop in Bengaluru",
  description:
    "Convenient railway station pickup and drop enquiries in Bengaluru for individuals, families, and groups with sedans, SUVs, and Tempo Travellers from R N Dream Travels.",
  path: "/railway-station-transfers/",
  keywords: [
    "Railway station pickup and drop Bangalore",
    "Bengaluru railway station cab service",
    "Family railway pickup Bengaluru",
    "Group railway transfer Bangalore",
  ],
});

export default function RailwayTransfersPage() {
  const confirmedStations = railwayStationsToConfirm.filter((s) => s.confirmed);
  const suggestedVehicles = fleetVehicles.slice(0, 7);

  return (
    <>
      <PageHeader
        eyebrow="Bengaluru Rail Transfers"
        title="Convenient Railway Station Pickup & Drop in Bengaluru"
        description={`Dependable railway station pickup and drop arrangements for individuals, families, and group travellers across Bengaluru with ${businessConfig.name}.`}
        currentPage="Railway Station Transfers"
      />

      {/* Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#081426] shadow-xl">
              <img
                src="/images/services/railway-bengaluru.webp"
                alt="Clean Bengaluru railway station terminal pickup bay in morning light"
                width={1200}
                height={675}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
              <Train className="h-4 w-4" aria-hidden="true" />
              <span>Railway Station Pickup &amp; Drop</span>
            </div>

            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Comfortable Transfers for Families &amp; Group Arrivals
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Coordinate your Bengaluru railway station arrival or departure
              without juggling multiple cabs. Share your train timing, station
              name, and passenger count to receive vehicle availability directly
              from our team.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Railway Station Pickup & Railway Station Drop enquiry options",
                "4+1 Sedans for solo travellers and couples",
                "6+1 & 7+1 Toyota Innova / Crysta SUVs for families",
                "12+1 & 16+1 Tempo Travellers and buses for large passenger groups",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {confirmedStations.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {confirmedStations.map((station) => (
                  <span
                    key={station.name}
                    className="rounded-full border border-slate-200 bg-[#F5F7FA] px-3 py-1 text-xs font-semibold text-[#081426]"
                  >
                    {station.name}
                  </span>
                ))}
              </div>
            )}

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
                <span>Enquire for Railway Transfer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Selection */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Vehicles for Railway Station Transfers
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select a vehicle below to prefill your railway transfer enquiry.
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
                  href={`/railway-station-transfers/?vehicle=${encodeURIComponent(
                    `${v.name} (${v.seatingCapacity})`
                  )}&tripType=${encodeURIComponent(
                    "Railway Station Pickup"
                  )}#quick-booking`}
                  className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#081426] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  <span>Select Vehicle</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F5F7FA] pt-10">
        <QuickBookingForm
          compactHeading
          defaultTripType="Railway Station Pickup"
          sectionTitle="Railway Station Pickup / Drop Enquiry"
        />
      </div>
    </>
  );
}
