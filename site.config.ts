export type PackagingOptionId = "can" | "bucket" | "barrel" | "ibc";
export type AutomationLevelId = "semi" | "fully";

export interface PlantTierConfig {
  id: string;
  name: string;
  /** Daily output in litres per day (placeholder tier — verify before launch) */
  capacityLitersPerDay: number;
  /** True while figures are planning placeholders awaiting engineering verification */
  isPlaceholder: boolean;
  /** Connected electrical load placeholder (kW) */
  powerKw: string;
  /** Recommended floor footprint placeholder (m² and sq ft) */
  floorAreaSqm: string;
  floorAreaSqft: string;
  /** Approximate raw water input per day in litres */
  rawWaterLitersPerDay: number;
  /** Available automation levels */
  automationOptions: string;
  /** Supported filling / dispensing formats */
  packagingSupport: string;
  /** Short technical note */
  summary: string;
}

export interface ProjectSlot {
  id: string;
  location: string;
  capacityLitersPerDay: number | null;
  year: string;
  photoSlotLabel: string;
  photoSrc?: string;
  quoteSlotLabel: string;
  clientName?: string;
  quote?: string;
  isPlaceholder: boolean;
}

export interface TeamMemberSlot {
  id: string;
  name: string;
  role: string;
  photoSlotLabel: string;
  photoSrc?: string;
  isPlaceholder: boolean;
}

