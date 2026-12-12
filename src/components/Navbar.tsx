"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { businessConfig } from "@/data/business";
import { destinationCategories } from "@/data/destinations";
import type { NavLinkItem } from "@/lib/verification";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

interface NavbarProps {
  navLinks: NavLinkItem[];
  hasPhone: boolean;
  hasWhatsapp: boolean;
}

export function Navbar({ navLinks, hasPhone, hasWhatsapp }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [destDesktopOpen, setDestDesktopOpen] = useState(false);
  const [destMobileOpen, setDestMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDestDesktopOpen(false);
    setDestMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setDestDesktopOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const whatsappUrl = hasWhatsapp ? buildDirectWhatsAppUrl() : null;
  const phoneHref = hasPhone
    ? `tel:${businessConfig.contact.phone.e164}`
    : null;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const openDesktopMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDestDesktopOpen(true);
  };

  const scheduleCloseDesktopMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setDestDesktopOpen(false);
    }, 150);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#081426]/95 shadow-lg shadow-[#081426]/25 backdrop-blur-md"
          : "border-b border-white/10 bg-[#081426]"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="light" />

        {/* Single-line Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);

            if (link.href === "/destinations/") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={openDesktopMenu}
                  onMouseLeave={scheduleCloseDesktopMenu}
                >
                  <div className="inline-flex items-center">
                    <Link
                      href={link.href}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active || pathname?.startsWith("/services/all-india")
                          ? "text-[#D4AF37]"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          destDesktopOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <AnimatePresence>
                    {destDesktopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        onMouseEnter={openDesktopMenu}
                        onMouseLeave={scheduleCloseDesktopMenu}
                        className="absolute left-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-white/15 bg-[#081426]/98 p-2 shadow-2xl shadow-black/40 backdrop-blur-md"
                      >
                        <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                          Popular Destinations
                        </div>
                        <div className="space-y-0.5">
                          {destinationCategories.map((dest) => (
                            <Link
                              key={dest.id}
                              href={dest.href}
                              onClick={() => setDestDesktopOpen(false)}
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
                            >
                              <span className="flex items-center gap-2 font-medium">
                                <MapPin
                                  className="h-3.5 w-3.5 text-[#D4AF37]"
                                  aria-hidden="true"
                                />
                                <span>{dest.name}</span>
                              </span>
                              <span className="text-[11px] text-slate-400">
                                {dest.state}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-1.5 border-t border-white/10 pt-1.5">
                          <Link
                            href="/destinations/"
                            onClick={() => setDestDesktopOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#D4AF37] transition hover:bg-white/10"
                          >
                            <span>View All Destinations</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#D4AF37]"
                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#D4AF37]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#D4AF37]/50 hover:bg-white/10 xl:px-3.5 xl:text-sm"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          )}
          <Link
            href="/book/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] xl:px-5 xl:py-2.5 xl:text-sm"
          >
            <span>Book Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Animated Mobile Navigation Drawer with Accordion Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#081426] lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
              <nav aria-label="Mobile Navigation" className="grid gap-1.5">
                {navLinks.map((link) => {
                  const active = isActive(link.href);

                  if (link.href === "/destinations/") {
                    return (
                      <div key={link.href} className="rounded-xl bg-white/[0.03]">
                        <button
                          type="button"
                          onClick={() => setDestMobileOpen((prev) => !prev)}
                          aria-expanded={destMobileOpen}
                          className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition ${
                            active
                              ? "text-[#D4AF37]"
                              : "text-slate-100 hover:bg-white/5"
                          }`}
                        >
                          <span>Destinations</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              destMobileOpen ? "rotate-180 text-[#D4AF37]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence>
                          {destMobileOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden px-3 pb-3"
                            >
                              <div className="grid gap-1 border-l border-[#D4AF37]/30 pl-3">
                                {destinationCategories.map((dest) => (
                                  <Link
                                    key={dest.id}
                                    href={dest.href}
                                    className="flex min-h-[40px] items-center justify-between rounded-lg px-3 py-1.5 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
                                  >
                                    <span>{dest.name}</span>
                                    <span className="text-[11px] text-slate-400">
                                      {dest.state}
                                    </span>
                                  </Link>
                                ))}
                                <Link
                                  href="/destinations/"
                                  className="flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#D4AF37]"
                                >
                                  <span>All Destinations Overview</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition ${
                        active
                          ? "bg-white/10 text-[#D4AF37]"
                          : "text-slate-100 hover:bg-white/5"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="h-4 w-4 opacity-50"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
                {phoneHref && (
                  <a
                    href={phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Phone
                      className="h-4 w-4 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>Call Now</span>
                  </a>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-600/20 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-600/30"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}

                <Link
                  href="/book/"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] sm:col-span-2"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
