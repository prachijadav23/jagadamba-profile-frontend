export type GalleryCategory =
  | "All"
  | "Plant & Infrastructure"
  | "Machinery"
  | "Products"
  | "Cutting Process"
  | "Quality & Inspection"
  | "Logistics & Dispatch"
  | "Team & Events"
  // Legacy aliases for backward compatibility
  | "CNC & Laser Cutting"
  | "Stockyard & Plates"
  | "Testing & Quality UT"
  | "Finished Components";

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  badge: string;
  spec: string;
  description: string;
  categoryFilter?: string;
};

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Plant & Infrastructure",
  "Machinery",
  "Products",
  "Cutting Process",
  "Quality & Inspection",
  "Logistics & Dispatch",
  "Team & Events",
];

export interface ShowcaseCategoryCard {
  id: string;
  title: string;
  count: number;
  image: string;
  category: GalleryCategory;
  spec: string;
  description: string;
}

export const showcaseCategoryCards: ShowcaseCategoryCard[] = [
  {
    id: "sc-plant",
    title: "Plant & Infrastructure",
    count: 68,
    image: "/images/facility.jpg",
    category: "Plant & Infrastructure",
    spec: "75,000 Sq.Ft. Facility",
    description: "State-of-the-art enclosed processing bay housing 8 CNC cutting stations, 4x 20-ton cranes and open stockyard."
  },
  {
    id: "sc-cnc",
    title: "CNC Profile Cutting",
    count: 42,
    image: "/images/cnc-profile-cutting.jpg",
    category: "Cutting Process",
    spec: "Up to 350 mm Plates",
    description: "High-definition multi-torch oxy-fuel cutting executing CAD/CAM nesting plans with minimum scrap."
  },
  {
    id: "sc-laser",
    title: "Laser Cutting",
    count: 36,
    image: "/images/laser-cutting.jpg",
    category: "Cutting Process",
    spec: "12 kW Fiber Laser",
    description: "Ultra-fast sheet and plate laser cutting delivering mirror-finish burr-free edges with ±0.1 mm tolerance."
  },
  {
    id: "sc-drill",
    title: "CNC Drilling",
    count: 28,
    image: "/images/cnc-drilling.jpg",
    category: "Machinery",
    spec: "Heavy Radial Drilling",
    description: "Heavy-duty radial drilling setup for PCD bolt hole patterns, countersinking, and machining on circular steel profiles."
  },
  {
    id: "sc-products",
    title: "Products",
    count: 56,
    image: "/images/applications/wear-parts.jpg",
    category: "Products",
    spec: "Certified Steel Components",
    description: "Custom circular blanks, foundation base plates, counterweights, and machinery beds delivered ready for machining."
  },
  {
    id: "sc-quality",
    title: "Quality & Inspection",
    count: 34,
    image: "/images/ut-testing.jpg",
    category: "Quality & Inspection",
    spec: "Level II Ultrasonic UT",
    description: "Certified Level II non-destructive testing checking internal soundness, laminations, and inclusions for pressure vessels."
  },
  {
    id: "sc-dispatch",
    title: "Logistics & Dispatch",
    count: 27,
    image: "/images/dispatch.jpg",
    category: "Logistics & Dispatch",
    spec: "Pan-India Fleet",
    description: "Heavy overhead EOT crane bays enabling scratch-free movement and dedicated flatbed transport fleet for fast delivery."
  },
  {
    id: "sc-grades",
    title: "Material Grades",
    count: 22,
    image: "/images/steel-stock.jpg",
    category: "Products",
    spec: "IS 2062, S355, SA516, Hardox",
    description: "Approx. 2,500 MT ready inventory in IS 2062 E250/E350, Sailhard, Hardox 400, and Boiler Quality SA516 Gr 70 plates."
  },
  {
    id: "sc-team",
    title: "Team & Events",
    count: 18,
    image: "/images/welding-fabrication.jpg", // User-provided photo of welding & steel fabrication
    category: "Team & Events",
    spec: "Fabrication & Welding Team",
    description: "Skilled fabrication team executing structural beam welding, safety-first operations, and precision assembly."
  },
  {
    id: "sc-finished",
    title: "Finished Components",
    count: 31,
    image: "/images/applications/machine-components.jpg",
    category: "Products",
    spec: "Rings, Flanges & Bases",
    description: "Precision cut profile shapes, circular rings, counterweights, and heavy industrial machine beds ready for installation."
  }
];

export interface GalleryVideoCard {
  id: string;
  title: string;
  duration: string;
  category: string;
  videoSrc: string;
  poster: string;
  videoId: string;
  description: string;
}

