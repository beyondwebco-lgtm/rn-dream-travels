"use client";

import { motion } from "motion/react";
import { businessConfig } from "@/data/business";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            Simple Booking Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Four straightforward steps from vehicle selection to confirmation
            with our Bengaluru travel desk.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop Timeline Connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-9 hidden h-0.5 bg-gradient-to-r from-[#2563EB]/20 via-[#D4AF37]/50 to-[#2563EB]/20 lg:block"
          />

          {businessConfig.howItWorks.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.42,
                delay: idx * 0.08,
                ease: "easeOut",
              }}
              className="relative flex flex-col rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6"
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#081426] font-heading text-sm font-extrabold text-[#D4AF37] shadow-md">
                  0{idx + 1}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-[#081426]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
