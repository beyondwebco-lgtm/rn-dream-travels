export type ServiceIconName =
  | "car"
  | "plane"
  | "train"
  | "route"
  | "users"
  | "bus"
  | "compass"
  | "map"
  | "palmtree"
  | "globe";

export interface TravelService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  imageSrc: string;
  imageAlt: string;
  icon: ServiceIconName;
  tripTypePreset: string;
  destinationPreset?: string;
  detailHref?: string;
}

export const travelServices: TravelService[] = [
  {
    id: "bengaluru-local-travel",
    slug: "bengaluru-local-travel",
    title: "Bengaluru Local Travel",
    shortDescription:
      "Convenient transportation for local journeys, shopping, personal appointments, business visits and city travel across Bengaluru.",
    imageSrc: "/images/services/bengaluru-local.webp",
    imageAlt: "Bengaluru local travel highway and city commute view",
    icon: "car",
    tripTypePreset: "Local Travel",
    destinationPreset: "Bengaluru Local",
  },
  {
    id: "airport-pickup-and-drop",
    slug: "airport-pickup-and-drop",
    title: "Airport Pickup & Drop",
    shortDescription:
      "Comfortable pickup and drop services for Kempegowda International Airport, Bengaluru with vehicle options for every group size.",
    imageSrc: "/images/services/airport-kia.webp",
    imageAlt:
      "Modern Kempegowda International Airport Bengaluru terminal pickup roadway at dusk",
    icon: "plane",
    tripTypePreset: "Airport Pickup",
    destinationPreset: "Bengaluru Local",
    detailHref: "/airport-transfers/",
  },
  {
    id: "railway-station-pickup-and-drop",
    slug: "railway-station-pickup-and-drop",
    title: "Railway Station Pickup & Drop",
    shortDescription:
      "Convenient railway station transfers for individuals, families, and groups travelling to and from Bengaluru.",
    imageSrc: "/images/services/railway-bengaluru.webp",
    imageAlt:
      "Clean railway station terminal pickup bay in Bengaluru during morning light",
    icon: "train",
    tripTypePreset: "Railway Station Pickup",
    destinationPreset: "Bengaluru Local",
    detailHref: "/railway-station-transfers/",
  },
  {
    id: "outstation-cab-services",
    slug: "outstation-cab-services",
    title: "Outstation Cab Services",
    shortDescription:
      "One-way outstation drops, round-trip weekend getaways, and multi-day highway rides from Bengaluru across Karnataka and South India.",
    imageSrc: "/images/hero-bengaluru-suv.webp",
    imageAlt:
      "Toyota Innova Crysta cruising on a highway for outstation cab travel",
    icon: "route",
    tripTypePreset: "Round Trip",
    detailHref: "/services/outstation-travel/",
  },
  {
    id: "family-vacation-trips",
    slug: "family-vacation-trips",
    title: "Family Vacation Trips",
    shortDescription:
      "Spacious Toyota Innova, Innova Crysta, and sedan options tailored for relaxed family holidays and weekend escapes.",
    imageSrc: "/images/destinations/ooty.webp",
    imageAlt: "Scenic South Indian green tea valley road for family vacations",
    icon: "users",
    tripTypePreset: "Multi-Day Tour",
    destinationPreset: "Ooty",
  },
  {
    id: "group-tours",
    slug: "group-tours",
    title: "Group Tours",
    shortDescription:
      "Coordinated group tours using 12+1 & 16+1 Tempo Travellers, 21+1 & 27+1 SML luxury mini buses, and 40 & 50-seater buses.",
    imageSrc: "/images/hero-group-coach.webp",
    imageAlt:
      "Tempo Traveller and luxury passenger coach driving along a Karnataka highway",
    icon: "bus",
    tripTypePreset: "Multi-Day Tour",
  },
  {
    id: "tourist-transportation",
    slug: "tourist-transportation",
    title: "Tourist Transportation",
    shortDescription:
      "Customized tourist transport enquiries to heritage landmarks, hill stations, coastal towns, and pilgrimage destinations.",
    imageSrc: "/images/destinations/mysore.webp",
    imageAlt: "Scenic travel route for tourist transportation enquiries",
    icon: "compass",
    tripTypePreset: "Customized Trip",
    detailHref: "/destinations/",
  },
  {
    id: "karnataka-travel-services",
    slug: "karnataka-travel-services",
    title: "Karnataka Travel Services",
    shortDescription:
      "Explore Mysore, Coorg, Hampi, Chikmagalur, Gokarna, Udupi, Mangaluru, Murudeshwar, Dharmasthala, Jog Falls, and more.",
    imageSrc: "/images/destinations/karnataka.webp",
    imageAlt: "Tour coach and Tempo Traveller on a palm-lined Karnataka road",
    icon: "map",
    tripTypePreset: "Multi-Day Tour",
    destinationPreset: "Karnataka Tour",
    detailHref: "/destinations/karnataka/",
  },
  {
    id: "south-india-tours",
    slug: "south-india-tours",
    title: "South India Tours",
    shortDescription:
      "Seamless interstate South India travel enquiries covering Tamil Nadu (Ooty, Kodaikanal), Kerala, and Karnataka destinations.",
    imageSrc: "/images/destinations/kerala.webp",
    imageAlt: "Misty emerald coastline and hills representing South India tours",
    icon: "palmtree",
    tripTypePreset: "Multi-Day Tour",
    destinationPreset: "Kerala",
    detailHref: "/destinations/",
  },
  {
    id: "all-india-travel-services",
    slug: "all-india-travel-services",
    title: "All India Travel Services",
    shortDescription:
      "Customized interstate and long-distance transportation enquiries across India for individuals, families, corporate groups, and large groups.",
    imageSrc: "/images/destinations/all-india.webp",
    imageAlt: "Modern highway travel representing all-India transportation",
    icon: "globe",
    tripTypePreset: "Customized Trip",
    destinationPreset: "All India Travel",
    detailHref: "/services/all-india-travel/",
  },
];

export const railwayStationsToConfirm = [
  { name: "KSR Bengaluru City Railway Station", confirmed: false },
  { name: "Yesvantpur Junction", confirmed: false },
  { name: "Bengaluru Cantonment Railway Station", confirmed: false },
  { name: "Sir M. Visvesvaraya Terminal", confirmed: false },
  { name: "Krishnarajapuram Railway Station", confirmed: false },
] as const;

export function getVerifiedServices(): TravelService[] {
  return travelServices;
}
