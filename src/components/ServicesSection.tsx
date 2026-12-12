"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bus,
  Car,
  Compass,
  Globe,
  Map,
  Palmtree,
  Plane,
  Route,
  Train,
  Users,
} from "lucide-react";
import {
  getVerifiedServices,
  type ServiceIconName,
  type TravelService,
} from "@/data/services";

const serviceIconMap: Record<ServiceIconName, typeof Car> = {
  car: Car,
  plane: Plane,
  train: Train,
  route: Route,
  users: Users,
  bus: Bus,
  compass: Compass,
  map: Map,
  palmtree: Palmtree,
  globe: Globe,
};

interface ServicesSectionProps {
  services?: TravelService[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const verifiedServices = services ?? getVerifiedServices();
  if (verifiedServices.length === 0) return null;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F5F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              Local, Outstation &amp; All-India Travel Solutions
            </h2>
          </div>

          <Link
            href="/services/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {verifiedServices.map((service, idx) => {
            const Icon = serviceIconMap[service.icon];
            const query = new URLSearchParams({
              service: service.title,
              tripType: service.tripTypePreset,
            });
            if (service.destinationPreset) {
              query.set("destination", service.destinationPreset);
            }
            const bookingHref = `/book/?${query.toString()}#quick-booking`;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.25),
                  ease: "easeOut",
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#081426]/8"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#081426]">
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081426]/65 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#081426]/90 text-[#D4AF37] ring-1 ring-white/15 backdrop-blur-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#081426]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      href={bookingHref}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {service.detailHref && (
                      <Link
                        href={service.detailHref}
                        className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-[#081426] transition hover:text-[#2563EB]"
                      >
                        <span>Explore Page</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
