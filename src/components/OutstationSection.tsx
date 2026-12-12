"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Globe, Route } from "lucide-react";
import { businessConfig } from "@/data/business";

export function OutstationSection() {
  return (
    <section
      id="outstation"
      aria-labelledby="outstation-heading"
      className="relative overflow-hidden bg-[#081426] py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.22),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              <Route className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Outstation Travel Services</span>
            </div>

            <h2
              id="outstation-heading"
              className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {businessConfig.outstation.heading}
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {businessConfig.outstation.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {businessConfig.outstation.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/book/?tripType=Round+Trip#quick-booking"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8]"
              >
                <span>Book Outstation Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/services/outstation-travel/"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#D4AF37]"
              >
                <Globe className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Explore Outstation Services</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0F213D] shadow-2xl">
              <img
                src="/images/destinations/all-india.webp"
                alt="Toyota Innova Crysta on highway representing outstation and all-India travel"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="space-y-2 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Tailored Highway &amp; Interstate Travel
                </p>
                <p className="text-sm text-slate-300">
                  Enquire for sedans, Innova &amp; Innova Crysta SUVs, 12+1 /
                  16+1 Tempo Travellers, SML Ultra Luxury Buses, and 40/50-seater
                  coaches across Karnataka, South India, and nationwide routes.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