export const galleryVideoCards: GalleryVideoCard[] = [
  {
    id: "v-cnc-drilling",
    title: "CNC Drilling & Flange Machining",
    duration: "0:12",
    category: "CNC Machining",
    videoSrc: "/videos/cnc-specialists.mp4",
    poster: "/images/cnc-drilling.jpg",
    videoId: "cnc-specialists",
    description: "Precision vertical CNC drilling machining multi-hole bolt patterns and circular industrial flanges."
  },
  {
    id: "v-plate-stock",
    title: "Heavy Plate Stock & Heat Traceability",
    duration: "0:10",
    category: "Plate Stock",
    videoSrc: "/videos/300mm-cutting.mp4",
    poster: "/images/steel-yard.jpg",
    videoId: "300mm-cutting",
    description: "Boiler Quality SA-516 Gr. 70 and structural heavy plate inventory organized with heat numbers and magnet cranes."
  },
  {
    id: "v-plant-bay",
    title: "75,000 Sq. Ft. Processing Bay & Cranes",
    duration: "0:12",
    category: "Infrastructure",
    videoSrc: "/videos/large-infrastructure.mp4",
    poster: "/images/facility.jpg",
    videoId: "large-infrastructure",
    description: "Covered heavy processing bays equipped with overhead EOT cranes, plate handling, and cutting stations."
  },
  {
    id: "v-ut-testing",
    title: "UT Testing & Quality Inspection",
    duration: "0:10",
    category: "Quality Inspection",
    videoSrc: "/videos/quality-ut-check.mp4",
    poster: "/images/ut-testing.jpg",
    videoId: "quality-ut-check",
    description: "Level II non-destructive ultrasonic testing detecting internal flaws, laminations, and certifying material."
  }
];

export const fullPlantFilmCard = {
  id: "full-plant-tour",
  title: "Jagdamba Profile Pvt. Ltd. Complete Plant Tour",
  subtitle: "A complete tour of our plant, facilities, machinery and operations.",
  duration: "0:46",
  videoSrc: "/videos/full-combined-tour.mp4",
  poster: "/images/steel-coils-hero.jpg",
  videoId: "full-combined-tour",
  description: "Comprehensive 75,000 sq.ft. plant tour showcasing coil and plate stockyards, crane bays, and heavy processing facilities."
};

