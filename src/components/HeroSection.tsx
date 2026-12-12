"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Compass, Globe } from "lucide-react";
import { businessConfig } from "@/data/business";

export function HeroSection() {
  const slides = businessConfig.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      aria-label="Hero Banner"
      className="relative isolate flex min-h-[560px] w-full items-center overflow-hidden bg-[#081426] sm:min-h-[620px] lg:min-h-[660px]"
    >
      {/* Smooth Crossfade Cinematic Slider */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={slides[activeIndex].id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[activeIndex].src}
              alt={slides[activeIndex].alt}
              width={slides[activeIndex].width}
              height={slides[activeIndex].height}
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* High-Contrast Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081426]/95 via-[#081426]/82 to-[#081426]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#081426] to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Regional & National Coverage Trust Indicator */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#081426]/75 px-4 py-1.5 text-xs font-semibold tracking-[0.08em] text-[#D4AF37] backdrop-blur-sm">
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{businessConfig.hero.trustBadge}</span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {businessConfig.hero.heading}
          </h1>

          <p className="mt-3 font-heading text-lg font-semibold text-[#D4AF37] sm:text-xl">
            {businessConfig.hero.supportingHeading}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {businessConfig.hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="#quick-booking"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span>Book Your Journey</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/destinations/"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#D4AF37]/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <Compass className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Explore Destinations</span>
            </Link>
          </div>

          {/* Slide Indicators */}
          {slides.length > 1 && (
            <div
              className="mt-10 flex items-center gap-2.5"
              role="group"
              aria-label="Hero slider controls"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-pressed={activeIndex === index}
                  className={`h-1.5 rounded-full transition-all ${
                    activeIndex === index
                      ? "w-8 bg-[#D4AF37]"
                      : "w-3 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
