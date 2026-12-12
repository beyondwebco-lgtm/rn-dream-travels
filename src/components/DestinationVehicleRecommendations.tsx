"use client";

import { ArrowRight, Phone, Users } from "lucide-react";
import { businessConfig } from "@/data/business";
import {
  VEHICLE_RECOMMENDATION_GROUPS,
  type DestinationBookingOption,
} from "@/data/destinations";
import { fleetVehicles, type FleetVehicle } from "@/data/fleet";

interface DestinationVehicleRecommendationsProps {
  destinationName: string;
  bookingValue: DestinationBookingOption;
}

export function DestinationVehicleRecommendations({
  destinationName,
  bookingValue,
}: DestinationVehicleRecommendationsProps) {
  const vehicleById = new Map<string, FleetVehicle>(
    fleetVehicles.map((v) => [v.id, v])
  );

  const handleSelect = (vehicle: FleetVehicle) => {
    const vehicleLabel = `${vehicle.name} (${vehicle.seatingCapacity})`;
    window.dispatchEvent(
      new CustomEvent("rn-select-booking", {
        detail: {
          vehicleLabel,
          destination: bookingValue,
          tripType:
            bookingValue === "All India Travel"
              ? "Customized Trip"
              : "Multi-Day Tour",
        },
      })
    );
    document
      .getElementById("quick-booking")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="recommended-vehicles-heading"
      className="bg-[#F5F7FA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            Fleet Recommendations
          </p>
          <h2
            id="recommended-vehicles-heading"
            className="mt-2 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl"
          >
            Recommended Vehicles for {destinationName}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Select any vehicle option below to automatically populate your{" "}
            {destinationName} trip enquiry form.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {VEHICLE_RECOMMENDATION_GROUPS.map((group) => {
            const vehicles = group.vehicleIds
              .map((id) => vehicleById.get(id))
              .filter((v): v is FleetVehicle => Boolean(v));

            return (
              <div key={group.id}>
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-heading text-xl font-bold text-[#081426]">
                    {group.title}
                  </h3>
                  <p className="text-xs text-slate-600">{group.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {vehicles.map((vehicle) => (
                    <article
                      key={vehicle.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-[#D4AF37]/60 hover:shadow-lg"
                    >
                      <div className="relative aspect-[16/10] bg-[#F5F7FA] p-4">
                        <span className="absolute left-3 top-3 rounded-full bg-[#081426] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                          {vehicle.category}
                        </span>
                        <span className="absolute right-3 top-3 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600">
                          {vehicle.isActualCompanyPhoto
                            ? "Fleet Photo"
                            : "Representative Model"}
                        </span>
                        <img
                          src={vehicle.imageSrc}
                          alt={vehicle.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-heading text-lg font-bold text-[#081426]">
                              {vehicle.name}
                            </h4>
                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F7FA] px-2.5 py-1 text-xs font-bold text-[#081426]">
                              <Users
                                className="h-3.5 w-3.5 text-[#2563EB]"
                                aria-hidden="true"
                              />
                              {vehicle.seatingCapacity}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-slate-600">
                            {vehicle.shortDescription}
                          </p>
                        </div>

                        <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                          <button
                            type="button"
                            onClick={() => handleSelect(vehicle)}
                            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                          >
                            <span>Select Vehicle</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                          <a
                            href={`tel:${businessConfig.contact.phone.e164}`}
                            aria-label={`Call about ${vehicle.name}`}
                            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#081426] transition hover:border-[#2563EB]"
                          >
                            <Phone
                              className="h-3.5 w-3.5 text-[#2563EB]"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
