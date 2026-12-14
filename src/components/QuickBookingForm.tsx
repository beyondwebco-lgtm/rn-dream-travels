"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  Calendar,
  CarFront,
  Check,
  Clock,
  Compass,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
  Users,
} from "lucide-react";
import { businessConfig } from "@/data/business";
import {
  DESTINATION_OPTIONS,
  type DestinationBookingOption,
} from "@/data/destinations";
import { TRIP_TYPES, fleetVehicles } from "@/data/fleet";
import {
  buildSecondaryWhatsAppEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  formatWhatsAppEnquiryMessage,
  type BookingEnquiryPayload,
} from "@/lib/whatsapp";

type FieldErrors = Partial<Record<keyof BookingEnquiryPayload, string>>;

interface QuickBookingFormProps {
  compactHeading?: boolean;
  defaultTripType?: (typeof TRIP_TYPES)[number];
  defaultDestination?: DestinationBookingOption;
  sectionTitle?: string;
}

export function QuickBookingForm({
  compactHeading = false,
  defaultTripType = TRIP_TYPES[0],
  defaultDestination = DESTINATION_OPTIONS[0],
  sectionTitle,
}: QuickBookingFormProps) {
  const vehicleOptions = fleetVehicles.map(
    (v) => `${v.name} (${v.seatingCapacity})`
  );

  const [todayIso, setTodayIso] = useState("");
  const [form, setForm] = useState<BookingEnquiryPayload>({
    customerName: "",
    mobileNumber: "",
    pickupLocation: "",
    destination: defaultDestination,
    customDestination: "",
    departureDate: "",
    departureTime: "",
    returnDate: "",
    tripType: defaultTripType,
    preferredVehicle: "",
    passengers: "2",
    additionalRequirements: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [secondaryWhatsappUrl, setSecondaryWhatsappUrl] = useState<
    string | null
  >(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const today = `${yyyy}-${mm}-${dd}`;
    setTodayIso(today);

    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const vehicleParam = params.get("vehicle");
    const tripTypeParam = params.get("tripType");
    const destinationParam = params.get("destination");

    const matchedDestination =
      destinationParam &&
      DESTINATION_OPTIONS.includes(destinationParam as DestinationBookingOption)
        ? (destinationParam as DestinationBookingOption)
        : destinationParam
          ? "Other Destination"
          : null;

    setForm((prev) => ({
      ...prev,
      departureDate: prev.departureDate || today,
      destination: matchedDestination || prev.destination,
      customDestination:
        destinationParam && matchedDestination === "Other Destination"
          ? destinationParam
          : prev.customDestination,
      tripType:
        tripTypeParam &&
        TRIP_TYPES.includes(tripTypeParam as (typeof TRIP_TYPES)[number])
          ? tripTypeParam
          : prev.tripType,
      preferredVehicle: vehicleParam || prev.preferredVehicle,
      additionalRequirements: serviceParam
        ? `Service enquiry: ${serviceParam}`
        : prev.additionalRequirements,
    }));

    const handleSelectBooking = (event: Event) => {
      const custom = event as CustomEvent<{
        vehicleLabel?: string;
        destination?: DestinationBookingOption;
        tripType?: (typeof TRIP_TYPES)[number];
      }>;
      if (!custom.detail) return;
      setForm((prev) => ({
        ...prev,
        preferredVehicle: custom.detail.vehicleLabel ?? prev.preferredVehicle,
        destination: custom.detail.destination ?? prev.destination,
        tripType: custom.detail.tripType ?? prev.tripType,
      }));
    };

    const handleSelectVehicleLegacy = (event: Event) => {
      const custom = event as CustomEvent<{ vehicleLabel: string }>;
      if (custom.detail?.vehicleLabel) {
        setForm((prev) => ({
          ...prev,
          preferredVehicle: custom.detail.vehicleLabel,
        }));
      }
    };

    window.addEventListener("rn-select-booking", handleSelectBooking);
    window.addEventListener("rn-select-vehicle", handleSelectVehicleLegacy);
    return () => {
      window.removeEventListener("rn-select-booking", handleSelectBooking);
      window.removeEventListener(
        "rn-select-vehicle",
        handleSelectVehicleLegacy
      );
    };
  }, []);

  const updateField = <K extends keyof BookingEnquiryPayload>(
    key: K,
    value: BookingEnquiryPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      next.customerName = "Please enter your full name.";
    }
    const digits = form.mobileNumber.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.mobileNumber = "Please enter a valid 10 to 15 digit mobile number.";
    }
    if (!form.pickupLocation.trim()) {
      next.pickupLocation = "Please enter a pickup location.";
    }
    if (!form.destination.trim()) {
      next.destination = "Please select a destination.";
    }
    if (
      form.destination === "Other Destination" &&
      !form.customDestination.trim()
    ) {
      next.customDestination = "Please enter your destination city or place.";
    }
    if (!form.departureDate.trim()) {
      next.departureDate = "Please select your departure date.";
    } else if (todayIso && form.departureDate < todayIso) {
      next.departureDate = "Departure date cannot be in the past.";
    }
    if (!form.departureTime.trim()) {
      next.departureTime = "Please select a departure time.";
    }
    if (
      form.returnDate.trim() &&
      form.departureDate.trim() &&
      form.returnDate < form.departureDate
    ) {
      next.returnDate = "Return date cannot be earlier than departure date.";
    }
    if (!form.tripType.trim()) {
      next.tripType = "Please select a trip type.";
    }
    const paxCount = Number(form.passengers);
    if (!Number.isFinite(paxCount) || paxCount < 1 || paxCount > 60) {
      next.passengers = "Enter between 1 and 60 passengers.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedMessage(null);
      return;
    }

    const formatted = formatWhatsAppEnquiryMessage(form);
    const targetUrl = buildWhatsAppEnquiryUrl(form);
    const secondaryTargetUrl = buildSecondaryWhatsAppEnquiryUrl(form);

    setSubmittedMessage(formatted);
    setWhatsappUrl(targetUrl);
    setSecondaryWhatsappUrl(secondaryTargetUrl);
    setCopied(false);

    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    "w-full min-h-[46px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20";

  const headingText =
    sectionTitle ||
    (compactHeading
      ? `Customized Trip Enquiry — ${businessConfig.name}`
      : "Request Vehicle Availability & Customized Quotation");

  return (
    <section
      id="quick-booking"
      aria-labelledby="quick-booking-heading"
      className="relative z-10 -mt-10 pb-16 sm:-mt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-[#081426]/12"
        >
          {/* Card Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-[#081426] via-[#0F213D] to-[#081426] px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Local &amp; Outstation Trip Enquiry
                </p>
                <h2
                  id="quick-booking-heading"
                  className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl lg:text-3xl"
                >
                  {headingText}
                </h2>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-slate-300 sm:text-right">
                Enquiry only. Final vehicle availability and customized
                quotations are confirmed directly by our team.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Customer Name */}
              <div>
                <label
                  htmlFor="booking-customer-name"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <User className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Customer Name *</span>
                </label>
                <input
                  id="booking-customer-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.customerName}
                  onChange={(e) => updateField("customerName", e.target.value)}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.customerName)}
                  className={`${inputBaseClass} ${
                    errors.customerName ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.customerName}
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="booking-mobile"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Phone className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Mobile Number *</span>
                </label>
                <input
                  id="booking-mobile"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.mobileNumber}
                  onChange={(e) => updateField("mobileNumber", e.target.value)}
                  placeholder="e.g. +91 9632412045"
                  aria-invalid={Boolean(errors.mobileNumber)}
                  className={`${inputBaseClass} ${
                    errors.mobileNumber ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.mobileNumber && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.mobileNumber}
                  </p>
                )}
              </div>

              {/* Pickup Location */}
              <div>
                <label
                  htmlFor="booking-pickup"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Pickup Location *</span>
                </label>
                <input
                  id="booking-pickup"
                  type="text"
                  required
                  value={form.pickupLocation}
                  onChange={(e) => updateField("pickupLocation", e.target.value)}
                  placeholder="Bengaluru locality, airport, or station"
                  aria-invalid={Boolean(errors.pickupLocation)}
                  className={`${inputBaseClass} ${
                    errors.pickupLocation ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.pickupLocation && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.pickupLocation}
                  </p>
                )}
              </div>

              {/* Destination Dropdown */}
              <div>
                <label
                  htmlFor="booking-destination"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Compass
                    className="h-3.5 w-3.5 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>Destination *</span>
                </label>
                <select
                  id="booking-destination"
                  required
                  value={form.destination}
                  onChange={(e) => updateField("destination", e.target.value)}
                  aria-invalid={Boolean(errors.destination)}
                  className={`${inputBaseClass} ${
                    errors.destination ? "border-red-500" : "border-slate-200"
                  }`}
                >
                  {DESTINATION_OPTIONS.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </select>
                {errors.destination && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.destination}
                  </p>
                )}
              </div>

              {/* Conditional Custom Destination */}
              {form.destination === "Other Destination" && (
                <div>
                  <label
                    htmlFor="booking-custom-destination"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>Specify Destination *</span>
                  </label>
                  <input
                    id="booking-custom-destination"
                    type="text"
                    required
                    value={form.customDestination}
                    onChange={(e) =>
                      updateField("customDestination", e.target.value)
                    }
                    placeholder="Enter city, temple, or tour destination"
                    aria-invalid={Boolean(errors.customDestination)}
                    className={`${inputBaseClass} ${
                      errors.customDestination
                        ? "border-red-500"
                        : "border-slate-200"
                    }`}
                  />
                  {errors.customDestination && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.customDestination}
                    </p>
                  )}
                </div>
              )}

              {/* Trip Type Dropdown */}
              <div>
                <label
                  htmlFor="booking-trip-type"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Send className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Trip Type *</span>
                </label>
                <select
                  id="booking-trip-type"
                  required
                  value={form.tripType}
                  onChange={(e) => updateField("tripType", e.target.value)}
                  aria-invalid={Boolean(errors.tripType)}
                  className={`${inputBaseClass} ${
                    errors.tripType ? "border-red-500" : "border-slate-200"
                  }`}
                >
                  {TRIP_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.tripType && (
                  <p className="mt-1 text-xs text-red-600">{errors.tripType}</p>
                )}
              </div>

              {/* Departure Date */}
              <div>
                <label
                  htmlFor="booking-departure-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Calendar
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Departure Date *</span>
                </label>
                <input
                  id="booking-departure-date"
                  type="date"
                  required
                  min={todayIso || undefined}
                  value={form.departureDate}
                  onChange={(e) => updateField("departureDate", e.target.value)}
                  aria-invalid={Boolean(errors.departureDate)}
                  className={`${inputBaseClass} ${
                    errors.departureDate ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.departureDate && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.departureDate}
                  </p>
                )}
              </div>

              {/* Departure Time */}
              <div>
                <label
                  htmlFor="booking-departure-time"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Clock className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Departure Time *</span>
                </label>
                <input
                  id="booking-departure-time"
                  type="time"
                  required
                  value={form.departureTime}
                  onChange={(e) => updateField("departureTime", e.target.value)}
                  aria-invalid={Boolean(errors.departureTime)}
                  className={`${inputBaseClass} ${
                    errors.departureTime ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.departureTime && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.departureTime}
                  </p>
                )}
              </div>

              {/* Return Date */}
              <div>
                <label
                  htmlFor="booking-return-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Calendar
                    className="h-3.5 w-3.5 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>Return Date (Optional)</span>
                </label>
                <input
                  id="booking-return-date"
                  type="date"
                  min={form.departureDate || todayIso || undefined}
                  value={form.returnDate}
                  onChange={(e) => updateField("returnDate", e.target.value)}
                  aria-invalid={Boolean(errors.returnDate)}
                  className={`${inputBaseClass} ${
                    errors.returnDate ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.returnDate && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.returnDate}
                  </p>
                )}
              </div>

              {/* Preferred Vehicle */}
              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <CarFront
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Preferred Vehicle</span>
                </label>
                <select
                  id="booking-vehicle"
                  value={form.preferredVehicle}
                  onChange={(e) =>
                    updateField("preferredVehicle", e.target.value)
                  }
                  className={`${inputBaseClass} border-slate-200`}
                >
                  <option value="">Select preferred vehicle</option>
                  {vehicleOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Passengers */}
              <div>
                <label
                  htmlFor="booking-passengers"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  <Users className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Number of Passengers *</span>
                </label>
                <input
                  id="booking-passengers"
                  type="number"
                  min={1}
                  max={60}
                  required
                  value={form.passengers}
                  onChange={(e) => updateField("passengers", e.target.value)}
                  aria-invalid={Boolean(errors.passengers)}
                  className={`${inputBaseClass} ${
                    errors.passengers ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.passengers && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.passengers}
                  </p>
                )}
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label
                htmlFor="booking-requirements"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Additional Requirements (Optional)
              </label>
              <textarea
                id="booking-requirements"
                rows={3}
                value={form.additionalRequirements}
                onChange={(e) =>
                  updateField("additionalRequirements", e.target.value)
                }
                placeholder="Multi-city stops, sightseeing preferences, flight/train details, or group coordination notes..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>

            {/* Submit Bar */}
            <div className="flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-600">
                Vehicle availability and customized quotation are confirmed by{" "}
                {businessConfig.name} after reviewing your request.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${businessConfig.contact.phone.e164}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Call {businessConfig.contact.phone.display}</span>
                </a>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081426]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request Availability &amp; Quote</span>
                </button>
              </div>
            </div>

            {/* Structured Enquiry Output */}
            {submittedMessage && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    {whatsappUrl ? (
                      <MessageCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <h3 className="font-heading text-sm font-bold text-[#081426]">
                        {whatsappUrl
                          ? "WhatsApp Enquiry Opened — Awaiting Team Confirmation"
                          : "Enquiry Message Ready — Call or Copy to Share"}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {whatsappUrl
                          ? "Your structured enquiry has opened in WhatsApp. Please send it so our team can confirm vehicle availability and share your customized quotation."
                          : `Booking status is not confirmed until verified by our team. Please call ${businessConfig.contact.phone.display} directly or copy your enquiry below (direct WhatsApp redirect activates once WhatsApp is confirmed on this number).`}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#081426] transition hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Enquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${businessConfig.contact.phone.e164}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#081426] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                    >
                      <Phone
                        className="h-3.5 w-3.5 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span>Call Now</span>
                    </a>

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>WhatsApp {businessConfig.contact.whatsapp.display}</span>
                      </a>
                    )}

                    {secondaryWhatsappUrl && (
                      <a
                        href={secondaryWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>
                          WhatsApp {businessConfig.contact.secondaryWhatsapp.display}
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 font-sans text-xs leading-relaxed text-slate-700">
                  {submittedMessage}
                </pre>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
