import type { Metadata } from "next";
import { businessConfig } from "@/data/business";
import { getVerifiedServices } from "@/data/services";
import { getVerificationStatus } from "@/lib/verification";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = new URL(normalizedPath, businessConfig.siteUrl).toString();
  const heroImageUrl = new URL(
    businessConfig.hero.slides[0].src,
    businessConfig.siteUrl
  ).toString();

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: businessConfig.name,
      title,
      description,
      locale: "en_IN",
      images: [
        {
          url: heroImageUrl,
          width: businessConfig.hero.slides[0].width,
          height: businessConfig.hero.slides[0].height,
          alt: businessConfig.hero.slides[0].alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [heroImageUrl],
    },
  };
}

export function getServiceJsonLd(options: {
  name: string;
  description: string;
  urlPath: string;
  areaServed: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: options.name,
    description: options.description,
    url: new URL(options.urlPath, businessConfig.siteUrl).toString(),
    areaServed: options.areaServed,
    provider: {
      "@type": "TravelAgency",
      name: businessConfig.name,
      telephone: businessConfig.contact.phone.e164,
      address: {
        "@type": "PostalAddress",
        streetAddress: businessConfig.contact.address.street,
        addressLocality: businessConfig.contact.address.city,
        addressRegion: businessConfig.contact.address.state,
        postalCode: businessConfig.contact.address.postalCode,
        addressCountry: businessConfig.contact.address.country,
      },
    },
  };
}

export function getLocalBusinessJsonLd(): Record<string, unknown> {
  const status = getVerificationStatus();
  const verifiedServices = getVerifiedServices();

  const confirmedLocalities = businessConfig.serviceAreas.nearbyLocationsToConfirm
    .filter((loc) => loc.confirmed)
    .map((loc) => `${loc.name}, Bengaluru`);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: businessConfig.name,
    description: businessConfig.hero.description,
    url: businessConfig.siteUrl,
    foundingDate: "2018-01-01",
    areaServed: [
      ...businessConfig.serviceAreas.confirmedAreas,
      ...confirmedLocalities,
    ],
    logo: new URL("/images/logo.webp", businessConfig.siteUrl).toString(),
    image: new URL(
      businessConfig.hero.slides[0].src,
      businessConfig.siteUrl
    ).toString(),
  };

  if (status.hasPhone) {
    schema.telephone = businessConfig.contact.phone.e164;
    const phones: string[] = [businessConfig.contact.phone.e164];
    if (status.hasSecondaryPhone) {
      phones.push(businessConfig.contact.secondaryPhone.e164);
    }
    schema.contactPoint = phones.map((tel) => ({
      "@type": "ContactPoint",
      telephone: tel,
      contactType: "customer service",
      areaServed: "IN",
    }));
  }

  if (status.hasEmail) {
    schema.email = businessConfig.contact.email.address;
  }

  if (status.hasAddress) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: businessConfig.contact.address.street,
      addressLocality: businessConfig.contact.address.city,
      addressRegion: businessConfig.contact.address.state,
      postalCode: businessConfig.contact.address.postalCode,
      addressCountry: businessConfig.contact.address.country,
    };
  }

  if (status.hasMapsDirections) {
    schema.hasMap = businessConfig.contact.googleMaps.directionsUrl;
  }

  if (
    businessConfig.contact.googleBusinessProfile.verified &&
    businessConfig.contact.googleBusinessProfile.rating !== null &&
    businessConfig.contact.googleBusinessProfile.reviewCount !== null
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: businessConfig.contact.googleBusinessProfile.rating,
      reviewCount: businessConfig.contact.googleBusinessProfile.reviewCount,
    };
  }

  if (status.verifiedSocialLinks.length > 0) {
    schema.sameAs = status.verifiedSocialLinks.map((link) => link.url);
  }

  if (verifiedServices.length > 0) {
    schema.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: `${businessConfig.name} Bengaluru & All India Travel Services`,
      itemListElement: verifiedServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          areaServed: businessConfig.primaryServiceArea,
        },
      })),
    };
  }

  return schema;
}
