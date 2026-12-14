import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { businessConfig } from "@/data/business";
import { getVerificationStatus } from "@/lib/verification";
import {
  buildDirectWhatsAppUrl,
  buildSecondaryDirectWhatsAppUrl,
} from "@/lib/whatsapp";

export function ContactSection() {
  const status = getVerificationStatus();
  const whatsappUrl = buildDirectWhatsAppUrl();
  const secondaryWhatsappUrl = buildSecondaryDirectWhatsAppUrl();
  const phoneHref = status.hasPhone
    ? `tel:${businessConfig.contact.phone.e164}`
    : null;
  const secondaryPhoneHref = status.hasSecondaryPhone
    ? `tel:${businessConfig.contact.secondaryPhone.e164}`
    : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Business Contact Information */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Contact Us
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              Connect With {businessConfig.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Reach our Jigani, Bengaluru office for local travel, Kempegowda
              Airport transfers, railway station pickups, and group vehicle
              enquiries.
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap gap-3">
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#081426] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Call {businessConfig.contact.phone.display}</span>
                </a>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              )}

              {status.hasMapsDirections && (
                <a
                  href={businessConfig.contact.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              )}
            </div>

            {/* Verified Details Card */}
            <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Registered Business
                  </p>
                  <p className="mt-0.5 font-heading text-base font-bold text-[#081426]">
                    {businessConfig.name}
                  </p>
                  <p className="text-xs text-slate-600">
                    {businessConfig.businessType} &bull; Udyam:{" "}
                    {businessConfig.udyamRegistrationNumber}
                  </p>
                </div>
              </div>

              {(status.hasPhone || status.hasSecondaryPhone) && (
                <div className="flex items-start gap-3 border-t border-slate-200/80 pt-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone &amp; WhatsApp Numbers
                    </p>
                    {status.hasPhone && (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={`tel:${businessConfig.contact.phone.e164}`}
                          className="text-sm font-bold text-[#081426] hover:text-[#2563EB]"
                        >
                          {businessConfig.contact.phone.display}
                        </a>
                        {whatsappUrl && (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                          >
                            <MessageCircle className="h-3 w-3" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    )}
                    {secondaryPhoneHref && (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={secondaryPhoneHref}
                          className="text-sm font-bold text-[#081426] hover:text-[#2563EB]"
                        >
                          {businessConfig.contact.secondaryPhone.display}
                        </a>
                        {secondaryWhatsappUrl && (
                          <a
                            href={secondaryWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                          >
                            <MessageCircle className="h-3 w-3" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {status.hasAddress && (
                <div className="flex items-start gap-3 border-t border-slate-200/80 pt-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#111827]">
                      {businessConfig.contact.address.fullText}
                    </p>
                  </div>
                </div>
              )}

              {(status.hasGbpProfile || status.verifiedSocialLinks.length > 0) && (
                <div className="space-y-4 border-t border-slate-200/80 pt-3">
                  {status.hasGbpProfile && (
                    <a
                      href={businessConfig.contact.googleBusinessProfile.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>View Verified Google Business Profile</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {status.verifiedSocialLinks.map((social) => (
                    <div
                      key={social.platform}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src="/images/instagram-qr.webp"
                          alt="Scan QR code to follow @rn_dream_travels on Instagram"
                          width={56}
                          height={75}
                          loading="lazy"
                          className="h-16 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Follow on Instagram
                          </p>
                          <p className="font-heading text-sm font-bold text-[#081426]">
                            {social.label}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Scan QR or tap to open profile
                          </p>
                        </div>
                      </div>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#081426] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                      >
                        <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                        <span>Open Instagram</span>
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Verified Map Embed with Exact Pin Bar */}
          <div className="lg:col-span-6">
            {status.hasMapsEmbed ? (
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                <iframe
                  title={`${businessConfig.name} Location Map`}
                  src={businessConfig.contact.googleMaps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[380px] w-full border-0 sm:h-[420px]"
                  allowFullScreen
                />
                {status.hasMapsDirections && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F5F7FA] px-5 py-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Verified Location Pin
                      </p>
                      <p className="text-xs font-medium text-[#081426]">
                        {businessConfig.contact.address.locality},{" "}
                        {businessConfig.contact.address.city}
                      </p>
                    </div>
                    <a
                      href={businessConfig.contact.googleMaps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#081426] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#081426] via-[#0F213D] to-[#081426] p-8 text-white shadow-xl sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Bengaluru Travel Desk
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
                  Request Availability &amp; Quotation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Whether you need a 4+1 sedan for an airport drop, a Toyota
                  Innova Crysta for family travel, or a 50-seater coach for a
                  large group, our team helps match the right vehicle to your
                  itinerary.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    <span>Bengaluru Local, Airport &amp; Railway Transfers</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    <span>12 Passenger Vehicle Models (4+1 up to 50-Seater)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    <span>Established in Jigani, Bengaluru since 2018</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/book/#quick-booking"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    <span>Open Booking Form</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {status.hasMapsDirections && (
                    <a
                      href={businessConfig.contact.googleMaps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#D4AF37]"
                    >
                      <Navigation className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      <span>Find Office on Maps</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
