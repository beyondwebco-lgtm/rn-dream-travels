"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { businessConfig } from "@/data/business";

interface AboutSectionProps {
  showLearnMore?: boolean;
}

export function AboutSection({ showLearnMore = true }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Image & Verified Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-5 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#081426] shadow-xl">
              <img
                src={businessConfig.about.image.src}
                alt={businessConfig.about.image.alt}
                width={businessConfig.about.image.width}
                height={businessConfig.about.image.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081426]/60 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#081426]/85 px-3.5 py-1.5 text-xs font-semibold text-[#D4AF37] backdrop-blur-sm">
                  Established {businessConfig.establishedDate}
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {businessConfig.primaryServiceArea}
                </span>
              </div>
            </div>

            {/* Verified Highlight Tiles */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {businessConfig.about.highlights.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4"
                >
                  <p className="font-heading text-2xl font-extrabold text-[#081426]">
                    {stat.value}{" "}
                    {stat.suffix && (
                      <span className="text-xs font-semibold text-[#2563EB]">
                        {stat.suffix}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Company Profile Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              About {businessConfig.name}
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              {businessConfig.about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {businessConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 space-y-3 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Registered Office Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#111827]">
                    {businessConfig.contact.address.fullText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-200/80 pt-3">
                <Phone
                  className="h-5 w-5 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Direct Enquiry Lines
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={`tel:${businessConfig.contact.phone.e164}`}
                      className="text-sm font-bold text-[#081426] hover:text-[#2563EB]"
                    >
                      {businessConfig.contact.phone.display}
                    </a>
                    {businessConfig.contact.secondaryPhone.verified && (
                      <a
                        href={`tel:${businessConfig.contact.secondaryPhone.e164}`}
                        className="text-sm font-bold text-[#081426] hover:text-[#2563EB]"
                      >
                        {businessConfig.contact.secondaryPhone.display}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/book/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#081426] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
              >
                <span>Book Your Ride</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {showLearnMore && (
                <Link
                  href="/about/"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <span>Full Company Profile</span>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
