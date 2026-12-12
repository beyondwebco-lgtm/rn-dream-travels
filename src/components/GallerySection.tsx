"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  getVerifiedGalleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

interface GallerySectionProps {
  items?: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const verifiedItems = useMemo(
    () => items ?? getVerifiedGalleryItems(),
    [items]
  );

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(
    () =>
      GALLERY_CATEGORIES.filter((cat) =>
        verifiedItems.some((item) => item.category === cat)
      ),
    [verifiedItems]
  );

  const filteredItems = useMemo(
    () =>
      selectedCategory === "All"
        ? verifiedItems
        : verifiedItems.filter((item) => item.category === selectedCategory),
    [verifiedItems, selectedCategory]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  if (verifiedItems.length === 0) return null;

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Photo Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              Our Fleet Gallery
            </h2>
          </div>

          {categories.length > 1 && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter gallery photos"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setLightboxIndex(null);
                }}
                aria-pressed={selectedCategory === "All"}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === "All"
                    ? "bg-[#081426] text-white"
                    : "border border-slate-200 bg-[#F5F7FA] text-slate-700 hover:border-[#2563EB]"
                }`}
              >
                All Photos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={selectedCategory === cat}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? "bg-[#081426] text-white"
                      : "border border-slate-200 bg-[#F5F7FA] text-slate-700 hover:border-[#2563EB]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Edge-to-edge plain images in responsive masonry columns (no black bars, no labels) */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title}`}
              className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm transition-all duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081426]/92 p-4 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#081426] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image lightbox"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#081426]/80 text-white transition hover:bg-[#081426]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative flex max-h-[85vh] items-center justify-center">
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  className="max-h-[85vh] w-auto object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (prev) =>
                            ((prev ?? 0) - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#081426]/80 text-white transition hover:bg-[#2563EB]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (prev) => ((prev ?? 0) + 1) % filteredItems.length
                        )
                      }
                      aria-label="Next image"
                      className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#081426]/80 text-white transition hover:bg-[#2563EB]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
