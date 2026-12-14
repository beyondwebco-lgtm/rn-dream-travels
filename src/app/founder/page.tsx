import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { FounderProfile } from "@/components/FounderProfile";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { ContactSection } from "@/components/ContactSection";
import { businessConfig } from "@/data/business";
import { founderData } from "@/data/founder";
import { getVerifiedServices } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";
import {
  buildDirectWhatsAppUrl,
  buildSecondaryDirectWhatsAppUrl,
} from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: `Founder Profile — ${founderData.name}`,
  description: `Meet ${founderData.name}, ${founderData.designation} of ${businessConfig.name}. Established in ${founderData.establishedYear} in Jigani, Bengaluru, serving local, outstation, and All India travel.`,
  path: "/founder/",
  keywords: [
    "RAMU N R N Dream Travels",
    "R N Dream Travels founder",
    "Travels in Jigani Bengaluru",
    "All India travel services Bangalore",
  ],
});

export default function FounderPage() {
  const verifiedServices = getVerifiedServices();
  const whatsappUrl = buildDirectWhatsAppUrl(
    `Hello ${businessConfig.name}, I would like to connect with your travel desk.`
  );
  const secondaryWhatsappUrl = buildSecondaryDirectWhatsAppUrl(
    `Hello ${businessConfig.name}, I would like to connect with your travel desk.`
  );

  return (
    <>
      <PageHeader
        eyebrow="Leadership & Heritage"
        title={`Meet Our Founder — ${founderData.name}`}
        description={`${founderData.designation} of ${founderData.company}, established in ${founderData.establishedYear} in ${founderData.location}.`}
        currentPage="Founder"
      />

      <FounderProfile showFounderPageLink={false} />

      {/* Company Journey Since 2018 & Verified Achievements */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Company Journey Since {founderData.establishedYear}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl">
              Verified Milestones &amp; Growth
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {founderData.journeyMilestones.map((item) => (
              <article
                key={item.year}
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6"
              >
                <span className="inline-flex rounded-full bg-[#081426] px-3 py-1 text-xs font-bold text-[#D4AF37]">
                  {item.year}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#081426]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {/* Verified Credentials & Service Coverage Summary */}
          <div className="mt-12 grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-[#081426] p-7 text-white lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Travel Services &amp; Coverage</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
                Serving {founderData.serviceCoverage} from Bengaluru
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Registered as a {businessConfig.businessType} (
                {businessConfig.udyamRegistrationNumber}),{" "}
                {businessConfig.name} supports individuals, families, and groups
                across city rides, airport &amp; railway transfers, and
                interstate outstation tours.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {verifiedServices.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center gap-2 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>{service.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 lg:col-span-5">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Direct Contact
                </p>
                <p className="font-heading text-xl font-bold">
                  {businessConfig.name}
                </p>
                <p className="flex items-start gap-2 text-sm text-slate-300">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{businessConfig.contact.address.fullText}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={`tel:${businessConfig.contact.phone.e164}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {businessConfig.contact.phone.display}</span>
                </a>

                {businessConfig.contact.secondaryPhone.verified && (
                  <a
                    href={`tel:${businessConfig.contact.secondaryPhone.e164}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>
                      Call {businessConfig.contact.secondaryPhone.display}
                    </span>
                  </a>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp {businessConfig.contact.whatsapp.display}</span>
                  </a>
                )}

                {secondaryWhatsappUrl && (
                  <a
                    href={secondaryWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      WhatsApp {businessConfig.contact.secondaryWhatsapp.display}
                    </span>
                  </a>
                )}

                <Link
                  href="/book/"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#D4AF37]"
                >
                  <span>Book Your Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceAreaSection />
      <ContactSection />
    </>
  );
}
