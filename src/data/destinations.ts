export const DESTINATION_OPTIONS = [
  "Bengaluru Local",
  "Mysore",
  "Coorg",
  "Ooty",
  "Kerala",
  "Kodaikanal",
  "Karnataka Tour",
  "All India Travel",
  "Other Destination",
] as const;

export type DestinationBookingOption = (typeof DESTINATION_OPTIONS)[number];

export interface DestinationFaq {
  question: string;
  answer: string;
}

export interface DestinationGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  state: string;
  href: string;
  bookingValue: DestinationBookingOption;
  shortDescription: string;
  overviewParagraphs: string[];
  attractionsLabel: string;
  attractions: string[];
  heroImage: {
    src: string;
    alt: string;
  };
  galleryImages: DestinationGalleryPhoto[];
  faqs: DestinationFaq[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface VehicleRecommendationGroup {
  id: string;
  title: string;
  subtitle: string;
  vehicleIds: string[];
}

export const VEHICLE_RECOMMENDATION_GROUPS: VehicleRecommendationGroup[] = [
  {
    id: "individual-small-family",
    title: "Individual & Small Family Trips",
    subtitle: "Efficient 4+1 sedans for couples, solo flyers, and small families",
    vehicleIds: ["swift-dzire", "toyota-etios-sedan"],
  },
  {
    id: "family-small-group",
    title: "Family & Small Group Trips",
    subtitle: "Spacious 6+1 and 7+1 SUVs suited for highway comfort",
    vehicleIds: [
      "maruti-suzuki-ertiga",
      "toyota-innova",
      "toyota-innova-crysta-6",
      "toyota-innova-crysta-7",
    ],
  },
  {
    id: "medium-group",
    title: "Medium Group Trips",
    subtitle: "12+1 and 16+1 Tempo Travellers for group road journeys",
    vehicleIds: ["tempo-traveller-12", "tempo-traveller-16"],
  },
  {
    id: "large-group",
    title: "Large Group Trips",
    subtitle: "21+1 & 27+1 SML luxury mini buses and 40/50-seater coaches",
    vehicleIds: [
      "sml-ultra-luxury-21",
      "sml-ultra-luxury-27",
      "40-seater-bus",
      "50-seater-bus",
    ],
  },
];

export const destinationCategories: DestinationItem[] = [
  {
    id: "mysore",
    slug: "mysore",
    name: "Mysore",
    state: "Karnataka",
    href: "/destinations/mysore/",
    bookingValue: "Mysore",
    shortDescription:
      "Explore royal palaces, historic landmarks, beautiful gardens and cultural attractions.",
    overviewParagraphs: [
      "Mysore is one of Karnataka's most celebrated heritage cities, loved by families, weekend travellers, and cultural visitors departing from Bengaluru.",
      "With R N Dream Travels, you can enquire for one-way drops, round-trip weekend outings, or multi-day heritage itineraries using sedans, Toyota Innova / Innova Crysta SUVs, Tempo Travellers, or large passenger buses.",
    ],
    attractionsLabel: "Popular attractions",
    attractions: [
      "Mysore Palace",
      "Chamundi Hills",
      "Brindavan Gardens",
      "Mysore Zoo",
      "St. Philomena's Church",
    ],
    heroImage: {
      src: "/images/destinations/mysore.webp",
      alt: "Scenic heritage avenue and Karnataka highway route toward Mysore",
    },
    galleryImages: [
      {
        src: "/images/destinations/mysore.webp",
        alt: "Scenic highway approach for Bangalore to Mysore outstation journeys",
        caption: "Bengaluru to Mysore Outstation Corridor",
      },
      {
        src: "/images/hero-bengaluru-suv.webp",
        alt: "Toyota Innova Crysta cruising on highway for family Mysore travel",
        caption: "Family SUV Option — Toyota Innova Crysta",
      },
      {
        src: "/images/hero-group-coach.webp",
        alt: "Luxury coach and Tempo Traveller for group tours to Mysore",
        caption: "Group Coach & Tempo Traveller Travel",
      },
    ],
    faqs: [
      {
        question: "Which vehicles are available for Bangalore to Mysore trips?",
        answer:
          "You can enquire for 4+1 sedans (Swift Dzire, Toyota Etios), 6+1 & 7+1 SUVs (Toyota Innova, Toyota Innova Crysta), 12+1 & 16+1 Tempo Travellers, SML Ultra Luxury Buses (21+1 & 27+1), and 40/50-seater buses.",
      },
      {
        question: "Can I book a one-way or round-trip cab enquiry to Mysore?",
        answer:
          "Yes. Use our enquiry form to choose One-Way Outstation, Round Trip, or Multi-Day Tour and our Bengaluru team will confirm availability and share a tailored quotation.",
      },
      {
        question: "Are the listed Mysore attractions included automatically?",
        answer:
          "All listed attractions are suggested sightseeing options. Exact sightseeing stops and itinerary schedules are confirmed directly with our team when finalizing your booking.",
      },
    ],
    seoTitle: "Bangalore to Mysore Cab & Group Travel Service",
    seoDescription:
      "Enquire for Bangalore to Mysore cab services, Toyota Innova Crysta, Tempo Travellers, and luxury buses with R N Dream Travels for family and group trips.",
    keywords: [
      "Bangalore to Mysore cab service",
      "Mysore family trip vehicle rental",
      "Bangalore to Mysore Tempo Traveller",
      "Bangalore outstation cab service",
    ],
  },
  {
    id: "coorg",
    slug: "coorg",
    name: "Coorg",
    state: "Karnataka",
    href: "/destinations/coorg/",
    bookingValue: "Coorg",
    shortDescription:
      "Experience scenic coffee plantations, mist-covered hills, waterfalls and peaceful natural surroundings.",
    overviewParagraphs: [
      "Known for its lush Western Ghats greenery, misty valleys, and sprawling coffee estates, Coorg (Kodagu) is a favourite hill getaway from Bengaluru.",
      "R N Dream Travels arranges comfortable passenger vehicle enquiries suited for winding hill roads, whether you are travelling as a couple, a family, or a large group.",
    ],
    attractionsLabel: "Popular attractions",
    attractions: [
      "Abbey Falls",
      "Raja's Seat",
      "Dubare Elephant Camp",
      "Mandalpatti",
      "Talakaveri",
    ],
    heroImage: {
      src: "/images/destinations/coorg.webp",
      alt: "Misty forested Western Ghats road and green hills representing Coorg travel",
    },
    galleryImages: [
      {
        src: "/images/destinations/coorg.webp",
        alt: "Misty green hills and winding road in Coorg Karnataka",
        caption: "Misty Hill Routes to Coorg",
      },
      {
        src: "/images/gallery/karnataka-highway.webp",
        alt: "Golden hour winding hill plantation road in Karnataka",
        caption: "Morning Mountain Drive Views",
      },
      {
        src: "/images/hero-bengaluru-suv.webp",
        alt: "Toyota Innova Crysta for comfortable Coorg hill journeys",
        caption: "SUV Travel for Hill Getaways",
      },
    ],
    faqs: [
      {
        question: "Which vehicles are recommended for Bangalore to Coorg travel?",
        answer:
          "Sedans work well for couples and small families, while Toyota Innova, Toyota Innova Crysta, and 12+1 / 16+1 Tempo Travellers are popular choices for families and groups.",
      },
      {
        question: "Can we combine Mysore and Coorg in one multi-day enquiry?",
        answer:
          "Yes. Select Multi-Day Tour or Customized Trip in our enquiry form and mention both destinations in the additional requirements field.",
      },
      {
        question: "How do I receive a quotation for a Coorg trip?",
        answer:
          "Submit your departure date, return date, pickup point, and passenger count in the form below or call +91 9632412045 directly for availability and pricing.",
      },
    ],
    seoTitle: "Bangalore to Coorg Cab Service & Hill Station Travel",
    seoDescription:
      "Plan Bangalore to Coorg cab, Innova Crysta, and Tempo Traveller enquiries with R N Dream Travels. Comfortable family and group hill transportation.",
    keywords: [
      "Bangalore to Coorg cab service",
      "Bangalore to Coorg Innova Crysta",
      "Tempo Traveller rental for outstation trips",
      "Coorg group transportation Bangalore",
    ],
  },
  {
    id: "ooty",
    slug: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    href: "/destinations/ooty/",
    bookingValue: "Ooty",
    shortDescription:
      "Discover beautiful hill stations, tea gardens, scenic mountain roads and pleasant weather.",
    overviewParagraphs: [
      "Nestled in the Nilgiri Hills of Tamil Nadu, Ooty welcomes travellers with cool mountain air, emerald tea gardens, botanical spaces, and scenic ghat roads.",
      "R N Dream Travels supports interstate outstation enquiries from Bengaluru to Ooty for families, vacationers, and group tours across all 12 vehicle options.",
    ],
    attractionsLabel: "Popular attractions",
    attractions: [
      "Ooty Lake",
      "Botanical Garden",
      "Doddabetta Peak",
      "Tea Gardens",
      "Coonoor",
    ],
    heroImage: {
      src: "/images/destinations/ooty.webp",
      alt: "Lush green Nilgiri tea plantations and winding mountain road at sunrise near Ooty",
    },
    galleryImages: [
      {
        src: "/images/destinations/ooty.webp",
        alt: "Green tea estates and winding hill road to Ooty",
        caption: "Nilgiri Tea Estates & Ghat Roads",
      },
      {
        src: "/images/destinations/coorg.webp",
        alt: "Misty mountain valley scenery on South India hill routes",
        caption: "Scenic Mountain Horizon",
      },
      {
        src: "/images/hero-group-coach.webp",
        alt: "Tempo Traveller and tour bus for Ooty group outings",
        caption: "Group Tour Vehicle Options",
      },
    ],
    faqs: [
      {
        question: "Does R N Dream Travels handle interstate Bangalore to Ooty trips?",
        answer:
          "Yes, we accept interstate outstation enquiries from Bengaluru to Ooty and Coonoor for sedans, SUVs, Tempo Travellers, and buses.",
      },
      {
        question: "Can large school, college, or corporate groups travel to Ooty?",
        answer:
          "Yes, you can enquire for 12+1 & 16+1 Tempo Travellers, 21+1 & 27+1 SML Ultra Luxury Buses, or 40/50-seater coaches depending on route suitability confirmed by our team.",
      },
      {
        question: "Do you offer fixed Ooty package prices online?",
        answer:
          "No. Because route distance, dates, and vehicle preferences vary, quotations are prepared individually after you submit your trip enquiry.",
      },
    ],
    seoTitle: "Bangalore to Ooty Taxi & Outstation Travel Service",
    seoDescription:
      "Book Bangalore to Ooty taxi, Toyota Innova, and Tempo Traveller enquiries with R N Dream Travels for family holidays and South India hill tours.",
    keywords: [
      "Bangalore to Ooty taxi service",
      "Ooty family trip from Bangalore",
      "South India tour transportation",
      "Family trip vehicle rental Bangalore",
    ],
  },
  {
    id: "kerala",
    slug: "kerala",
    name: "Kerala",
    state: "Kerala",
    href: "/destinations/kerala/",
    bookingValue: "Kerala",
    shortDescription:
      "Experience God's Own Country with beautiful backwaters, beaches, hill stations and lush green landscapes.",
    overviewParagraphs: [
      "From misty tea hills in Munnar and wildlife reserves in Thekkady to tranquil backwaters in Alleppey and coastal charm in Kochi and Kovalam, Kerala offers unforgettable multi-day road journeys.",
      "R N Dream Travels arranges customized interstate and multi-city vehicle enquiries from Bengaluru across Kerala for families and tour groups.",
    ],
    attractionsLabel: "Popular destinations",
    attractions: [
      "Munnar",
      "Alleppey",
      "Kochi",
      "Thekkady",
      "Wayanad",
      "Kovalam",
    ],
    heroImage: {
      src: "/images/destinations/kerala.webp",
      alt: "Lush green coastal hills and misty ocean shoreline representing Kerala travel",
    },
    galleryImages: [
      {
        src: "/images/destinations/kerala.webp",
        alt: "Scenic coastal road and misty emerald shoreline in South India",
        caption: "Coastal & Backwater Travel Routes",
      },
      {
        src: "/images/destinations/ooty.webp",
        alt: "Green tea plantations reminiscent of Munnar and Wayanad hills",
        caption: "Munnar & Wayanad Hill Estates",
      },
      {
        src: "/images/hero-bengaluru-suv.webp",
        alt: "Toyota Innova Crysta suited for long interstate Kerala journeys",
        caption: "Long-Distance Family SUV Comfort",
      },
    ],
    faqs: [
      {
        question: "Can we plan a multi-city Kerala tour starting from Bengaluru?",
        answer:
          "Yes. Select Kerala as your destination and Multi-Day Tour or Customized Trip as the trip type, and list places such as Munnar, Alleppey, Kochi, or Wayanad in your notes.",
      },
      {
        question: "Which vehicles are ideal for multi-day Kerala family vacations?",
        answer:
          "Toyota Innova (7+1) and Toyota Innova Crysta (6+1 / 7+1) are preferred for families, while 12+1 / 16+1 Tempo Travellers and SML luxury mini buses suit larger groups.",
      },
      {
        question: "Are hotel stays included with Kerala transportation enquiries?",
        answer:
          "R N Dream Travels specializes in passenger transportation enquiries. Any custom itinerary requirements are discussed directly with our team.",
      },
    ],
    seoTitle: "Bangalore to Kerala Travel & Outstation Cab Service",
    seoDescription:
      "Enquire for Bangalore to Kerala travel services covering Munnar, Alleppey, Kochi, Wayanad, and Thekkady with sedans, Innova Crysta, Tempo Travellers, and buses.",
    keywords: [
      "Bangalore to Kerala travel service",
      "Kerala tour cab from Bangalore",
      "South India tour transportation",
      "Tempo Traveller rental for outstation trips",
    ],
  },
  {
    id: "kodaikanal",
    slug: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    href: "/destinations/kodaikanal/",
    bookingValue: "Kodaikanal",
    shortDescription:
      "Enjoy peaceful lakes, misty mountains, scenic viewpoints and beautiful natural attractions.",
    overviewParagraphs: [
      "Perched in the Palani Hills of Tamil Nadu, Kodaikanal offers mist-kissed cliffs, pine-lined walks, tranquil lakes, and panoramic mountain viewpoints.",
      "Submit a customized outstation enquiry with R N Dream Travels for comfortable highway and hill transportation from Bengaluru to Kodaikanal.",
    ],
    attractionsLabel: "Popular attractions",
    attractions: [
      "Kodaikanal Lake",
      "Coaker's Walk",
      "Pillar Rocks",
      "Bryant Park",
      "Silver Cascade Falls",
    ],
    heroImage: {
      src: "/images/destinations/kodaikanal.webp",
      alt: "Winding misty mountain road at twilight representing Kodaikanal hill travel",
    },
    galleryImages: [
      {
        src: "/images/destinations/kodaikanal.webp",
        alt: "Misty mountain expressway at dusk for Kodaikanal hill tours",
        caption: "Scenic Mountain Drive to Kodaikanal",
      },
      {
        src: "/images/destinations/ooty.webp",
        alt: "Lush green South Indian hill valley at sunrise",
        caption: "Cool Hill Station Morning Views",
      },
      {
        src: "/images/hero-group-coach.webp",
        alt: "Group coach and Tempo Traveller for Kodaikanal holidays",
        caption: "Family & Group Transportation",
      },
    ],
    faqs: [
      {
        question: "Can I book a round-trip cab enquiry from Bengaluru to Kodaikanal?",
        answer:
          "Yes. Choose Kodaikanal in the destination dropdown along with your departure and return dates so our team can confirm vehicle availability.",
      },
      {
        question: "What group sizes can R N Dream Travels accommodate for Kodaikanal?",
        answer:
          "We accommodate solo/couple trips in 4+1 sedans, families in 6+1 or 7+1 SUVs, and group tours in Tempo Travellers and luxury mini buses.",
      },
      {
        question: "How quickly do I get trip details after submitting an enquiry?",
        answer:
          "You can send your structured enquiry or call +91 9632412045 directly to speak with our Bengaluru team for prompt confirmation.",
      },
    ],
    seoTitle: "Bangalore to Kodaikanal Cab & Tour Transportation",
    seoDescription:
      "Request Bangalore to Kodaikanal cab, Innova Crysta, and Tempo Traveller enquiries with R N Dream Travels for relaxing family and group hill holidays.",
    keywords: [
      "Bangalore to Kodaikanal cab service",
      "Kodaikanal outstation cab Bangalore",
      "Family trip vehicle rental Bangalore",
      "South India tour transportation",
    ],
  },
  {
    id: "karnataka",
    slug: "karnataka",
    name: "Karnataka Tours",
    state: "Karnataka",
    href: "/destinations/karnataka/",
    bookingValue: "Karnataka Tour",
    shortDescription:
      "Explore Karnataka's heritage, temples, beaches, waterfalls and scenic destinations.",
    overviewParagraphs: [
      "From ancient stone heritage in Hampi and Badami to coastal beaches in Gokarna and Udupi, sacred temple circuits in Dharmasthala and Murudeshwar, and lush coffee hills in Chikmagalur and Sakleshpur, Karnataka offers extraordinary variety.",
      "Headquartered in Jigani, Bengaluru since 2018, R N Dream Travels supports tailored one-way, round-trip, pilgrimage, and multi-day Karnataka tour enquiries for individuals and large groups.",
    ],
    attractionsLabel: "Popular destinations",
    attractions: [
      "Hampi",
      "Chikmagalur",
      "Gokarna",
      "Udupi",
      "Mangaluru",
      "Murudeshwar",
      "Dharmasthala",
      "Jog Falls",
      "Badami",
      "Sakleshpur",
    ],
    heroImage: {
      src: "/images/destinations/karnataka.webp",
      alt: "Luxury tour coach and Tempo Traveller travelling on a palm-lined Karnataka highway at sunrise",
    },
    galleryImages: [
      {
        src: "/images/destinations/karnataka.webp",
        alt: "Karnataka highway journey with luxury coach and Tempo Traveller",
        caption: "Karnataka Highway & Group Tours",
      },
      {
        src: "/images/gallery/karnataka-highway.webp",
        alt: "Misty green hill plantations in Karnataka at sunrise",
        caption: "Chikmagalur & Sakleshpur Landscapes",
      },
      {
        src: "/images/destinations/kerala.webp",
        alt: "Scenic coastal roadway reflecting Karnataka coastal routes",
        caption: "Coastal Karnataka Routes",
      },
    ],
    faqs: [
      {
        question: "Can we plan custom multi-destination Karnataka itineraries?",
        answer:
          "Yes. Whether you are visiting Chikmagalur and Sakleshpur, planning a temple circuit to Udupi, Dharmasthala, and Murudeshwar, or exploring Hampi and Badami, share your route in the enquiry form.",
      },
      {
        question: "Do you provide 40-seater and 50-seater buses for Karnataka group tours?",
        answer:
          "Yes. In addition to sedans, SUVs, and Tempo Travellers, our fleet includes 21+1 & 27+1 SML Ultra Luxury Buses as well as 40-Seater and 50-Seater coaches.",
      },
      {
        question: "Are attractions and sightseeing schedules customizable?",
        answer:
          "All listed Karnataka destinations are suggested options; exact routes, stops, and schedules are confirmed directly with our team.",
      },
    ],
    seoTitle: "Karnataka Tour Transportation & Group Bus Rental",
    seoDescription:
      "Enquire for Karnataka tour transportation from Bengaluru to Hampi, Chikmagalur, Gokarna, Udupi, Mangaluru, Murudeshwar, Dharmasthala, Jog Falls, Badami, and Sakleshpur.",
    keywords: [
      "Karnataka tour transportation",
      "Bangalore outstation cab service",
      "Luxury bus rental for group tours",
      "Tempo Traveller rental Bangalore",
    ],
  },
  {
    id: "all-india",
    slug: "all-india",
    name: "All India Travel Services",
    state: "Across India",
    href: "/services/all-india-travel/",
    bookingValue: "All India Travel",
    shortDescription:
      "Customized long-distance transportation enquiries across India for individuals, families, corporate groups and large passenger groups.",
    overviewParagraphs: [
      "Planning an interstate family pilgrimage, a multi-city South India circuit, a corporate group tour, or a long-distance journey originating from Bengaluru?",
      "R N Dream Travels coordinates customized all-India passenger transportation enquiries across sedans, SUVs, Tempo Travellers, SML luxury mini buses, and 40/50-seater coaches.",
    ],
    attractionsLabel: "Travel highlights",
    attractions: [
      "Interstate Travel",
      "Customized Travel Itineraries",
      "Family Vacations",
      "Pilgrimage Trips",
      "Group Tours",
      "Long-Distance Transportation",
      "Multi-City Travel",
    ],
    heroImage: {
      src: "/images/destinations/all-india.webp",
      alt: "Toyota Innova Crysta driving along a modern Indian elevated highway at dusk",
    },
    galleryImages: [
      {
        src: "/images/destinations/all-india.webp",
        alt: "Executive SUV cruising on modern Indian highway",
        caption: "Interstate & Long-Distance Comfort",
      },
      {
        src: "/images/hero-group-coach.webp",
        alt: "Tour coach and Tempo Traveller for multi-city group tours",
        caption: "Multi-City Group Coaches",
      },
      {
        src: "/images/services/airport-kia.webp",
        alt: "Airport arrival pickup for outstation India tours",
        caption: "Airport-to-Outstation Connectivity",
      },
    ],
    faqs: [
      {
        question: "What types of All India travel enquiries do you handle?",
        answer:
          "We support interstate travel, family vacations, pilgrimage trips, corporate group tours, multi-city travel, and long-distance passenger transportation enquiries starting from Bengaluru.",
      },
      {
        question: "How do I request an interstate quotation?",
        answer:
          "Select All India Travel in our booking enquiry form, choose Customized Trip or Multi-Day Tour, and describe your cities and travel dates for a custom quotation.",
      },
      {
        question: "Are interstate permit requirements handled during booking confirmation?",
        answer:
          "Route feasibility, interstate arrangements, and quotation details are reviewed and confirmed directly with you by our Bengaluru team.",
      },
    ],
    seoTitle: "All India Cab & Group Tour Service from Bangalore",
    seoDescription:
      "Request All India travel and interstate transportation enquiries from Bengaluru with R N Dream Travels across sedans, Innova Crysta, Tempo Travellers, and 50-seater buses.",
    keywords: [
      "All India cab service from Bangalore",
      "South India tour transportation",
      "Interstate cab service Bangalore",
      "Luxury bus rental for group tours",
    ],
  },
];

export const dedicatedDestinationPages = destinationCategories.filter(
  (dest) => dest.slug !== "all-india"
);

export function getDestinationBySlug(slug: string): DestinationItem | undefined {
  return dedicatedDestinationPages.find((dest) => dest.slug === slug);
}
