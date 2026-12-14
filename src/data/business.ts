export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "award"
    | "car"
    | "map-pin"
    | "shield-check"
    | "calendar-check"
    | "users";
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
  verified: boolean;
}

export const businessConfig = {
  siteUrl: "https://rndreamtravels.com",

  /** Verified Business Identity */
  name: "R N Dream Travels",
  establishedDate: "1 January 2018",
  establishedYear: 2018,
  experienceText: "8+ years",
  businessType: "Udyam-registered Micro Enterprise",
  udyamRegistrationNumber: "UDYAM-KR-03-0663522",
  category: "Travel Agency and Passenger Transportation Services",
  primaryServiceArea: "Bengaluru, Karnataka & All-India Travel",

  hero: {
    trustBadge: "Bengaluru • Karnataka • South India • All India",
    heading: "Explore India. Travel in Comfort.",
    supportingHeading: "Your Trusted Travel Partner Since 2018",
    description:
      "From Bengaluru city rides to scenic hill stations, family vacations and nationwide journeys, R N Dream Travels offers convenient transportation with a wide range of cars, SUVs, Tempo Travellers and luxury buses.",
    slides: [
      {
        id: "bengaluru-expressway-crysta",
        src: "/images/hero-bengaluru-suv.webp",
        alt: "White Toyota Innova Crysta cruising along a modern elevated highway at twilight",
        width: 1600,
        height: 900,
      },
      {
        id: "karnataka-group-coach",
        src: "/images/hero-group-coach.webp",
        alt: "Modern Indian luxury tour coach and Tempo Traveller travelling on a scenic Karnataka highway at dawn",
        width: 1600,
        height: 900,
      },
      {
        id: "bengaluru-airport-sedan",
        src: "/images/hero-airport-sedan.webp",
        alt: "Modern Bengaluru airport terminal pickup roadway at twilight blue hour",
        width: 1600,
        height: 900,
      },
    ] satisfies HeroSlide[],
  },

  about: {
    heading: "Your Trusted Travel Partner Since 2018",
    paragraphs: [
      "R N Dream Travels is a Bengaluru-based travel agency established in 2018, offering local, outstation, South India, and nationwide passenger transportation services for individuals, families, and groups.",
      "Based in Jigani, Anekal, Bengaluru, we handle Bengaluru local travel, Kempegowda International Airport transfers, railway station pickups and drops, Karnataka tours, South India hill station getaways, and customized all-India travel enquiries.",
      "Our vehicle range includes comfortable sedans, spacious Toyota Innova & Innova Crysta SUVs, 12+1 and 16+1 Tempo Travellers, SML Ultra Luxury mini buses, and 40/50-seater passenger buses to match every journey requirement.",
    ],
    highlights: [
      { label: "Established in 2018", value: "2018", suffix: "" },
      { label: "Years of Experience", value: "8+", suffix: "Years" },
      { label: "Udyam Registered Enterprise", value: "Micro", suffix: "Enterprise" },
      { label: "Vehicle Options", value: "12", suffix: "Models" },
      { label: "Travel Coverage", value: "India", suffix: "BLR & Outstation" },
    ],
    image: {
      src: "/images/services/bengaluru-local.webp",
      alt: "Scenic highway route representing Bengaluru local and outstation journeys",
      width: 1200,
      height: 675,
    },
  },

  outstation: {
    heading: "Beyond Bengaluru. Across India.",
    description:
      "Whether you are planning a weekend getaway, a family holiday, a pilgrimage or a long-distance journey, R N Dream Travels offers transportation options tailored to your travel requirements.",
    highlights: [
      "One-Way Outstation Trips",
      "Round-Trip Transportation",
      "Multi-Day Travel",
      "Customized Tour Enquiries",
      "Interstate Transportation",
      "Small and Large Group Travel",
    ],
  },

  whyChooseUs: [
    {
      id: "since-2018",
      title: "Serving Customers Since 2018",
      description:
        "Over 8+ years of passenger transportation experience supporting local Bengaluru commuters, families, tourists, and nationwide travellers.",
      icon: "award",
    },
    {
      id: "wide-range-vehicles",
      title: "Wide Range of Vehicles",
      description:
        "12 passenger vehicle options spanning Swift Dzire and Toyota Etios sedans, Maruti Suzuki Ertiga, Innova and Innova Crysta SUVs, Tempo Travellers, SML luxury mini buses, and 40/50-seater coaches.",
      icon: "car",
    },
    {
      id: "bengaluru-to-india",
      title: "Local, South India & All-India",
      description:
        "Operated from Jigani, Anekal Taluk in Bengaluru with convenient services for city travel, airport transfers, Karnataka tours, and interstate India trips.",
      icon: "map-pin",
    },
    {
      id: "udyam-registered",
      title: "Udyam Registered Enterprise",
      description:
        "Registered Micro Enterprise (UDYAM-KR-03-0663522) providing transparent, accountable travel enquiries.",
      icon: "shield-check",
    },
    {
      id: "convenient-enquiries",
      title: "Convenient Booking Enquiries",
      description:
        "Submit your destination, travel dates, return schedule, and vehicle preference in seconds for prompt availability confirmation.",
      icon: "calendar-check",
    },
    {
      id: "individual-group",
      title: "Individual & Group Travel Options",
      description:
        "Flexible vehicle choices tailored for solo airport pickups, family vacations, pilgrimage tours, and 50-seater group excursions.",
      icon: "users",
    },
  ] satisfies WhyChooseUsItem[],

  howItWorks: [
    {
      step: "Step 1",
      title: "Select Your Vehicle",
      description:
        "Choose from 12 vehicle options—from 4+1 sedans and 7+1 SUVs to Tempo Travellers and 50-seater coaches.",
    },
    {
      step: "Step 2",
      title: "Enter Your Journey Details",
      description:
        "Share your pickup location, destination, departure & return dates, trip type, and passenger count.",
    },
    {
      step: "Step 3",
      title: "Request Availability & Quotation",
      description:
        "Send your structured enquiry via WhatsApp (once verified) or call our Bengaluru desk directly.",
    },
    {
      step: "Step 4",
      title: "Confirm Your Booking with Our Team",
      description:
        "Our team confirms vehicle availability and finalizes your tailored travel itinerary directly with you.",
    },
  ] satisfies HowItWorksStep[],

  contact: {
    phone: {
      verified: true,
      display: "+91 9632412045",
      e164: "+919632412045",
    },
    secondaryPhone: {
      verified: true,
      display: "+91 8073796704",
      e164: "+918073796704",
    },
    whatsapp: {
      /**
       * Confirmed: +91 9632412045 is WhatsApp-enabled.
       */
      verified: true,
      display: "+91 9632412045",
      numberOnly: "919632412045",
    },
    secondaryWhatsapp: {
      /**
       * Confirmed: +91 8073796704 is WhatsApp-enabled.
       */
      verified: true,
      display: "+91 8073796704",
      numberOnly: "918073796704",
    },
    email: {
      verified: false,
      address: "",
    },
    address: {
      verified: true,
      street: "No. 47, Muthurayaswamy Doddi, Jigani, Anekal Taluk",
      locality: "Jigani, Anekal Taluk",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560105",
      country: "India",
      fullText:
        "No. 47, Muthurayaswamy Doddi, Jigani, Anekal Taluk, Bengaluru, Karnataka – 560105",
    },
    operatingHours: {
      verified: false,
      summary: "",
      schedule: [] as { days: string; hours: string }[],
    },
    googleMaps: {
      directionsVerified: true,
      directionsUrl: "https://maps.app.goo.gl/5KEBQArR7tFYfhRs9?g_st=aw",
      embedVerified: true,
      embedUrl:
        "https://maps.google.com/maps?q=R+N+Dream+Travels,+No.+47,+Muthurayaswamy+Doddi,+Jigani,+Anekal+Taluk,+Bengaluru,+Karnataka+560105&t=&z=15&ie=UTF8&iwloc=&output=embed",
      latitude: null as number | null,
      longitude: null as number | null,
    },
    googleBusinessProfile: {
      verified: true,
      profileUrl: "https://g.page/r/CU99Nlo8iAVREAE/review",
      reviewsUrl: "https://g.page/r/CU99Nlo8iAVREAE/review",
      writeReviewUrl: "https://g.page/r/CU99Nlo8iAVREAE/review",
      rating: null as number | null,
      reviewCount: null as number | null,
    },
  },

  serviceAreas: {
    primaryLocation: "Jigani, Anekal, Bengaluru, Karnataka",
    confirmedAreas: [
      "Jigani",
      "Anekal",
      "Bengaluru, Karnataka",
      "Kempegowda International Airport (BLR)",
      "Karnataka Tours",
      "South India Tours",
      "All India Travel Services",
    ],
    nearbyLocationsToConfirm: [
      { name: "JP Nagar", confirmed: true },
      { name: "Jayanagar", confirmed: true },
      { name: "Electronic City", confirmed: true },
      { name: "BTM Layout", confirmed: true },
      { name: "HSR Layout", confirmed: true },
      { name: "Bellandur", confirmed: true },
      { name: "Indira Nagar", confirmed: true },
      { name: "Hebbal", confirmed: true },
      { name: "MG Road", confirmed: true },
      { name: "Bannerghatta", confirmed: true },
      { name: "Sarjapura", confirmed: true },
      { name: "Varthur", confirmed: true },
      { name: "Marathahalli", confirmed: true },
      { name: "KR Puram", confirmed: true },
      { name: "Bommasandra", confirmed: false },
      { name: "Chandapura", confirmed: false },
      { name: "Attibele", confirmed: false },
      { name: "Koramangala", confirmed: false },
    ],
  },

  socialLinks: [
    {
      platform: "instagram",
      label: "@rn_dream_travels",
      url: "https://www.instagram.com/rn_dream_travels?utm_source=qr&cnvx=MXEyNXloczlyYmhmMg==",
      verified: true,
    },
  ] as SocialLink[],

  legal: {
    lastUpdated: "2026-12-12",
    jurisdiction: "Bengaluru, Karnataka, India",
  },

  credits: {
    text: "Designed & Developed by Beyond Webco.",
  },
} as const;