export const siteConfig = {
  company: {
    name: "NSD Associates",
    shortName: "NSD",
    tagline: "AdBlue / DEF Manufacturing Plant Engineering & Turnkey Setup",
    address: {
      locality: "Kavanoor",
      district: "Malappuram",
      state: "Kerala",
      country: "India",
      pin: "673639",
      full: "Kavanoor, Malappuram, Kerala, India, PIN 673639",
      coordinates: {
        lat: 11.231,
        lng: 76.091,
      },
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Kavanoor+Malappuram+Kerala+673639+India",
    },
    phoneDisplay: "+91 9995986999",
    phoneE164: "+919995986999",
    whatsappNumber: "919995986999",
    /** Replace with official company email before launch */
    email: "[ADD: sales@nsdassociates.example]",
    gstin: "32CONPA8954A1Z5",
    businessHours: "[ADD: Business hours, e.g. Mon–Sat, 09:00–18:00 IST]",
    timezoneNote: "India Standard Time (IST, UTC+05:30)",
    /** Replace with production domain before launch */
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nsdassociates.example",
  },

  conversion: {
    responsePromise: "We reply within 24 hours",
    primaryCtaLabel: "Get a Plant Proposal",
    secondaryCtaLabel: "WhatsApp Us",
    defaultWhatsAppGreeting:
      "Hello NSD Associates, I would like to discuss setting up an AdBlue / DEF manufacturing plant.",
  },

  /**
   * TRUST CONTRACT FLAG:
   * Every claim requiring external verification (ISO 22241 / IS 17042 compliance,
   * warranty terms, installation SLA) MUST remain false until verified and documented.
   * See README.md -> "Claims to verify".
   */
  verifiedClaims: {
    showCompliance: false,
    complianceText:
      "Engineered to support AdBlue / DEF production aligned with ISO 22241 and IS 17042 quality parameters (verify lab test documentation before launch).",
    showWarranty: false,
    warrantyText:
      "[ADD: Verified equipment warranty terms and duration before enabling]",
    showInstallationSupport: false,
    installationSupportText:
      "[ADD: Verified on-site commissioning duration and remote support SLA before enabling]",
    showEmissionStats: false,
    emissionStatsText:
      "[ADD: Verified OEM / regional emission regulation figures (e.g. BS-VI / Euro VI NOx reduction range and dosing rate) before enabling]",
  },

  whyAdBlue: {
    scrSteps: [
      {
        step: 1,
        code: "SCR-01",
        title: "Diesel Combustion Produces NOx",
        detail:
          "High-temperature diesel engines create harmful nitrogen oxides (NOx) in raw exhaust gas.",
      },
      {
        step: 2,
        code: "SCR-02",
        title: "Precision DEF Injection",
        detail:
          "A dosing injector sprays 32.5% high-purity urea solution into the hot exhaust pipe upstream of the catalyst.",
      },
      {
        step: 3,
        code: "SCR-03",
        title: "Hydrolysis & Catalyst Reaction",
        detail:
          "Exhaust heat converts urea into ammonia, which reacts with NOx across the Selective Catalytic Reduction (SCR) ceramic core.",
      },
      {
        step: 4,
        code: "SCR-04",
        title: "Clean Exhaust Out (N₂ + H₂O)",
        detail:
          "Nitrogen oxides break down into harmless atmospheric nitrogen (N₂) and water vapour (H₂O).",
      },
    ],
    localManufacturingAdvantages: [
      {
        code: "01",
        title: "Stop Shipping 67.5% Water Long Distance",
        description:
          "Two-thirds of finished DEF is demineralised water. Producing near regional demand corridors avoids paying heavy freight on water weight.",
      },
      {
        code: "02",
        title: "Recurring Consumable Tied to Diesel Mileage",
        description:
          "Unlike a one-time spare part, SCR diesel vehicles and equipment consume DEF continuously every time they refuel.",
      },
      {
        code: "03",
        title: "Fresh Batches Protect Quality",
        description:
          "DEF degrades under high ambient heat over long storage. Local batching keeps inventory fresh for fleets and forecourts.",
      },
      {
        code: "04",
        title: "One Plant, Four Packaging Formats",
        description:
          "Serve retail stations with 5–20 L cans/buckets and bulk industrial yards with 200 L barrels and 1,000 L IBC totes.",
      },
    ],
    demandSectors: [
      {
        id: "fleets",
        code: "SEC-01",
        title: "Commercial Trucks & Buses",
        summary:
          "Long-haul freight, intercity buses, and logistics fleets operating SCR-equipped diesel vehicles.",
        recommendedPackaging: ["barrel", "ibc"] as PackagingOptionId[],
        packagingLabel: "Barrel (200 L) · IBC (1,000 L)",
      },
      {
        id: "fuel-stations",
        code: "SEC-02",
        title: "Fuel Stations & Highway Retail",
        summary:
          "Forecourt retail packs and dispenser refills for highway truckers and passenger diesel cars.",
        recommendedPackaging: ["can", "bucket"] as PackagingOptionId[],
        packagingLabel: "Can (5–20 L) · Bucket (10–20 L)",
      },
      {
        id: "mining-construction",
        code: "SEC-03",
        title: "Construction & Mining Equipment",
        summary:
          "Excavators, loaders, dump trucks, and quarry machinery running continuous heavy shifts.",
        recommendedPackaging: ["barrel", "ibc"] as PackagingOptionId[],
        packagingLabel: "Barrel (200 L) · IBC (1,000 L)",
      },
      {
        id: "agriculture",
        code: "SEC-04",
        title: "Agriculture & Tractors",
        summary:
          "Modern emission-compliant tractors, harvesters, and regional farm co-operative supply depots.",
        recommendedPackaging: ["can", "bucket", "barrel"] as PackagingOptionId[],
        packagingLabel: "Can · Bucket · Barrel",
      },
      {
        id: "generators",
        code: "SEC-05",
        title: "Industrial Diesel Generators",
        summary:
          "Stationary backup and prime-power diesel gensets fitted with SCR after-treatment systems.",
        recommendedPackaging: ["barrel", "ibc"] as PackagingOptionId[],
        packagingLabel: "Barrel (200 L) · IBC (1,000 L)",
      },
      {
        id: "marine-rail",
        code: "SEC-06",
        title: "Marine, Port & Rail Auxiliaries",
        summary:
          "Port handling equipment, tugboats, coastal vessels, and diesel locomotives with SCR units.",
        recommendedPackaging: ["ibc"] as PackagingOptionId[],
        packagingLabel: "IBC Tote (1,000 L)",
      },
    ],
  },

  offerings: [
    {
      id: "machinery",
      code: "01",
      title: "AdBlue / DEF Plant Machinery",
      description:
        "Core skid-mounted processing units sized for your target daily output.",
    },
    {
      id: "engineering",
      code: "02",
      title: "Plant Engineering & Design",
      description:
        "Process flow, piping layout, tank sizing, and utility load planning.",
    },
    {
      id: "automation",
      code: "03",
      title: "Process Automation",
      description:
        "Semi-automatic or automated controls for batching, concentration checks, and filling.",
    },
    {
      id: "commissioning",
      code: "04",
      title: "Turnkey Setup & Commissioning",
      description:
        "Concept-to-commissioning support including installation guidance and trial runs.",
    },
    {
      id: "consultancy",
      code: "05",
      title: "Operator Training & Consultancy",
      description:
        "Hands-on operator handover, quality-check routines, and startup guidance.",
    },
  ],

  processStages: [
    {
      step: 1,
      code: "STG-01",
      slug: "water-purification",
      name: "Water Purification (RO / EDI)",
      shortLabel: "RO / EDI Water",
      summary:
        "Raw water passes through multi-stage Reverse Osmosis (RO) and Electrodeionisation (EDI) to produce high-purity demineralised water with ultra-low conductivity and dissolved solids.",
      keyInput: "Raw municipal / borewell water",
      keyOutput: "Demineralised water (67.5% by mass of finished DEF)",
      whyItMatters:
        "Trace minerals, calcium, or metals in water permanently damage Selective Catalytic Reduction (SCR) catalysts in diesel engines.",
    },
    {
      step: 2,
      code: "STG-02",
      slug: "urea-dissolution",
      name: "Urea Dissolution",
      shortLabel: "Urea Dissolution",
      summary:
        "Technical-grade, uncoated automotive urea prills are metered into temperature-controlled demineralised water inside stainless-steel dissolution vessels.",
      keyInput: "32.5% automotive-grade urea + 67.5% demineralised water",
      keyOutput: "Dissolved urea-water solution",
      whyItMatters:
        "Urea dissolution is endothermic (absorbs heat). Controlled heating and agitation prevent undissolved crystals and biuret formation.",
    },
    {
      step: 3,
      code: "STG-03",
      slug: "mixing-and-blending",
      name: "Mixing and Blending",
      shortLabel: "Mixing & Blending",
      summary:
        "The solution is homogenised until density and refractive index match the 32.5% urea concentration target before transfer.",
      keyInput: "Dissolved urea batch",
      keyOutput: "Uniform 32.5% urea solution",
      whyItMatters:
        "Incorrect urea concentration causes incorrect dosing in vehicle SCR injectors and triggers engine fault codes.",
    },
    {
      step: 4,
      code: "STG-04",
      slug: "filtration",
      name: "Filtration",
      shortLabel: "Filtration",
      summary:
        "Multi-stage fine cartridge filtration removes insoluble particulates and trace impurities before clean product storage.",
      keyInput: "Blended DEF solution",
      keyOutput: "Particulate-free DEF ready for storage",
      whyItMatters:
        "Fine particulates clog precision DEF injectors and dosing pumps in heavy commercial vehicles and passenger diesels.",
    },
    {
      step: 5,
      code: "STG-05",
      slug: "storage",
      name: "Storage",
      shortLabel: "Storage",
      summary:
        "Finished DEF is held in dedicated corrosion-resistant storage tanks (typically SS316L or compatible HDPE) shielded from contamination and temperature extremes.",
      keyInput: "Filtered DEF",
      keyOutput: "Buffered bulk inventory",
      whyItMatters:
        "Using incompatible metals like mild steel, copper, or zinc leaches ions into DEF and spoils the batch.",
    },
    {
      step: 6,
      code: "STG-06",
      slug: "filling-and-dispensing",
      name: "Filling and Dispensing",
      shortLabel: "Filling & Dispensing",
      summary:
        "Dedicated stainless-steel or compatible filling lines package DEF cleanly into retail cans, buckets, drums/barrels, and 1,000 L IBC totes, or bulk dispensers.",
      keyInput: "Stored DEF + clean containers",
      keyOutput: "Can, bucket, barrel, and IBC retail/fleet packs",
      whyItMatters:
        "Sealed, clean-line filling prevents airborne dust, moisture ingress, and cross-contamination during distribution.",
    },
  ],

  /**
   * Placeholder plant capacity tiers.
   * Replace all [PLACEHOLDER] values with verified engineering figures before launch.
   */
  plantTiers: [
    {
      id: "tier-1000",
      name: "Entry Batch Skid",
      capacityLitersPerDay: 1000,
      isPlaceholder: true,
      powerKw: "[PLACEHOLDER: e.g. 12–18 kW]",
      floorAreaSqm: "[PLACEHOLDER: ~45 m²]",
      floorAreaSqft: "[PLACEHOLDER: ~485 sq ft]",
      rawWaterLitersPerDay: 1200,
      automationOptions: "Semi-automatic",
      packagingSupport: "Can (10 L / 20 L), Bucket",
      summary:
        "Compact starter configuration for local fleet supply and regional distributors.",
    },
    {
      id: "tier-5000",
      name: "Commercial Regional Plant",
      capacityLitersPerDay: 5000,
      isPlaceholder: true,
      powerKw: "[PLACEHOLDER: e.g. 25–35 kW]",
      floorAreaSqm: "[PLACEHOLDER: ~90 m²]",
      floorAreaSqft: "[PLACEHOLDER: ~970 sq ft]",
      rawWaterLitersPerDay: 5500,
      automationOptions: "Semi-automatic / Fully automatic",
      packagingSupport: "Can, Bucket, Barrel (200 L)",
      summary:
        "Mid-scale configuration for regional fuel stations, lubricant blenders, and fleet depots.",
    },
    {
      id: "tier-10000",
      name: "Industrial Distribution Plant",
      capacityLitersPerDay: 10000,
      isPlaceholder: true,
      powerKw: "[PLACEHOLDER: e.g. 40–55 kW]",
      floorAreaSqm: "[PLACEHOLDER: ~150 m²]",
      floorAreaSqft: "[PLACEHOLDER: ~1,615 sq ft]",
      rawWaterLitersPerDay: 11000,
      automationOptions: "Semi-automatic / Fully automatic",
      packagingSupport: "Can, Bucket, Barrel, IBC (1,000 L)",
      summary:
        "High-throughput configuration with multi-format packaging and bulk IBC dispatch.",
    },
    {
      id: "tier-20000",
      name: "High-Capacity Turnkey Line",
      capacityLitersPerDay: 20000,
      isPlaceholder: true,
      powerKw: "[PLACEHOLDER: e.g. 75–95 kW]",
      floorAreaSqm: "[PLACEHOLDER: ~250 m²]",
      floorAreaSqft: "[PLACEHOLDER: ~2,690 sq ft]",
      rawWaterLitersPerDay: 22000,
      automationOptions: "Fully automatic (PLC-assisted)",
      packagingSupport: "Can, Bucket, Barrel, IBC & bulk loading",
      summary:
        "Large-scale industrial setup for national distributors and bulk commercial supply.",
    },
  ] as PlantTierConfig[],

  configurator: {
    automationLevels: [
      {
        id: "semi" as AutomationLevelId,
        label: "Semi-Automatic",
        description:
          "Manual urea feeding and valve checks with motorised mixing, filtration, and semi-auto filling.",
        areaFactor: 1.0,
        powerNote: "Lower connected load; suited for 1–2 operators per shift.",
      },
      {
        id: "fully" as AutomationLevelId,
        label: "Fully Automatic",
        description:
          "Automated batching sequence, inline sensor monitoring, and controlled filling lines.",
        areaFactor: 1.15,
        powerNote: "Includes control panel, automated valves, and inline instrumentation.",
      },
    ],
    packagingOptions: [
      {
        id: "can" as PackagingOptionId,
        label: "Can (5 L / 10 L / 20 L)",
        shortLabel: "Can",
        extraAreaSqm: 12,
        summary: "Retail jerrycan / spout-pack filling nozzle line.",
      },
      {
        id: "bucket" as PackagingOptionId,
        label: "Bucket (10 L / 20 L)",
        shortLabel: "Bucket",
        extraAreaSqm: 12,
        summary: "Wide-mouth bucket filling and lid-sealing station.",
      },
      {
        id: "barrel" as PackagingOptionId,
        label: "Barrel / Drum (200 L / 210 L)",
        shortLabel: "Barrel",
        extraAreaSqm: 20,
        summary: "Weigh-scale drum filling lance and pallet staging.",
      },
      {
        id: "ibc" as PackagingOptionId,
        label: "IBC Tote (1,000 L)",
        shortLabel: "IBC",
        extraAreaSqm: 28,
        summary: "Bulk IBC tote filling station with flow metering.",
      },
    ],
    /** Approximate planning baseline per 1,000 L/day (editable in one place, never prices) */
    estimationMultipliers: {
      baseAreaSqm: 35,
      areaSqmPer1000L: 10,
      basePowerKw: 8,
      powerKwPer1000L: 3.5,
      rawWaterRecoveryFactor: 1.35, // ~74% RO recovery planning estimate
    },
  },

  internationalRegions: [
    {
      name: "India",
      detail: "Pan-India supply, commissioning, and consultancy from Kerala.",
    },
    {
      name: "Middle East",
      detail: "UAE, Saudi Arabia, Oman, Qatar, Kuwait, Bahrain.",
    },
    {
      name: "Africa",
      detail: "East, West, and Southern African logistics & mining corridors.",
    },
    {
      name: "Southeast Asia",
      detail: "Malaysia, Indonesia, Thailand, Vietnam, Philippines.",
    },
  ],

  /**
   * Project & proof slots.
   * Keep isPlaceholder: true until real photos, locations, capacities, and quotes are added.
   */
  projects: [
    {
      id: "project-slot-1",
      location: "[ADD: City, Country]",
      capacityLitersPerDay: null,
      year: "[ADD: Year]",
      photoSlotLabel: "[ADD REAL PHOTO: installed plant]",
      quoteSlotLabel: "[ADD: client name and quote]",
      isPlaceholder: true,
    },
    {
      id: "project-slot-2",
      location: "[ADD: City, Country]",
      capacityLitersPerDay: null,
      year: "[ADD: Year]",
      photoSlotLabel: "[ADD REAL PHOTO: RO/EDI and mixing skid]",
      quoteSlotLabel: "[ADD: client name and quote]",
      isPlaceholder: true,
    },
    {
      id: "project-slot-3",
      location: "[ADD: City, Country]",
      capacityLitersPerDay: null,
      year: "[ADD: Year]",
      photoSlotLabel: "[ADD REAL PHOTO: filling and IBC dispatch line]",
      quoteSlotLabel: "[ADD: client name and quote]",
      isPlaceholder: true,
    },
  ] as ProjectSlot[],

  /**
   * Team slots on About page.
   * Replace with real team member names, roles, and verified photos before launch.
   */
  team: [
    {
      id: "team-slot-1",
      name: "[ADD: Lead Process Engineer Name]",
      role: "[ADD: Role & Process Engineering Background]",
      photoSlotLabel: "[ADD REAL PHOTO: team member]",
      isPlaceholder: true,
    },
    {
      id: "team-slot-2",
      name: "[ADD: Automation & Commissioning Lead Name]",
      role: "[ADD: Role & Electrical/PLC Background]",
      photoSlotLabel: "[ADD REAL PHOTO: team member]",
      isPlaceholder: true,
    },
    {
      id: "team-slot-3",
      name: "[ADD: Project Consultancy Lead Name]",
      role: "[ADD: Role & Client Setup Background]",
      photoSlotLabel: "[ADD REAL PHOTO: team member]",
      isPlaceholder: true,
    },
  ] as TeamMemberSlot[],

  faqs: [
    {
      question: "What is AdBlue / DEF made of?",
      answer:
        "Diesel Exhaust Fluid (DEF, widely known as AdBlue) is an aqueous urea solution made from 32.5% high-purity automotive-grade urea and 67.5% demineralised water by mass.",
    },
    {
      question: "Why does water purity matter in DEF production?",
      answer:
        "Diesel vehicles use Selective Catalytic Reduction (SCR) catalysts to convert harmful NOx emissions into nitrogen and water. Trace minerals, metals, or dissolved solids in poor-quality water contaminate the SCR catalyst and damage dosing injectors, so RO + EDI demineralised water is essential.",
    },
    {
      question: "What are the six stages of a DEF manufacturing plant?",
      answer:
        "A complete plant follows six sequential stages: (1) water purification via RO/EDI, (2) urea dissolution, (3) mixing and blending, (4) fine filtration, (5) dedicated non-reactive storage, and (6) clean filling and dispensing into cans, buckets, barrels, or IBC totes.",
    },
    {
      question: "How is plant capacity measured?",
      answer:
        "Daily plant capacity is expressed in both litres per day (L/day) and kilolitres per day (KL/day), where 1,000 L equals 1 KL. You can plan output from small batch skids up to multi-kilolitre industrial lines depending on your regional fleet demand.",
    },
    {
      question: "Does NSD Associates supply outside India?",
      answer:
        "Yes. From our base in Kavanoor, Malappuram, Kerala, India, we supply machinery, plant engineering, automation, and commissioning consultancy for buyers in India, the Middle East, Africa, and Southeast Asia.",
    },
    {
      question: "What utilities do I need before ordering a DEF plant?",
      answer:
        "At minimum, you need an industrial shed or covered floor space with drainage, a reliable raw water source, three-phase electrical supply sized for your target capacity, and storage space for automotive-grade urea bags and finished containers.",
    },
  ],

  /**
   * i18n configuration: English ships live; structure is ready for Arabic (RTL), French, and Malayalam.
   */
  i18n: {
    defaultLocale: "en" as const,
    shippedLocales: ["en"] as const,
    preparedLocales: [
      { code: "en", label: "English", dir: "ltr" as const, hreflang: "en", shipped: true },
      { code: "ar", label: "العربية", dir: "rtl" as const, hreflang: "ar", shipped: false },
      { code: "fr", label: "Français", dir: "ltr" as const, hreflang: "fr", shipped: false },
      { code: "ml", label: "മലയാളം", dir: "ltr" as const, hreflang: "ml", shipped: false },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