export const galleryItems: GalleryItem[] = [
  // 1. Plant & Infrastructure
  {
    id: "g-shed-1",
    title: "Covered Heavy Processing Facility",
    category: "Plant & Infrastructure",
    image: "/images/facility.jpg",
    badge: "26,000 Sq. Ft. Shed",
    spec: "Vadodara Plant",
    description: "State-of-the-art enclosed processing bay housing 8 CNC cutting stations with dedicated crane access."
  },
  {
    id: "g-yard-1",
    title: "75,000 Sq. Ft. Certified Steel Plate Storage",
    category: "Plant & Infrastructure",
    image: "/images/steel-yard.jpg",
    badge: "2,500+ MT In-Stock",
    spec: "Open Air Heavy Yard",
    description: "Extensive steel yard holding heavy plates from 3 mm to 350 mm thickness from SAIL, Jindal, AM/NS, and Posco."
  },
  {
    id: "g-factory-1",
    title: "Jagdamba Profile Modern Plant Exterior",
    category: "Plant & Infrastructure",
    image: "/images/facility-exterior.jpg",
    badge: "Vadodara Facility",
    spec: "GIDC Makarpura",
    description: "Modern enclosed industrial plant in GIDC Makarpura supporting steel trading, CNC profile cutting, and laser processing."
  },

  // 2. Cutting Process & Machinery
  {
    id: "g-flame-1",
    title: "Multi-Torch Heavy CNC Flame Cutting",
    category: "Cutting Process",
    image: "/images/heavy-plate-cutting.jpg",
    badge: "Up to 350 mm Plates",
    spec: "Oxy-Fuel Multi-Torch CNC",
    description: "Deep penetration precision oxy-fuel cutting for heavy machine beds, press frames, and industrial counterweights."
  },
  {
    id: "g-flame-2",
    title: "CNC Profile Cutting in Progress",
    category: "Cutting Process",
    image: "/images/cnc-profile-cutting.jpg",
    badge: "Bed: 3000 × 12000 mm",
    spec: "Auto CAD/CAM Nesting",
    description: "Automated multi-head profile cutting executing CAD/CAM nesting plans with minimum scrap and square edges."
  },
  {
    id: "g-laser-1",
    title: "12 kW High-Speed Fiber Laser Precision Head",
    category: "Cutting Process",
    image: "/images/laser-cutting.jpg",
    badge: "±0.1 mm Tolerance",
    spec: "Nitrogen & Oxygen Assist",
    description: "Ultra-fast sheet and plate cutting delivering mirror-finish burr-free edges with zero heat-affected distortion."
  },
  {
    id: "g-drill-1",
    title: "Heavy Radial Drilling & Flange Machining",
    category: "Machinery",
    image: "/images/cnc-drilling.jpg",
    badge: "PCD Bolt Hole Drilling",
    spec: "Flanges & Tube Sheets",
    description: "Heavy-duty radial drilling setup for PCD bolt hole patterns, countersinking, and machining on circular steel profiles."
  },

  // 3. Team & Events / Welding Fabrication (USER PROVIDED PHOTO)
  {
    id: "g-weld-1",
    title: "Precision Beam Welding & Heavy Assembly",
    category: "Team & Events",
    image: "/images/welding-fabrication.jpg",
    badge: "Certified Fabrication",
    spec: "MIG / Arc Workshop",
    description: "Experienced fabrication specialists welding structural steel beams with high safety standards and precision heat management."
  },

  // 4. Products & Finished Components
  {
    id: "g-comp-1",
    title: "Profile-Cut Machine Base Frames & Gear Blanks",
    category: "Products",
    image: "/images/applications/machine-components.jpg",
    badge: "Engineering Spares",
    spec: "Deburred & Clean",
    description: "Precision cut machine bases, heavy mounting plates, and gear blanks delivered deburred and ready for machining."
  },
  {
    id: "g-stock-1",
    title: "Prime Rolled Stock & Coils Bay",
    category: "Products",
    image: "/images/steel-coils-hero.jpg",
    badge: "100% Traceability",
    spec: "Heat & Batch Marked",
    description: "Organized steel stock bays labeled with heat numbers, grades, widths, and dimensions for full audit compliance."
  },

  // 5. Quality & Inspection
  {
    id: "g-ut-1",
    title: "Level II In-House Ultrasonic (UT) Testing",
    category: "Quality & Inspection",
    image: "/images/ut-testing.jpg",
    badge: "100% Flaw Detection",
    spec: "ASTM / ASME Standards",
    description: "Certified Level II non-destructive testing checking internal soundness, laminations, and inclusions for pressure vessels."
  },
  {
    id: "g-thick-1",
    title: "High-Precision Ultrasonic Thickness Gauging",
    category: "Quality & Inspection",
    image: "/images/thickness-measurement.jpg",
    badge: "Digital Precision Meter",
    spec: "Tolerance Verification",
    description: "Digital multi-point thickness verification verifying plate tolerance before cutting and dispatch."
  },
  {
    id: "g-insp-1",
    title: "Pre-Dispatch Dimensional Inspection & MTC",
    category: "Quality & Inspection",
    image: "/images/inspection.jpg",
    badge: "ISO 9001:2015 Assured",
    spec: "Original Mill Test Certs",
    description: "Comprehensive dimensional, squareness, and edge finish inspection verified against client CAD engineering drawings."
  },

  // 6. Logistics & Dispatch
  {
    id: "g-crane-1",
    title: "20-Ton Overhead EOT Crane Material Handling",
    category: "Logistics & Dispatch",
    image: "/images/industries/cranes-2.jpg",
    badge: "5× 20-Ton Cranes",
    spec: "Electromagnetic & Sling",
    description: "Heavy overhead EOT crane bays enabling scratch-free, safe, and immediate movement of heavy steel plates."
  },
  {
    id: "g-hydra-1",
    title: "Crane Rigging & Flatbed Yard Loading",
    category: "Logistics & Dispatch",
    image: "/images/transport-dispatch.jpg",
    badge: "Fast Yard Loading",
    spec: "Multi-Axle Rigging",
    description: "Coordinated overhead crane rigging hoisting stacked steel plates safely onto multi-axle flatbed trailers."
  },
  {
    id: "g-dispatch-1",
    title: "Daily Heavy Flatbed Trailer Dispatch",
    category: "Logistics & Dispatch",
    image: "/images/dispatch.jpg",
    badge: "Pan-India Logistics",
    spec: "Secured Transport",
    description: "Dedicated transport staging area for daily dispatches to industrial corridors in Gujarat, Maharashtra, and across India."
  },
  {
    id: "g-trans-1",
    title: "Secured Long-Distance Trailer Loading",
    category: "Logistics & Dispatch",
    image: "/images/transport.jpg",
    badge: "Project Dispatch",
    spec: "Heavy Haul Fleet",
    description: "Heavy cargo strapping and dunnage protection ensuring all profiles arrive in pristine engineering condition."
  }
];

export const documents = [
  { name: "Company Profile Brochure", icon: "FileText", status: "available" as const },
  { name: "Product & Services Catalog", icon: "BookOpen", status: "available" as const },
  { name: "ISO 9001:2015 Certificate", icon: "ShieldCheck", status: "available" as const, ref: "Cert No. 25RN03AQ" },
  {
    name: "MSME / UDYAM Registration Certificate",
    icon: "BadgeCheck",
    status: "available" as const,
    ref: "UDYAM-GJ-24-0255189 (Available on Email Request)",
  },
  { name: "GST Registration Certificate", icon: "Receipt", status: "available" as const, ref: "GSTIN 24AAHCJ6202H1ZU" },
  { name: "Material Test Certificate (Sample MTC)", icon: "FolderCheck", status: "available" as const, ref: "EN 10204 3.1" },
];
