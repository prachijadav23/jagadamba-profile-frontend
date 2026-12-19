export const qualitySupport = [
  "Mill Test Certificate / TC support",
  "Heat No. and Plate No. traceability",
  "Thickness measurement and verification",
  "UT testing support as per requirement",
  "Material marking before cutting / dispatch",
  "Dimensional checking of cut parts",
  "Visual inspection before dispatch",
  "Chemical / mechanical test reference support",
  "NABL lab testing support on requirement",
  "TPI coordination with customer-nominated agencies",
] as const;

export const traceabilityWorkflow = [
  { stage: "Material Receipt", support: "Grade, size, heat no., plate no. verification" },
  { stage: "Pre-Processing", support: "Marking, traceability and job identification" },
  { stage: "In-Process", support: "Dimensional checking and process monitoring" },
  { stage: "Final Dispatch", support: "Visual check, loading coordination and documentation support" },
  { stage: "Customer Support", support: "MTC / TC, UT / test reference, dispatch details" },
] as const;

export const utReferenceStandards = [
  {
    standard: "ASTM A435",
    detail: "Straight-beam ultrasonic examination of steel plates (mapped to S1 / E1 per EN 10160 as specified).",
  },
  {
    standard: "ASTM A578 / A578M",
    detail: "Straight-beam ultrasonic examination of rolled steel plates (Levels A, B & C; mapped to S2 / E2 per EN 10160 as specified).",
  },
  {
    standard: "EN 10160",
    detail:
      "UT acceptance classes — body classes S0–S3 and edge classes E0–E4 (commonly S1 / E1, S2 / E2, and S3 / E3).",
  },
] as const;

export const utInspectionHighlights = {
  isoBadge: "AN ISO 9001:2015 CERTIFIED COMPANY",
  topTagline: "Building a Stronger Tomorrow",
  heading: "Ultrasonic Testing (UT)",
  tagline: "Advanced Inspection... Assured Quality...",
  highlightBadge: "100% UT Inspection (where specified)",
  standardsHeading: "UT Standards & Levels",
  standards: [
    {
      code: "ASTM A435",
      description: "Straight-Beam Ultrasonic Examination",
      level: "S1 / E1",
      levelNote: "(EN 10160)",
    },
    {
      code: "ASTM A578",
      description: "Straight-Beam Ultrasonic Examination of Rolled Steel Plates",
      level: "S2 / E2",
      levelNote: "(EN 10160)",
    },
    {
      code: "EN 10160",
      description: "UT Acceptance Classes",
      level: "S3 / E3",
      levelNote: "(EN 10160)",
    },
  ],
  quoteTitle: "Quality is at the Heart of Everything We Do.",
  quoteBody:
    "To guarantee the integrity and reliability of our steel, every plate undergoes Ultrasonic Testing (UT) — a non-destructive method that uses high-frequency sound waves to detect hidden flaws, thickness variations, or discontinuities inside the metal.",
  pillars: [
    { label: "Superior Quality", icon: "ShieldCheck" },
    { label: "Reliability", icon: "Handshake" },
    { label: "Structural Integrity", icon: "Cog" },
    { label: "Compliance with Standards", icon: "Award" },
    { label: "Enhanced Performance", icon: "TrendingUp" },
  ],
  motto: "STEEL QUALITY | INSPECTED | TRUSTED",
} as const;

export const tpiSupport = [
  "Inspection coordination available with SGS / TUV / BV / customer-nominated agency",
  "UT level, documentation and special testing as per PO / inquiry",
  "Exact material standard, test scope and supply condition governed by MTC / TC",
] as const;

export const transportContacts = [
  { label: "Dispatch (Bhavesh Patel)", value: "8799617251" },
  { label: "Production (Sanjay Patel)", value: "9924475250" },
  { label: "Billing Desk (Sejal Madam)", value: "8799617252" },
  { label: "TC Support (Ansh Patel)", value: "6354330965" },
] as const;

export const dispatchStrength = [
  "Loading support with 5 Nos. 20 Ton EOT Cranes",
  "Ready stock for immediate dispatch",
  "Vehicle arrangement support",
  "Local and outstation transport coordination",
  "Safe plate loading and handling",
  "Support for regular and urgent dispatches",
] as const;

export const dispatchFlow = [
  "Material Supply",
  "Processing",
  "Testing",
  "Inspection",
  "Loading",
  "Transportation",
  "Delivery",
] as const;

export const oneRoofFlow = [
  { label: "Steel Plate Stock", icon: "Layers" },
  { label: "CNC Profile Cutting", icon: "Scissors" },
  { label: "Laser Cutting", icon: "Zap" },
  { label: "CNC Drilling", icon: "CircleDot" },
  { label: "Ultrasonic Testing", icon: "Radar" },
  { label: "Quality Inspection", icon: "FileCheck2" },
  { label: "Crane / Hydra Handling", icon: "MoveVertical" },
  { label: "Transport", icon: "Truck" },
  { label: "Customer Delivery", icon: "PackageCheck" },
] as const;
