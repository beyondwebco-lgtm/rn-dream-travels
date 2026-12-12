export const GALLERY_CATEGORIES = [
  "Sedans",
  "SUVs & MPVs",
  "Tempo Travellers",
  "Luxury Buses",
  "Vehicle Interiors",
  "Fleet Lineup",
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
    id: "gal-fleet-lineup",
    title: "Multi-Vehicle Fleet Lineup (SUVs, MPVs & Sedans)",
    category: "Fleet Lineup",
    imageSrc: "/images/gallery/fleet-lineup.webp",
    imageAlt:
      "Row of commercial white Toyota Innova Hycross, Ertiga, and sedan vehicles parked in Bengaluru",
    width: 1024,
    height: 590,
    photoType: "Actual Fleet Photo",
  },
  {
    id: "gal-fleet-sedan-dzire",
    title: "Maruti Suzuki Sedan (KA 51 AM 4983)",
    category: "Sedans",
    imageSrc: "/images/gallery/fleet-sedan-dzire.webp",
    imageAlt:
      "White Maruti Suzuki commercial sedan with luggage carrier (KA 51 AM 4983)",
    width: 1024,
    height: 1024,
    photoType: "Actual Fleet Photo",
  },
  {
    id: "gal-fleet-mpv-ertiga",
    title: "Family & Group MPV (KA 01 AT 4097)",
    category: "SUVs & MPVs",
    imageSrc: "/images/gallery/fleet-mpv-ertiga.webp",
    imageAlt: "White commercial Maruti Suzuki Ertiga MPV (KA 01 AT 4097)",
    width: 1024,
    height: 959,
    photoType: "Actual Fleet Photo",
  },
  {
    id: "gal-fleet-tempo-traveller",
    title: "Force Tempo Traveller (KA 01 AD 9324)",
    category: "Tempo Travellers",
    imageSrc: "/images/gallery/fleet-tempo-traveller.webp",
    imageAlt:
      "Front view of white Force Tempo Traveller passenger van (KA 01 AD 9324)",
    width: 872,
    height: 1024,
    photoType: "Actual Fleet Photo",
  },
  {
    id: "gal-fleet-luxury-bus-1",
    title: "Luxury Passenger Coach (KA 51 AA 2004)",
    category: "Luxury Buses",
    imageSrc: "/images/gallery/fleet-luxury-bus-1.webp",
    imageAlt:
      "Front view of white luxury passenger tourist bus (KA 51 AA 2004)",
    width: 846,
    height: 1024,
    photoType: "Actual Fleet Photo",
  },
  {
    id: "gal-fleet-luxury-bus-2",
    title: "Group Tour Coach Bus (KA 51 C 6999)",
    category: "Luxury Buses",
    imageSrc: "/images/gallery/fleet-luxury-bus-2.webp",
    imageAlt:
      "Exterior view of white luxury tour coach bus (KA 51 C 6999)",
    width: 465,
    height: 881,
    photoType: "Actual Fleet Photo",
  },
  {
    id: "gal-fleet-bus-interiors",
    title: "Luxury Coach Exterior & Interior Lighting",
    category: "Vehicle Interiors",
    imageSrc: "/images/gallery/fleet-bus-interior-collage.webp",
    imageAlt:
      "Luxury coach bus seating interior, ambient cabin lighting, and exterior views",
    width: 970,
    height: 1024,
    photoType: "Actual Fleet Photo",
  },
];

export function getVerifiedGalleryItems(): GalleryItem[] {
  return galleryItems;
}
