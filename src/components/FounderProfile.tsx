"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Award,
  Compass,
  MapPin,
  Quote,
  ShieldCheck,
  Target,
} from "lucide-react";
import { founderData } from "@/data/founder";

interface FounderProfileProps {
  showFounderPageLink?: boolean;
}

export function FounderProfile({
  showFounderPageLink = true,
}: FounderProfileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <section
      id="founder"
      ref={containerRef}
      aria-labelledby="founder-heading"
      className="bg-[#F5F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            {founderData.sectionEyebrow}
          </p>
          <h2
            id="founder-heading"
            className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
          >
            {founderData.sectionHeading}
          </h2>
        </motion.div>

        {/* Two-Column Founder Profile Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Portrait Frame with Subtle Gold Border & Identity */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border-2 border-[#D4AF37]/60 bg-[#081426] p-3 shadow-2xl shadow-[#081426]/15">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#081426] via-[#0F213D] to-[#081426]">
                {founderData.portrait.photoAvailable ? (
                  <img
                    src={founderData.portrait.src}
                    alt={founderData.portrait.alt}
                    width={founderData.portrait.width}
                    height={founderData.portrait.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center p-8 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#D4AF37]/70 bg-[#081426] shadow-inner">
                      <span className="font-heading text-3xl font-extrabold tracking-wider text-[#D4AF37]">
                        RN
                      </span>
                    </div>
                    <p className="mt-6 font-heading text-lg font-bold tracking-wide text-white">
                      {founderData.name}
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                      {founderData.designation}
                    </p>
                    <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-300">
                      Original portrait photograph reserved in{" "}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-slate-200">
                        public/images/founder/ramu-n.webp
                      </code>
                    </p>
                  </div>
                )}

                {/* Established 2018 Badge */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#081426]/90 px-3.5 py-1.5 text-xs font-semibold text-[#D4AF37] backdrop-blur-sm">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Established {founderData.establishedYear}</span>
                </div>
              </div>

              {/* Bold Founder Name & Designation Plate */}
              <div className="flex flex-col gap-1 px-3 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-extrabold tracking-tight text-white">
                    {founderData.name}
                  </h3>
                  <p className="text-sm font-medium text-[#D4AF37]">
                    {founderData.designation}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{founderData.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Bio, Approved Message, Vision/Mission & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {founderData.company} &bull; {founderData.experience} Experience
                </span>
              </div>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                {founderData.biography.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Founder's Message (published once approved in src/data/founder.ts) */}
              {founderData.message.quoteApproved && (
                <blockquote className="mt-6 rounded-2xl border-l-4 border-[#D4AF37] bg-[#F5F7FA] p-5">
                  <div className="flex items-start gap-3">
                    <Quote
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm italic leading-relaxed text-[#081426] sm:text-base">
                        &ldquo;{founderData.message.text}&rdquo;
                      </p>
                      <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                        &mdash; {founderData.message.attribution}
                      </footer>
                    </div>
                  </div>
                </blockquote>
              )}

              {/* Vision & Mission */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>Our Vision</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {founderData.vision}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#081426]">
                    <Target
                      className="h-4 w-4 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>Our Mission</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {founderData.mission}
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {showFounderPageLink && (
                  <Link
                    href="/founder/"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <span>Read Full Founder Profile</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Four Premium Business Highlight Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {founderData.highlights.map((card, idx) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#D4AF37]/60"
                >
                  <p className="font-heading text-2xl font-extrabold text-[#081426]">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    {card.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
