import { businessConfig } from "@/data/business";
import { dedicatedDestinationPages } from "@/data/destinations";
import { getVerifiedFleet } from "@/data/fleet";
import { getVerifiedGalleryItems } from "@/data/gallery";
import { getVerifiedReviews } from "@/data/reviews";
import { getVerifiedServices } from "@/data/services";

export interface NavLinkItem {
  label: string;
  href: string;
}

export function getVerificationStatus() {
  const verifiedServices = getVerifiedServices();
  const verifiedFleet = getVerifiedFleet();
  const verifiedReviews = getVerifiedReviews();
  const verifiedGallery = getVerifiedGalleryItems();

  const hasPhone =
    businessConfig.contact.phone.verified &&
    Boolean(businessConfig.contact.phone.e164.trim());
  const hasSecondaryPhone =
    businessConfig.contact.secondaryPhone.verified &&
    Boolean(businessConfig.contact.secondaryPhone.e164.trim());
  const hasWhatsapp =
    businessConfig.contact.whatsapp.verified &&
    Boolean(businessConfig.contact.whatsapp.numberOnly.trim());
  const hasSecondaryWhatsapp =
    businessConfig.contact.secondaryWhatsapp.verified &&
    Boolean(businessConfig.contact.secondaryWhatsapp.numberOnly.trim());
  const hasEmail =
    businessConfig.contact.email.verified &&
    Boolean(businessConfig.contact.email.address.trim());
  const hasAddress =
    businessConfig.contact.address.verified &&
    Boolean(businessConfig.contact.address.fullText.trim());
  const hasHours =
    businessConfig.contact.operatingHours.verified &&
    (Boolean(businessConfig.contact.operatingHours.summary.trim()) ||
      businessConfig.contact.operatingHours.schedule.length > 0);
  const hasMapsDirections =
    businessConfig.contact.googleMaps.directionsVerified &&
    Boolean(businessConfig.contact.googleMaps.directionsUrl.trim());
  const hasMapsEmbed =
    businessConfig.contact.googleMaps.embedVerified &&
    Boolean(businessConfig.contact.googleMaps.embedUrl.trim());
  const hasGbpProfile =
    businessConfig.contact.googleBusinessProfile.verified &&
    Boolean(businessConfig.contact.googleBusinessProfile.profileUrl.trim());

  return {
    hasPhone,
    hasSecondaryPhone,
    hasWhatsapp,
    hasSecondaryWhatsapp,
    hasEmail,
    hasAddress,
    hasHours,
    hasMapsDirections,
    hasMapsEmbed,
    hasGbpProfile,
    hasServices: verifiedServices.length > 0,
    hasFleet: verifiedFleet.length > 0,
    hasReviews: verifiedReviews.length > 0,
    hasGallery: verifiedGallery.length > 0,
    verifiedSocialLinks: businessConfig.socialLinks.filter(
      (link) => link.verified && Boolean(link.url.trim())
    ),
  };
}

export function getPublishedNavLinks(): NavLinkItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Destinations", href: "/destinations/" },
    { label: "Our Fleet", href: "/fleet/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Contact", href: "/contact/" },
  ];
}

export function getPublishedPageRoutes(): string[] {
  return [
    "/",
    "/about/",
    "/founder/",
    "/services/",
    "/services/outstation-travel/",
    "/services/all-india-travel/",
    "/destinations/",
    ...dedicatedDestinationPages.map((d) => d.href),
    "/fleet/",
    "/airport-transfers/",
    "/railway-station-transfers/",
    "/gallery/",
    "/contact/",
    "/book/",
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];
}
