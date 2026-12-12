export const founderData = {
  name: "RAMU N",
  designation: "Founder & Proprietor",
  company: "R N Dream Travels",
  establishedYear: 2018,
  experience: "8+ years",
  location: "Jigani, Anekal, Bengaluru, Karnataka",
  serviceCoverage: "All India",

  sectionEyebrow: "Meet Our Founder",
  sectionHeading: "The Vision Behind R N Dream Travels",

  portrait: {
    /**
     * Save the client's original WebP photograph to public/images/founder/ramu-n.webp
     * and set photoAvailable: true. Do not use an AI-generated portrait.
     */
    photoAvailable: false,
    src: "/images/founder/ramu-n.webp",
    alt: "RAMU N — Founder & Proprietor of R N Dream Travels",
    width: 800,
    height: 960,
  },

  biography: [
    "RAMU N is the founder of R N Dream Travels, a Bengaluru-based travel and transportation company established in 2018.",
    "Under his leadership, R N Dream Travels offers a wide range of transportation services, including Bengaluru local travel, airport transfers, railway station transfers, outstation trips and nationwide travel services.",
    "With vehicle options ranging from comfortable sedans to 50-seater buses, the company caters to individuals, families and large groups travelling across India.",
  ],

  message: {
    /**
     * Set quoteApproved: true after RAMU N approves publishing this proposed quotation.
     */
    quoteApproved: false,
    text: "Our goal is to make every journey comfortable, convenient and memorable. At R N Dream Travels, we believe every destination deserves a wonderful travel experience.",
    attribution: "RAMU N, Founder & Proprietor",
  },

  vision:
    "To become a trusted travel and transportation partner, connecting customers to destinations across India.",

  mission:
    "To deliver comfortable, reliable and customer-focused transportation services for every journey.",

  highlights: [
    { label: "Years in Business", value: "8+" },
    { label: "Vehicle Options", value: "11" },
    { label: "All India Travel Services", value: "All India" },
    { label: "Udyam Registered Enterprise", value: "Since 2018" },
  ],

  journeyMilestones: [
    {
      year: "2018",
      title: "Foundation in Bengaluru",
      description:
        "Established on 1 January 2018 in Jigani, Anekal Taluk, Bengaluru to provide dependable passenger transportation.",
    },
    {
      year: "Enterprise",
      title: "Udyam Registered Micro Enterprise",
      description:
        "Registered under Udyam (UDYAM-KR-03-0663522) with transparent service accountability for individual and group clients.",
    },
    {
      year: "Fleet",
      title: "11 Passenger Vehicle Models",
      description:
        "Curated a diverse range spanning 4+1 sedans, 6+1 & 7+1 SUVs, 12+1 & 16+1 Tempo Travellers, SML Ultra Luxury Mini Buses, and 40/50-seater coaches.",
    },
    {
      year: "All India",
      title: "Local, South India & Nationwide Travel",
      description:
        "Expanded from Bengaluru local and airport/railway transfers to Karnataka, South India hill destinations, and All India group tours.",
    },
  ],
} as const;
