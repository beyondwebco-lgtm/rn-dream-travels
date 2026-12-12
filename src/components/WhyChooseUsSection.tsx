"use client";

import { motion } from "motion/react";
import {
  Award,
  CalendarCheck,
  Car,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { businessConfig, type WhyChooseUsItem } from "@/data/business";

const iconMap: Record<WhyChooseUsItem["icon"], typeof Award> = {
  award: Award,
  car: Car,
  "map-pin": MapPin,
  "shield-check": ShieldCheck,
  "calendar-check": CalendarCheck,
  users: Users,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#F5F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            Why Choose {businessConfig.name}
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
          >
            Reliable Bengaluru Travel Since 2018
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Serving individual passengers, families, and large groups with
            transparent vehicle options and responsive coordination.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessConfig.whyChooseUs.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: "easeOut",
                }}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-lg hover:shadow-[#081426]/6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#081426] text-[#D4AF37] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#081426]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
