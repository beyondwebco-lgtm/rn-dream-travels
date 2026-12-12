import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { DestinationVehicleRecommendations } from "@/components/DestinationVehicleRecommendations";
import { QuickBookingForm } from "@/components/QuickBookingForm";
import { businessConfig } from "@/data/business";
import {
  dedicatedDestinationPages,
  destinationCategories,
  getDestinationBySlug,
} from "@/data/destinations";
import { createPageMetadata, getServiceJsonLd } from "@/lib/seo";
import { getVerificationStatus } from "@/lib/verification";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return dedicatedDestinationPages.map((dest) => ({
    slug: dest.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) {
    return createPageMetadata({
      title: "Destination",
      description: businessConfig.hero.description,
      path: `/destinations/${slug}/`,
    });
  }

  return createPageMetadata({
    title: dest.seoTitle,
    description: dest.seoDescription,
    path: dest.href,
    keywords: dest.keywords,
  });
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const status = getVerificationStatus();
  const whatsappUrl = status.hasWhatsapp
    ? buildDirectWhatsAppUrl(
        `Hello ${businessConfig.name}, I would like to enquire about a trip to ${dest.name}.`
      )
    : null;

  const related = destinationCategories.filter((item) => item.slug !== dest.slug).slice(0, 3);
  const serviceSchema = getServiceJsonLd({
    name: `${dest.name} Travel & Outstation Cab Service from Bengaluru`,
    description: dest.seoDescription,
    urlPath: dest.href,
    areaServed: `Bengaluru to ${dest.name}, ${dest.state}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Cinematic Destination Hero */}
      <section className="relative isolate overflow-hidden bg-[#081426] py-16 text-white sm:py-24">
        <div className="absolute inset-0 -z-20">
          <img
            src={dest.heroImage.src}
            alt={dest.heroImage.alt}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081426]/95 via-[#081426]/82 to-[#081426]/45"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#D4AF37]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              </li>
              <li>
                <Link href="/destinations/" className="hover:text-[#D4AF37]">
                  Destinations
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              </li>
              <li className="text-[#D4AF37]" aria-current="page">
                {dest.name}
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#081426]/75 px-3.5 py-1 text-xs font-semibold text-[#D4AF37]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dest.state} &bull; From Bengaluru</span>
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Bangalore to {dest.name} Travel &amp; Cab Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {dest.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#quick-booking"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8]"
            >
              <span>Enquire for {dest.name}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`tel:${businessConfig.contact.phone.e164}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#D4AF37]"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Call {businessConfig.contact.phone.display}</span>
            </a>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Destination Overview & Suggested Attractions */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Destination Overview
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Travel from Bengaluru to {dest.name} in Comfort
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
              {dest.overviewParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{dest.attractionsLabel}</span>
            </div>
            <h3 className="mt-2 font-heading text-xl font-bold text-[#081426]">
              Suggested Sightseeing Highlights
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {dest.attractions.map((place) => (
                <div
                  key={place}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-medium text-[#081426]"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{place}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              All listed attractions are suggested sightseeing options. Confirm
              exact itinerary coverage and timings directly with{" "}
              {businessConfig.name}.
            </p>
          </div>
        </div>
      </section>

      {/* Recommended Vehicles Connected to Fleet */}
      <DestinationVehicleRecommendations
        destinationName={dest.name}
        bookingValue={dest.bookingValue}
      />

      {/* Destination Photo Gallery */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Visual Preview
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              {dest.name} Journey Highlights
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dest.galleryImages.map((photo) => (
              <figure
                key={photo.caption}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F5F7FA]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-semibold text-[#081426]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Customized Trip Enquiry Form */}
      <div className="bg-[#F5F7FA] pt-14">
        <QuickBookingForm
          compactHeading
          defaultDestination={dest.bookingValue}
          defaultTripType="Multi-Day Tour"
          sectionTitle={`Plan Your ${dest.name} Trip Enquiry`}
        />
      </div>

      {/* FAQs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
              Planning Your {dest.name} Journey
            </h2>
          </div>

          <div className="mt-8 space-y-4">
            {dest.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6"
              >
                <h3 className="flex items-start gap-2.5 font-heading text-base font-bold text-[#081426]">
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Destinations */}
      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                More Routes
              </p>
              <h2 className="mt-1 font-heading text-2xl font-extrabold text-[#081426] sm:text-3xl">
                Related Destinations
              </h2>
            </div>
            <Link
              href="/destinations/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              <span>All Destinations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#081426]">
                  <img
                    src={item.heroImage.src}
                    alt={item.heroImage.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <p className="text-[11px] font-semibold text-[#D4AF37]">
                      {item.state}
                    </p>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {item.name}
                    </h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {item.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
