import Link from "next/link";
import { ExternalLink, Instagram, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { businessConfig } from "@/data/business";
import { destinationCategories } from "@/data/destinations";
import { FLEET_CATEGORIES } from "@/data/fleet";
import { getVerifiedServices } from "@/data/services";
import { getVerificationStatus } from "@/lib/verification";

export function Footer() {
  const status = getVerificationStatus();
  const verifiedServices = getVerifiedServices();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#081426] pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <BrandLogo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Bengaluru-based travel agency established in{" "}
              {businessConfig.establishedYear}, serving Bengaluru local travel,
              airport &amp; railway transfers, Karnataka, South India, and
              all-India journeys.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-white/5 px-3.5 py-2 text-xs text-slate-200">
              <ShieldCheck
                className="h-4 w-4 text-[#D4AF37]"
                aria-hidden="true"
              />
              <span>Udyam: {businessConfig.udyamRegistrationNumber}</span>
            </div>

            {(status.hasGbpProfile || status.verifiedSocialLinks.length > 0) && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {status.hasGbpProfile && (
                  <a
                    href={businessConfig.contact.googleBusinessProfile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#D4AF37] transition hover:bg-white/10"
                  >
                    <span>Google Business Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {status.verifiedSocialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#D4AF37]/50 hover:bg-white/10"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#D4AF37]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#D4AF37]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/founder/" className="hover:text-[#D4AF37]">
                  Meet Our Founder
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-[#D4AF37]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/destinations/" className="hover:text-[#D4AF37]">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/fleet/" className="hover:text-[#D4AF37]">
                  Our Fleet
                </Link>
              </li>
              <li>
                <Link
                  href="/airport-transfers/"
                  className="hover:text-[#D4AF37]"
                >
                  Airport Transfers
                </Link>
              </li>
              <li>
                <Link
                  href="/railway-station-transfers/"
                  className="hover:text-[#D4AF37]"
                >
                  Railway Transfers
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-[#D4AF37]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#D4AF37]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/book/" className="hover:text-[#D4AF37]">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Destinations
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {destinationCategories.map((dest) => (
                <li key={dest.id}>
                  <Link href={dest.href} className="hover:text-[#D4AF37]">
                    {dest.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services/outstation-travel/"
                  className="hover:text-[#D4AF37]"
                >
                  Outstation Travel
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Fleet */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Services &amp; Fleet
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {verifiedServices.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <Link
                    href={
                      service.detailHref ||
                      `/book/?service=${encodeURIComponent(
                        service.title
                      )}#quick-booking`
                    }
                    className="text-slate-300 transition hover:text-[#D4AF37]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {FLEET_CATEGORIES.map((category) => (
                <Link
                  key={category}
                  href="/fleet/"
                  className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <p className="font-semibold text-white">{businessConfig.name}</p>

              {status.hasPhone && (
                <p className="flex items-center gap-2">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${businessConfig.contact.phone.e164}`}
                    className="font-semibold text-white hover:text-[#D4AF37]"
                  >
                    {businessConfig.contact.phone.display}
                  </a>
                </p>
              )}

              {status.hasSecondaryPhone && (
                <p className="flex items-center gap-2">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${businessConfig.contact.secondaryPhone.e164}`}
                    className="font-semibold text-white hover:text-[#D4AF37]"
                  >
                    {businessConfig.contact.secondaryPhone.display}
                  </a>
                </p>
              )}

              {status.hasAddress && (
                <p className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  {status.hasMapsDirections ? (
                    <a
                      href={businessConfig.contact.googleMaps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leading-relaxed hover:text-[#D4AF37]"
                    >
                      {businessConfig.contact.address.fullText}
                    </a>
                  ) : (
                    <span className="leading-relaxed">
                      {businessConfig.contact.address.fullText}
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Credit Row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              &copy; {currentYear} {businessConfig.name}. All rights reserved.
            </span>
            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions/" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="font-medium text-slate-300">
            {businessConfig.credits.text}
          </p>
        </div>
      </div>
    </footer>
  );
}
