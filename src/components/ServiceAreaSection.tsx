import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { businessConfig } from "@/data/business";

export function ServiceAreaSection() {
  const confirmedNearby = businessConfig.serviceAreas.nearbyLocationsToConfirm.filter(
    (loc) => loc.confirmed
  );

  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="bg-[#F5F7FA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Bengaluru Service Coverage
            </p>
            <h2
              id="service-areas-heading"
              className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-[#081426] sm:text-3xl"
            >
              Based in {businessConfig.serviceAreas.primaryLocation}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Operating from Jigani, Anekal Taluk in Bengaluru,{" "}
              {businessConfig.name} arranges local travel, airport transfers to
              and from Kempegowda International Airport, railway station
              transfers, and group coach transportation across Bengaluru,
              Karnataka.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {businessConfig.serviceAreas.confirmedAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F5F7FA] px-4 py-2 text-xs font-semibold text-[#081426]"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </span>
              ))}

              {confirmedNearby.map((loc) => (
                <span
                  key={loc.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F5F7FA] px-4 py-2 text-xs font-semibold text-[#081426]"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{loc.name}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-[#081426] p-6 text-white lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Route Availability
            </p>
            <h3 className="font-heading text-xl font-bold">
              Check Pickup Coverage for Your Area
            </h3>
            <p className="text-xs leading-relaxed text-slate-300">
              Need pickup from another Bengaluru neighbourhood or highway route?
              Enter your exact pickup location in our enquiry form or call our
              desk directly.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link
                href="/book/#quick-booking"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                <span>Check Availability</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/airport-transfers/"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#D4AF37]"
              >
                <span>Airport Transfers</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
