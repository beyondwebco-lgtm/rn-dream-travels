"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import {
  destinationCategories,
  type DestinationItem,
} from "@/data/destinations";

interface DestinationsSectionProps {
  items?: DestinationItem[];
}

export function DestinationsSection({ items }: DestinationsSectionProps) {
  const pathname = usePathname();
  const router = useRouter();
  const list = items ?? destinationCategories;

  const handleBookTrip = (dest: DestinationItem) => {
    const tripType =
      dest.bookingValue === "All India Travel"
        ? "Customized Trip"
        : "Multi-Day Tour";

    if (pathname === "/" && document.getElementById("quick-booking")) {
      window.dispatchEvent(
        new CustomEvent("rn-select-booking", {
          detail: {
            destination: dest.bookingValue,
            tripType,
          },
        })
      );
      document
        .getElementById("quick-booking")
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    router.push(
      `/book/?destination=${encodeURIComponent(
        dest.bookingValue
      )}&tripType=${encodeURIComponent(tripType)}#quick-booking`
    );
  };

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Popular Tourist Destinations
            </p>
            <h2
              id="destinations-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              Discover Incredible Destinations
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From royal heritage cities to misty mountains and peaceful
              backwaters, explore your favourite destinations with R N Dream
              Travels.
            </p>
          </div>

          <Link
            href="/destinations/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            <span>All Destinations</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 3-col Desktop, 2-col Tablet, 1-col Mobile */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((dest, idx) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.05, 0.25),
                ease: "easeOut",
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#081426]/10"
            >
              {/* Destination Image with Dark Gradient Overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#081426]">
                <img
                  src={dest.heroImage.src}
                  alt={dest.heroImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-[#081426]/25 to-transparent"
                />
                <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#081426]/85 px-3 py-1 text-[11px] font-semibold text-[#D4AF37] backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dest.state}</span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4">
                  <h3 className="font-heading text-xl font-extrabold text-white">
                    {dest.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {dest.shortDescription}
                  </p>

                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {dest.attractionsLabel}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {dest.attractions.slice(0, 5).map((item) => (
                        <span
                          key={item}
                          className="rounded-lg bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-medium text-[#081426]"
                        >
                          {item}
                        </span>
                      ))}
                      {dest.attractions.length > 5 && (
                        <span className="rounded-lg bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-semibold text-[#2563EB]">
                          +{dest.attractions.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  <Link
                    href={dest.href}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F5F7FA] px-3 py-2 text-xs font-semibold text-[#081426] transition hover:border-[#081426]"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Explore Destination</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleBookTrip(dest)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    <span>Book Your Trip</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          All listed attractions are suggested sightseeing options. Itinerary
          availability and route plans are confirmed directly by{" "}
          R N Dream Travels.
        </p>
      </div>
    </section>
  );
}
