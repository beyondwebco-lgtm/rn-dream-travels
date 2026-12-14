import { businessConfig } from "@/data/business";

export interface BookingEnquiryPayload {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  destination: string;
  customDestination: string;
  departureDate: string;
  departureTime: string;
  returnDate: string;
  tripType: string;
  preferredVehicle: string;
  passengers: string;
  additionalRequirements: string;
}

export function formatWhatsAppEnquiryMessage(
  payload: BookingEnquiryPayload
): string {
  const resolvedDestination =
    payload.destination === "Other Destination" && payload.customDestination.trim()
      ? payload.customDestination.trim()
      : payload.destination.trim();

  const lines = [
    `Hello ${businessConfig.name},`,
    "",
    "I would like to enquire about a vehicle booking.",
    "",
    `Name: ${payload.customerName.trim()}`,
    `Mobile Number: ${payload.mobileNumber.trim()}`,
    `Pickup Location: ${payload.pickupLocation.trim()}`,
    `Destination: ${resolvedDestination}`,
    `Departure Date: ${payload.departureDate.trim()}`,
    `Departure Time: ${payload.departureTime.trim()}`,
  ];

  if (payload.returnDate.trim()) {
    lines.push(`Return Date: ${payload.returnDate.trim()}`);
  }

  lines.push(
    `Trip Type: ${payload.tripType.trim()}`,
    `Preferred Vehicle: ${payload.preferredVehicle.trim() || "Any suitable vehicle"}`,
    `Number of Passengers: ${payload.passengers.trim()}`
  );

  if (payload.additionalRequirements.trim()) {
    lines.push(
      `Additional Requirements: ${payload.additionalRequirements.trim()}`
    );
  }

  lines.push(
    "",
    "Please share the vehicle availability and a customized quotation.",
    "",
    "Thank you."
  );

  return lines.join("\n");
}

function createWhatsAppUrl(
  verified: boolean,
  numberOnly: string,
  text: string
): string | null {
  const cleaned = numberOnly.replace(/\D/g, "");
  if (!verified || !cleaned) {
    return null;
  }
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppEnquiryUrl(
  payload: BookingEnquiryPayload
): string | null {
  const { verified, numberOnly } = businessConfig.contact.whatsapp;
  return createWhatsAppUrl(
    verified,
    numberOnly,
    formatWhatsAppEnquiryMessage(payload)
  );
}

export function buildSecondaryWhatsAppEnquiryUrl(
  payload: BookingEnquiryPayload
): string | null {
  const { verified, numberOnly } = businessConfig.contact.secondaryWhatsapp;
  return createWhatsAppUrl(
    verified,
    numberOnly,
    formatWhatsAppEnquiryMessage(payload)
  );
}

export function buildDirectWhatsAppUrl(customText?: string): string | null {
  const { verified, numberOnly } = businessConfig.contact.whatsapp;
  const text =
    customText?.trim() ||
    `Hello ${businessConfig.name}, I would like to enquire about a vehicle booking.`;
  return createWhatsAppUrl(verified, numberOnly, text);
}

export function buildSecondaryDirectWhatsAppUrl(
  customText?: string
): string | null {
  const { verified, numberOnly } = businessConfig.contact.secondaryWhatsapp;
  const text =
    customText?.trim() ||
    `Hello ${businessConfig.name}, I would like to enquire about a vehicle booking.`;
  return createWhatsAppUrl(verified, numberOnly, text);
}
