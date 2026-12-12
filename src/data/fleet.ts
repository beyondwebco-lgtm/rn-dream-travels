export const FLEET_CATEGORIES = [
  "Sedans",
  "SUVs",
  "Tempo Travellers",
  "Luxury Mini Buses",
  "Large Buses",
] as const;

export type FleetCategory = (typeof FLEET_CATEGORIES)[number];

export const TRIP_TYPES = [
  "Local Travel",
  "Airport Pickup",
  "Airport Drop",
  "Railway Station Pickup",
  "Railway Station Drop",
  "One-Way Outstation",
  "Round Trip",
  "Multi-Day Tour",
  "Customized Trip",
] as const;

export type TripType = (typeof TRIP_TYPES)[number];

export interface FleetVehicle {
  id: string;
  name: string;
  category: FleetCategory;
  seatingCapacity: string;
  shortDescription: string;
  imageSrc: string;
  imageAlt: string;
  isActualCompanyPhoto: boolean;
}

export const fleetVehicles: FleetVehicle[] = [
  {
    id: "swift-dzire",
    name: "Swift Dzire",
    category: "Sedans",
    seatingCapacity: "4+1",
    shortDescription: "Suitable for local rides and airport transfers.",
    imageSrc: "/images/fleet/swift-dzire.webp",
    imageAlt: "Swift Dzire 4+1 compact sedan in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "toyota-etios-sedan",
    name: "Toyota Etios Sedan",
    category: "Sedans",
    seatingCapacity: "4+1",
    shortDescription: "Suitable for individual and small-family travel.",
    imageSrc: "/images/fleet/toyota-etios.webp",
    imageAlt: "Toyota Etios Sedan 4+1 in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "maruti-suzuki-ertiga",
    name: "Maruti Suzuki Ertiga",
    category: "SUVs",
    seatingCapacity: "6+1",
    shortDescription: "Suitable for comfortable family trips, airport transfers and local travel.",
    imageSrc: "/images/fleet/maruti-ertiga.webp",
    imageAlt: "Maruti Suzuki Ertiga 6+1 MPV in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "toyota-innova",
    name: "Toyota Innova",
    category: "SUVs",
    seatingCapacity: "7+1",
    shortDescription: "Suitable for family and group travel.",
    imageSrc: "/images/fleet/toyota-innova.webp",
    imageAlt: "Toyota Innova 7+1 SUV MPV in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "toyota-innova-crysta-6",
    name: "Toyota Innova Crysta",
    category: "SUVs",
    seatingCapacity: "6+1",
    shortDescription: "Suitable for comfortable family and business travel.",
    imageSrc: "/images/fleet/toyota-innova-crysta.webp",
    imageAlt: "Toyota Innova Crysta 6+1 premium MPV SUV in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "toyota-innova-crysta-7",
    name: "Toyota Innova Crysta",
    category: "SUVs",
    seatingCapacity: "7+1",
    shortDescription: "Suitable for larger families and group journeys.",
    imageSrc: "/images/fleet/toyota-innova-crysta.webp",
    imageAlt: "Toyota Innova Crysta 7+1 premium MPV SUV in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "tempo-traveller-12",
    name: "Tempo Traveller",
    category: "Tempo Travellers",
    seatingCapacity: "12+1",
    shortDescription: "Suitable for small-group transportation.",
    imageSrc: "/images/fleet/tempo-traveller-12.webp",
    imageAlt: "12+1 seater Tempo Traveller passenger van in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "tempo-traveller-16",
    name: "Tempo Traveller",
    category: "Tempo Travellers",
    seatingCapacity: "16+1",
    shortDescription: "Suitable for medium-sized groups.",
    imageSrc: "/images/fleet/tempo-traveller-16.webp",
    imageAlt: "16+1 seater Tempo Traveller passenger van in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "sml-ultra-luxury-21",
    name: "SML Ultra Luxury Bus",
    category: "Luxury Mini Buses",
    seatingCapacity: "21+1",
    shortDescription: "Suitable for group transportation.",
    imageSrc: "/images/fleet/sml-luxury-bus.webp",
    imageAlt: "21+1 seater SML Ultra Luxury Bus in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "sml-ultra-luxury-27",
    name: "SML Ultra Luxury Bus",
    category: "Luxury Mini Buses",
    seatingCapacity: "27+1",
    shortDescription: "Suitable for larger group journeys.",
    imageSrc: "/images/fleet/sml-luxury-bus.webp",
    imageAlt: "27+1 seater SML Ultra Luxury Bus in clean studio view",
    isActualCompanyPhoto: false,
  },
  {
    id: "40-seater-bus",
    name: "40-Seater Bus",
    category: "Large Buses",
    seatingCapacity: "40-Seater",
    shortDescription: "Suitable for large-group transportation.",
    imageSrc: "/images/fleet/large-coach-40.webp",
    imageAlt: "40-seater Indian passenger coach bus view",
    isActualCompanyPhoto: false,
  },
  {
    id: "50-seater-bus",
    name: "50-Seater Bus",
    category: "Large Buses",
    seatingCapacity: "50-Seater",
    shortDescription: "Suitable for large passenger groups.",
    imageSrc: "/images/fleet/large-coach-50.webp",
    imageAlt: "50-seater Indian luxury highway passenger bus view",
    isActualCompanyPhoto: false,
  },
];

export function getVerifiedFleet(): FleetVehicle[] {
  return fleetVehicles;
}
