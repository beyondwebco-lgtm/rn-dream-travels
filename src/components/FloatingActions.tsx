"use client";

import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { businessConfig } from "@/data/business";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingActionsProps {
  hasPhone: boolean;
  hasWhatsapp: boolean;
}

export function FloatingActions({
  hasPhone,
  hasWhatsapp,
}: FloatingActionsProps) {
  const phoneHref = hasPhone
    ? `tel:${businessConfig.contact.phone.e164}`
    : null;
  const whatsappUrl = hasWhatsapp ? buildDirectWhatsAppUrl() : null;

  return (
    <>
      {/* Desktop Floating Contact Buttons */}
      {(phoneHref || whatsappUrl) && (
        <div
          aria-label="Quick Contact Actions"
          className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex"
        >
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp R N Dream Travels"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-950/25 transition hover:scale-[1.03] hover:bg-emerald-700"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span className="hidden lg:inline">WhatsApp</span>
            </a>
          )}

          {phoneHref && (
            <a
              href={phoneHref}
              aria-label="Call R N Dream Travels"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#081426] px-4 text-sm font-semibold text-white shadow-lg shadow-[#081426]/30 ring-1 ring-[#D4AF37]/45 transition hover:scale-[1.03] hover:bg-[#2563EB]"
            >
              <Phone className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
              <span className="hidden lg:inline">Call Now</span>
            </a>
          )}
        </div>
      )}

      {/* Fixed Mobile Bottom Action Bar */}
      <div
        aria-label="Mobile Quick Actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#081426]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex max-w-md items-center justify-center gap-2">
          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          )}

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          )}

          <Link
            href="/book/#quick-booking"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition active:scale-[0.98]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </>
  );
}
