export const GALLERY_CATEGORIES = [
  "Sedans",
  "SUVs",
  "Tempo Travellers",
  "Luxury Buses",
  "Vehicle Interiors",
  "Airport Transportation",
  "Group Travel",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  photoType: "Representative Model" | "Actual Fleet Photo";
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-swift-dzire",
    title: "Swift Dzire (4+1 Sedan)",
    category: "Sedans",
    imageSrc: "/images/fleet/swift-dzire.webp",
    imageAlt: "Representative model view of Swift Dzire 4+1 sedan",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-toyota-etios",
    title: "Toyota Etios Sedan (4+1)",
    category: "Sedans",
    imageSrc: "/images/fleet/toyota-etios.webp",
    imageAlt: "Representative model view of Toyota Etios 4+1 sedan",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-innova-crysta",
    title: "Toyota Innova Crysta (6+1 / 7+1)",
    category: "SUVs",
    imageSrc: "/images/fleet/toyota-innova-crysta.webp",
    imageAlt: "Representative model view of Toyota Innova Crysta MPV SUV",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-innova",
    title: "Toyota Innova (7+1)",
    category: "SUVs",
    imageSrc: "/images/fleet/toyota-innova.webp",
    imageAlt: "Representative model view of Toyota Innova 7+1 SUV",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-tempo-12",
    title: "Tempo Traveller (12+1)",
    category: "Tempo Travellers",
    imageSrc: "/images/fleet/tempo-traveller-12.webp",
    imageAlt: "Representative model view of 12+1 Tempo Traveller",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-tempo-16",
    title: "Tempo Traveller (16+1)",
    category: "Tempo Travellers",
    imageSrc: "/images/fleet/tempo-traveller-16.webp",
    imageAlt: "Representative model view of 16+1 Tempo Traveller",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-sml-bus",
    title: "SML Ultra Luxury Bus (21+1 / 27+1)",
    category: "Luxury Buses",
    imageSrc: "/images/fleet/sml-luxury-bus.webp",
    imageAlt: "Representative model view of SML Ultra Luxury Mini Bus",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-large-bus",
    title: "40-Seater & 50-Seater Coach",
    category: "Luxury Buses",
    imageSrc: "/images/fleet/large-coach-50.webp",
    imageAlt: "Representative model view of 50-seater luxury passenger coach bus",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-karnataka-highway",
    title: "Scenic Karnataka Highway Journeys",
    category: "Group Travel",
    imageSrc: "/images/gallery/karnataka-highway.webp",
    imageAlt: "Scenic hill highway in Karnataka at golden sunrise",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-airport",
    title: "Kempegowda International Airport Transfers",
    category: "Airport Transportation",
    imageSrc: "/images/services/airport-kia.webp",
    imageAlt: "Kempegowda International Airport Bengaluru terminal transfer lane",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
  {
    id: "gal-group-travel",
    title: "Karnataka Group Highway Journeys",
    category: "Group Travel",
    imageSrc: "/images/hero-group-coach.webp",
    imageAlt: "Group travel coach and Tempo Traveller on a Karnataka highway",
    width: 1200,
    height: 675,
    photoType: "Representative Model",
  },
];

export function getVerifiedGalleryItems(): GalleryItem[] {
  return galleryItems;
}
