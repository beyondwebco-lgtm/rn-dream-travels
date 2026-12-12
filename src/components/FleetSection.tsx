"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Eye, Phone, Users, X } from "lucide-react";
import { businessConfig } from "@/data/business";
import {
  FLEET_CATEGORIES,
  getVerifiedFleet,
  type FleetCategory,
  type FleetVehicle,
} from "@/data/fleet";

interface FleetSectionProps {
  vehicles?: FleetVehicle[];
}

export function FleetSection({ vehicles }: FleetSectionProps) {
  const pathname = usePathname();
  const router = useRouter();

  const verifiedVehicles = useMemo(
    () => vehicles ?? getVerifiedFleet(),
    [vehicles]
  );

  const [selectedCategory, setSelectedCategory] = useState<
    "All Vehicles" | FleetCategory
  >("All Vehicles");
  const [detailVehicle, setDetailVehicle] = useState<FleetVehicle | null>(null);

  useEffect(() => {
    if (!detailVehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailVehicle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailVehicle]);

  if (verifiedVehicles.length === 0) return null;

  const filteredVehicles =
    selectedCategory === "All Vehicles"
      ? verifiedVehicles
      : verifiedVehicles.filter((v) => v.category === selectedCategory);

  const handleEnquire = (vehicle: FleetVehicle) => {
    const label = `${vehicle.name} (${vehicle.seatingCapacity})`;
    setDetailVehicle(null);

    if (pathname === "/" && document.getElementById("quick-booking")) {
      window.dispatchEvent(
        new CustomEvent("rn-select-booking", {
          detail: { vehicleLabel: label },
        })
      );
      document
        .getElementById("quick-booking")
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    router.push(`/book/?vehicle=${encodeURIComponent(label)}#quick-booking`);
  };

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Complete Fleet Showcase
            </p>
            <h2
              id="fleet-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              12 Vehicles for Every Journey Size
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Choose from Sedans, SUVs, Tempo Travellers, SML Ultra Luxury Mini
              Buses, and 40/50-Seater passenger buses for local or outstation
              trips.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter fleet by vehicle category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("All Vehicles")}
              aria-pressed={selectedCategory === "All Vehicles"}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === "All Vehicles"
                  ? "bg-[#081426] text-white shadow-sm"
                  : "border border-slate-200 bg-[#F5F7FA] text-slate-700 hover:border-[#2563EB]"
              }`}
            >
              All Vehicles
            </button>
            {FLEET_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "bg-[#081426] text-white shadow-sm"
                    : "border border-slate-200 bg-[#F5F7FA] text-slate-700 hover:border-[#2563EB]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle, idx) => (
            <motion.article
              key={vehicle.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.38,
                delay: Math.min(idx * 0.04, 0.2),
                ease: "easeOut",
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#081426]/10"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FA] p-4">
                <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-[#081426] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {vehicle.category}
                </span>
                <span className="absolute right-3.5 top-3.5 z-10 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                  {vehicle.isActualCompanyPhoto
                    ? "Fleet Photo"
                    : "Representative Model"}
                </span>

                <img
                  src={vehicle.imageSrc}
                  alt={vehicle.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-xl font-bold text-[#081426]">
                      {vehicle.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#F5F7FA] px-2.5 py-1 text-xs font-bold text-[#081426]">
                      <Users
                        className="h-3.5 w-3.5 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{vehicle.seatingCapacity}</span>
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {vehicle.shortDescription}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDetailVehicle(vehicle)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F5F7FA] px-3 py-2 text-xs font-semibold text-[#081426] transition hover:border-[#081426]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    <a
                      href={`tel:${businessConfig.contact.phone.e164}`}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <Phone
                        className="h-3.5 w-3.5 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>Call Now</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleEnquire(vehicle)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {detailVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicle-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081426]/85 p-4 backdrop-blur-sm"
            onClick={() => setDetailVehicle(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setDetailVehicle(null)}
                aria-label="Close vehicle details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#081426]/80 text-white transition hover:bg-[#081426]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="aspect-[16/10] w-full bg-[#F5F7FA] p-6">
                <img
                  src={detailVehicle.imageSrc}
                  alt={detailVehicle.imageAlt}
                  className="h-full w-full object-contain object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#081426] px-3 py-1 text-xs font-semibold text-[#D4AF37]">
                    {detailVehicle.category}
                  </span>
                  <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-semibold text-[#081426]">
                    Seating: {detailVehicle.seatingCapacity}
                  </span>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-600">
                    {detailVehicle.isActualCompanyPhoto
                      ? "Actual Fleet Photograph"
                      : "Representative Vehicle Image"}
                  </span>
                </div>

                <h3
                  id="vehicle-modal-title"
                  className="mt-4 font-heading text-2xl font-extrabold text-[#081426]"
                >
                  {detailVehicle.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {detailVehicle.shortDescription}
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  Contact {businessConfig.name} to confirm vehicle availability
                  and quotation for your local or outstation journey.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleEnquire(detailVehicle)}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={`tel:${businessConfig.contact.phone.e164}`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB]"
                  >
                    <Phone
                      className="h-4 w-4 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>Call {businessConfig.contact.phone.display}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
