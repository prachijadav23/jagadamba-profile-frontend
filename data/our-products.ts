export type ProductSpecGroupHeader = {
  label: string;
  colSpan?: number;
  rowSpan?: number;
};

export type ProductSpecRow = {
  sectionHeader?: string;
  cells: string[];
};

export type ProductSpecTable = {
  title: string;
  groupHeaders?: ProductSpecGroupHeader[];
  columns: string[];
  rows: ProductSpecRow[];
};

export type ProductGradeGroup = {
  standard: string;
  grades: string;
};

export type ProductFamily = "coils" | "plates" | "structural" | "bars";

export type OurProductItem = {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortName: string;
  family: ProductFamily;
  familyLabel: string;
  image: string;
  tagline: string;
  description: string;
  highlights: string[];
  gradeGroups: ProductGradeGroup[];
  tables: ProductSpecTable[];
  footnote?: string;
};

export const OUR_PRODUCTS_INTRO = {
  eyebrow: "PRODUCT PORTFOLIO · 13 TECHNICAL CATEGORIES",
  title: "Our Products",
  description:
    "We offer a wide portfolio of steel products sourced from leading domestic and global manufacturers. Our portfolio covers multiple grades, dimensions and specifications to meet diverse industrial and engineering requirements.",
};

export const PRODUCT_FAMILY_TABS: { id: "all" | ProductFamily; label: string }[] = [
  { id: "all", label: "All Products (13)" },
  { id: "plates", label: "Steel Plates (7)" },
  { id: "coils", label: "HR & CR Coils (2)" },
  { id: "structural", label: "Structural Sections (3)" },
  { id: "bars", label: "Round Bars (1)" },
];

export const ourProductsData: OurProductItem[] = [
  {
    id: "hot-rolled-coils",
    slug: "hot-rolled-coils",
    number: "01",
    name: "Hot Rolled Coils",
    shortName: "HR Coils",
    family: "coils",
    familyLabel: "Coils & Flat Products",
    image: "/images/our-products/hot-rolled-coils.jpg",
    tagline: "Multi-grade hot rolled steel coils for industrial forming, fabrication & slitting",
    description:
      "Available in multiple grades, thicknesses and specifications for a wide range of industrial applications.",
    highlights: ["IS 2062 E250 Series", "ASTM A36 Compliant", "MTC Traceability"],
    gradeGroups: [
      {
        standard: "GRADES",
        grades: "IS 2062 E250A / E250BR / E250BO / E250C  |  ASTM A36",
      },
    ],
    tables: [
      {
        title: "Key Specifications — Chemical & Mechanical Properties",
        groupHeaders: [
          { label: "Specifications", colSpan: 2 },
          { label: "Chemical Composition (Max %)", colSpan: 6 },
          { label: "Mechanical Properties (Min)", colSpan: 4 },
          { label: "Impact (Min)", colSpan: 1 },
        ],
        columns: [
          "Standard",
          "Grade",
          "C",
          "Mn",
          "Si",
          "S",
          "P",
          "Micro Alloy",
          "Tensile (MPa)",
          "Yield (MPa)",
          "% Elongation (%EL)",
          "Bend",
          "Charpy V-Notch",
        ],
        rows: [
          {
            cells: ["ASTM A36", "A36", "0.26", "1.20", "0.15 – 0.40", "0.05", "0.04", "—", "400 – 550", "250", "21", "2T", "—"],
          },
          {
            cells: ["IS 2062", "E250A", "0.23", "1.50", "0.40", "0.045", "0.045", "—", "410", "250", "23", "2T", "27 J at 25°C"],
          },
          {
            cells: ["IS 2062", "E250BR", "0.22", "1.50", "0.40", "0.045", "0.045", "—", "410", "250", "23", "2T", "27 J at 0°C"],
          },
          {
            cells: ["IS 2062", "E250BO", "0.20", "1.50", "0.40", "0.040", "0.040", "—", "410", "250", "23", "2T", "27 J at -20°C"],
          },
          {
            cells: ["IS 2062", "E250C", "0.20", "1.50", "0.40", "0.040", "0.040", "—", "410", "250", "23", "2T", "27 J at -20°C"],
          },
        ],
      },
    ],
    footnote:
      "Values shown are indicative. Chemical and mechanical requirements may vary with product form, thickness and applicable standard. Material supplied as per relevant standard and mill test certificate (MTC).",
  },
  {
    id: "mild-steel-plates",
    slug: "mild-steel-plates",
    number: "02",
    name: "Mild Steel Plates",
    shortName: "Mild Steel Plates",
    family: "plates",
    familyLabel: "Heavy & Structural Plates",
    image: "/images/our-products/mild-steel-plates.jpg",
    tagline: "Structural-quality MS plates ready for fabrication, CNC profile cutting & base plates",
    description:
      "Structural-quality steel plates available in multiple grades, thicknesses and specifications for general engineering, fabrication and construction applications.",
    highlights: ["Structural Quality", "IS 2062 & ASTM A36", "Full Mill Test Certificate"],
    gradeGroups: [
      {
        standard: "GRADES",
        grades: "IS2062 E250A / E250BR / E250BO / E250C  |  ASTM A36",
      },
    ],
    tables: [
      {
        title: "Key Specifications — Chemical & Mechanical Properties",
        groupHeaders: [
          { label: "Specifications", colSpan: 2 },
          { label: "Chemical Composition (Max %)", colSpan: 6 },
          { label: "Mechanical Properties (Min)", colSpan: 4 },
          { label: "Impact (Min)", colSpan: 1 },
        ],
        columns: [
          "Standard",
          "Grade",
          "C",
          "Mn",
          "Si",
          "S",
          "P",
          "Micro Alloy",
          "Tensile (MPa)",
          "Yield (MPa)",
          "% Elongation (%EL)",
          "Bend",
          "Charpy V-Notch",
        ],
        rows: [
          {
            cells: ["ASTM A36", "A36", "0.26", "1.20", "0.15 – 0.40", "0.05", "0.04", "—", "400 – 550", "250", "21", "2T", "—"],
          },
          {
            cells: ["IS 2062", "E250A", "0.23", "1.50", "0.40", "0.045", "0.045", "—", "410", "250", "23", "2T", "27 J at 25°C"],
          },
          {
            cells: ["IS 2062", "E250BR", "0.22", "1.50", "0.40", "0.045", "0.045", "—", "410", "250", "23", "2T", "27 J at 0°C"],
          },
          {
            cells: ["IS 2062", "E250BO", "0.20", "1.50", "0.40", "0.040", "0.040", "—", "410", "250", "23", "2T", "27 J at -20°C"],
          },
          {
            cells: ["IS 2062", "E250C", "0.20", "1.50", "0.40", "0.040", "0.040", "—", "410", "250", "23", "2T", "27 J at -20°C"],
          },
        ],
      },
    ],
    footnote:
      "Values shown are indicative. Chemical and mechanical requirements may vary with product form, thickness and applicable standard. Material supplied as per relevant standard and Mill Test Certificate (MTC).",
  },
  {
    id: "high-tensile-steel-plates",
    slug: "high-tensile-steel-plates",
    number: "03",
    name: "High Tensile Steel Plates",
    shortName: "High Tensile Plates",
    family: "plates",
    familyLabel: "Heavy & Structural Plates",
    image: "/images/our-products/high-tensile-plates.jpg",
    tagline: "Superior strength-to-weight plates for heavy structures, bridges & cranes",
    description:
      "High-strength steel plates available in multiple grades and specifications for applications requiring higher strength and reduced structural weight.",
    highlights: ["EN 10025-2 & EN 10025-3", "IS 2062 E350 Series", "ASTM A572 Grade 50"],
    gradeGroups: [
      { standard: "EN 10025-2", grades: "S355JR / S355J0 / S355J2+N" },
      { standard: "EN 10025-3", grades: "S355NL" },
      { standard: "IS 2062", grades: "E350A / E350BR / E350B0 / E350C" },
      { standard: "ASTM", grades: "A572 Grade 50" },
    ],
    tables: [
      {
        title: "Key Specifications — High Tensile Grades",
        groupHeaders: [
          { label: "Specifications", colSpan: 1 },
          { label: "Chemical Composition (Max %)", colSpan: 6 },
          { label: "Mechanical Properties (Min)", colSpan: 4 },
        ],
        columns: [
          "Grade",
          "C",
          "Mn",
          "Si",
          "S",
          "P",
          "Micro Alloy",
          "Tensile (MPa)",
          "Yield (MPa)",
          "% EL",
          "Impact (Min)",
        ],
        rows: [
          { sectionHeader: "EN 10025-2 (S355 Series)", cells: [] },
          { cells: ["S 355 JR", "0.20", "1.60", "0.35 / 0.55", "0.035", "0.035", "—", "470 – 630", "355", "22", "+20°C / 27J"] },
          { cells: ["S 355 J0", "0.20", "1.60", "0.35 / 0.55", "0.030", "0.030", "—", "470 – 630", "355", "22", "0°C / 27J"] },
          { cells: ["S 355 J2+N", "0.20", "1.60", "0.55", "0.025", "0.025", "—", "470 – 630", "355", "20", "-20°C / 27J"] },
          { sectionHeader: "EN 10025-3", cells: [] },
          { cells: ["S 355 NL", "0.20", "1.60", "0.50", "0.025", "0.025", "—", "470 – 630", "—", "—", "-50°C / 27J"] },
          { sectionHeader: "IS 2062 (Indian Standard)", cells: [] },
          { cells: ["E 350 A", "—", "—", "—", "—", "—", "—", "—", "—", "—", "—"] },
          { cells: ["E 350 BR", "0.20", "1.55", "0.45", "0.045", "0.045", "—", "490 (Min)", "350 (Min)", "22", "+25°C / 27J"] },
          { cells: ["E 350 B0", "—", "—", "—", "—", "—", "—", "—", "—", "—", "—"] },
          { cells: ["E 350 C", "0.20", "1.55", "0.45", "0.40", "0.40", "—", "490 (Min)", "350 (Min)", "22", "-20°C / 27J"] },
          { sectionHeader: "ASTM", cells: [] },
          { cells: ["A572 Grade 50", "—", "—", "—", "—", "—", "—", "450 (Min)", "345 (Min)", "18", "—"] },
        ],
      },
    ],
    footnote:
      "Values shown are indicative. Chemical and mechanical requirements may vary with product form, thickness and applicable standard. Material supplied as per relevant standard and Mill Test Certificate (MTC).",
  },
  {
    id: "boiler-quality-steel-plates",
    slug: "boiler-quality-steel-plates",
    number: "04",
    name: "Boiler Quality Steel Plates",
    shortName: "Boiler Quality Plates",
    family: "plates",
    familyLabel: "Pressure Vessel Plates",
    image: "/images/our-products/boiler-quality-plates.jpg",
    tagline: "ASME & IS pressure-vessel quality plates for elevated pressure & temperature service",
    description:
      "Pressure-vessel quality steel plates for boilers and equipment operating under elevated pressure and temperature conditions.",
    highlights: ["SA 516 Gr 60/70 & Dual Grade", "HIC / NACE Tested", "IS 2041, IS 2002 & SA 537 Cl.1"],
    gradeGroups: [
      { standard: "SA 516", grades: "GR 60 / GR 70 / GR 60 / 70 DUAL GRADE" },
      { standard: "HIC / NACE", grades: "SA 516 GR 60 / SA 516 GR 70" },
      { standard: "IS 2041", grades: "R220 / R260" },
      { standard: "IS 2002", grades: "Grades as per applicable specification" },
      { standard: "SA 537", grades: "Class 1" },
    ],
    tables: [
      {
        title: "Key Specifications — Pressure Vessel & Boiler Grades",
        groupHeaders: [
          { label: "Grade", colSpan: 1 },
          { label: "Chemical Composition (Max %)", colSpan: 5 },
          { label: "Mechanical Properties (Min)", colSpan: 3 },
        ],
        columns: [
          "Grade",
          "C",
          "Mn",
          "Si",
          "S",
          "P",
          "Tensile Strength (MPa)",
          "Yield Strength (MPa)",
          "Elongation (%)",
        ],
        rows: [
          { sectionHeader: "SA 516", cells: [] },
          { cells: ["Grade 60", "0.23", "0.85 – 1.20", "0.15 – 0.40", "0.035", "0.035", "415 – 550", "240", "21"] },
          { cells: ["Grade 70", "0.28", "0.85 – 1.20", "0.15 – 0.40", "0.035", "0.035", "485 – 620", "260", "17"] },
          { sectionHeader: "IS 2041", cells: [] },
          { cells: ["R220", "0.20", "0.60 – 1.50", "0.15 – 0.40", "0.035", "0.035", "415 – 540", "220", "21"] },
          { cells: ["R260", "0.25", "0.85 – 1.50", "0.15 – 0.40", "0.035", "0.035", "490 – 620", "260", "21"] },
          { sectionHeader: "SA 537", cells: [] },
          { cells: ["Class 1", "0.24", "0.70 – 1.60", "0.15 – 0.50", "0.035", "0.035", "485 – 620", "345", "18"] },
        ],
      },
    ],
    footnote:
      "Values shown are indicative. Chemical and mechanical requirements may vary with grade, thickness, heat treatment and applicable standard. Material supplied as per relevant standard and Mill Test Certificate (MTC).",
  },
  {
    id: "alloy-steel-plates",
    slug: "alloy-steel-plates",
    number: "05",
    name: "Alloy Steel Plates",
    shortName: "Alloy Steel Plates",
    family: "plates",
    familyLabel: "Cr-Mo Alloy Plates",
    image: "/images/our-products/alloy-steel-plates.jpg",
    tagline: "Chromium-molybdenum alloy plates engineered for high-temperature vessels & boilers",
    description:
      "Chromium-molybdenum alloy steel plates developed for boilers, pressure vessels and equipment operating at elevated temperatures.",
    highlights: ["ASTM A387 Gr 11, 12, 22", "Class 1 & Class 2", "EN 10028-2 16Mo3"],
    gradeGroups: [
      { standard: "ASTM - A 387", grades: "Grade 11 (Class 1 / Class 2)" },
      { standard: "ASTM - A 387", grades: "Grade 12 (Class 1 / Class 2)" },
      { standard: "ASTM - A 387", grades: "Grade 22 (Class 1 / Class 2)" },
      { standard: "EN 10028-2", grades: "16Mo3" },
    ],
    tables: [
      {
        title: "Specifications — Chromium-Molybdenum Alloy Plates",
        groupHeaders: [
          { label: "Grade / Class", colSpan: 1 },
          { label: "Chemical Composition (Max %)", colSpan: 7 },
          { label: "Mechanical Properties (Min)", colSpan: 3 },
        ],
        columns: [
          "Grade / Class",
          "C",
          "Mn",
          "Si",
          "P",
          "S",
          "Cr",
          "Mo",
          "Tensile Strength (MPa)",
          "Yield Strength (MPa)",
          "Elongation (%)",
        ],
        rows: [
          { cells: ["A387 Gr 11 Cl 1", "0.15", "0.30 – 0.60", "0.50", "0.035", "0.035", "1.00 – 1.50", "0.44 – 0.65", "415 – 585", "240", "22"] },
          { cells: ["A387 Gr 11 Cl 2", "0.15", "0.30 – 0.60", "0.50", "0.035", "0.035", "1.00 – 1.50", "0.44 – 0.65", "515 – 690", "310", "22"] },
          { cells: ["A387 Gr 12 Cl 1", "0.15", "0.30 – 0.60", "0.50", "0.035", "0.035", "0.80 – 1.25", "0.44 – 0.65", "415 – 585", "240", "22"] },
          { cells: ["A387 Gr 12 Cl 2", "0.15", "0.30 – 0.60", "0.50", "0.035", "0.035", "0.80 – 1.25", "0.44 – 0.65", "450 – 585", "275", "22"] },
          { cells: ["A387 Gr 22 Cl 1", "0.15", "0.30 – 0.60", "0.50", "0.035", "0.035", "1.90 – 2.60", "0.87 – 1.13", "415 – 585", "240", "22"] },
          { cells: ["A387 Gr 22 Cl 2", "0.15", "0.30 – 0.60", "0.50", "0.035", "0.035", "1.90 – 2.60", "0.87 – 1.13", "515 – 690", "310", "22"] },
          { cells: ["16Mo3", "0.12 – 0.20", "0.40 – 0.90", "≤ 0.40", "≤ 0.025", "≤ 0.010", "0.25 – 0.35", "0.25 – 0.35", "450 – 590", "275", "22"] },
        ],
      },
    ],
    footnote:
      "Values shown are indicative. Chemical and mechanical requirements may vary with grade, thickness, heat treatment and applicable standard. Material supplied as per relevant standard and Mill Test Certificate (MTC).",
  },
  {
    id: "wear-resistant-steel-plates",
    slug: "wear-resistant-steel-plates",
    number: "06",
    name: "Wear Resistant / Abrasion Resistant Steel Plates",
    shortName: "Wear / Abrasion Plates",
    family: "plates",
    familyLabel: "Abrasion Resistant Plates",
    image: "/images/our-products/wear-resistant-plates.jpg",
    tagline: "Extreme-hardness 400–550 HBW quench-and-tempered plates for mining & earthmoving",
    description:
      "High-hardness steel plates engineered for applications exposed to severe abrasion and wear, including mining, quarrying, material handling, construction and earthmoving equipment.",
    highlights: ["QUARD & JFE EVERHARD", "ROCKSTAR & ROCKHARD", "PERDUR 400 / 450"],
    gradeGroups: [
      { standard: "QUARD", grades: "400 / 500 / 550" },
      { standard: "JFE EVERHARD", grades: "C400 / C450 / C500" },
      { standard: "ROCKSTAR", grades: "400 / 500" },
      { standard: "ROCKHARD", grades: "400 / 500" },
      { standard: "PERDUR", grades: "400 / 500" },
    ],
    tables: [
      {
        title: "Specifications — Abrasion & Impact Resistant Grades",
        groupHeaders: [
          { label: "Grade", colSpan: 1 },
          { label: "Chemical Composition (Typical %)", colSpan: 9 },
          { label: "Mechanical Properties (Typical)", colSpan: 4 },
        ],
        columns: [
          "Grade",
          "C",
          "Mn",
          "Si",
          "P",
          "S",
          "Cr",
          "Mo",
          "B",
          "Others",
          "Hardness HBW",
          "Tensile Strength (MPa)",
          "Yield Strength (MPa)",
          "Elongation (%)",
        ],
        rows: [
          { cells: ["QUARD 400", "0.17", "1.60", "0.60", "0.025", "0.010", "0.35", "0.30", "0.005", "-", "370 – 430", "~ 1,300", "~ 1,160", "10"] },
          { cells: ["QUARD 500", "0.30", "1.60", "0.80", "0.025", "0.010", "0.35", "0.50", "0.005", "-", "470 – 530*", "~ 1,700", "~ 1,500", "12"] },
          { cells: ["QUARD 550", "0.32", "1.60", "0.80", "0.025", "0.010", "0.40", "0.60", "0.005", "-", "520 – 580*", "~ 1,800", "~ 1,600", "12"] },
          { cells: ["JFE EVERHARD C400", "0.20", "1.60", "0.55", "0.030", "0.030", "0.40", "0.50", "0.004", "-", "400 ± 30", "~ 1,250", "~ 1,000", "10"] },
          { cells: ["JFE EVERHARD C450", "0.25", "1.60", "0.55", "0.030", "0.030", "0.40", "0.60", "0.004", "-", "450 ± 25", "~ 1,350", "~ 1,150", "11"] },
          { cells: ["JFE EVERHARD C500", "0.30", "1.60", "0.55", "0.030", "0.030", "0.40", "0.60", "0.005", "-", "500 ± 40", "~ 1,450", "~ 1,250", "12"] },
          { cells: ["ROCKSTAR 400", "0.18", "1.60", "0.70", "0.025", "0.010", "0.35", "0.25", "0.004", "-", "370 – 430", "~ 1,250", "~ 1,000", "10"] },
          { cells: ["ROCKSTAR 500", "0.30", "1.60", "0.55", "0.030", "0.030", "0.40", "0.60", "0.005", "-", "460 – 540", "~ 1,450", "~ 1,250", "12"] },
          { cells: ["ROCKHARD 400", "0.18", "1.60", "0.70", "0.025", "0.010", "0.35", "0.25", "0.004", "-", "370 – 430", "~ 1,250", "~ 1,000", "12"] },
          { cells: ["ROCKHARD 500", "0.30", "1.60", "0.55", "0.030", "0.030", "0.40", "0.25", "0.005", "-", "460 – 540", "~ 1,450", "~ 1,250", "12"] },
          { cells: ["PERDUR 400", "0.15", "1.50", "0.50", "0.025", "0.010", "0.35", "0.60", "0.004", "-", "370 – 430", "~ 1,200", "~ 1,000", "10"] },
          { cells: ["PERDUR 450", "0.25", "1.60", "0.60", "0.025", "0.010", "0.35", "0.60", "0.004", "-", "430 – 480", "~ 1,350", "~ 1,150", "11"] },
        ],
      },
    ],
    footnote:
      "Values shown are indicative and may vary with grade, thickness and manufacturer specification. Material supplied as per relevant standard and Mill Test Certificate (MTC).",
  },
  {
    id: "chequered-steel-plates",
    slug: "chequered-steel-plates",
    number: "07",
    name: "Chequered Steel Plates",
    shortName: "Chequered Plates",
    family: "plates",
    familyLabel: "Anti-Slip Flooring Plates",
    image: "/images/our-products/chequered-steel-plates.jpg",
    tagline: "IS 3502 anti-skid raised pattern plates for industrial platforms, stairways & floors",
    description:
      "Chequered steel plates provide a slip-resistant surface and are widely used for flooring, walkways, platforms, stairways and general industrial applications.",
    highlights: ["IS 3502 Standard", "3 – 12 mm Thickness", "Hot Rolled Pickled & Oiled"],
    gradeGroups: [
      {
        standard: "IS 3502",
        grades: "Material grades supplied as per applicable specification / requirement.",
      },
    ],
    tables: [
      {
        title: "Key Specifications — Dimensional Range & Finish",
        columns: ["Parameter", "Range", "Standard"],
        rows: [
          { cells: ["Thickness (mm)", "3 – 12", "IS 3502"] },
          { cells: ["Width (mm)", "1250 – 2500", "IS 3502"] },
          { cells: ["Length (mm)", "2500 – 6000", "IS 3502"] },
          { cells: ["Surface Pattern", "One side chequered", "As per applicable specification"] },
          { cells: ["Finish", "Hot rolled, pickled & oiled", "As per applicable specification"] },
        ],
      },
    ],
  },
  {
    id: "carbon-steel-plates",
    slug: "carbon-steel-plates",
    number: "08",
    name: "Carbon Steel Plates",
    shortName: "Carbon Steel Plates",
    family: "plates",
    familyLabel: "Medium Carbon Plates",
    image: "/images/our-products/carbon-steel-plates.jpg",
    tagline: "Medium carbon C45 / SAE 1050 plates for machinery, tooling & wear-prone parts",
    description:
      "Medium carbon steel plates are used for engineering components requiring strength and wear resistance. Mechanical properties depend on the grade, supply condition and heat treatment. Ideal for machinery parts, agricultural equipment components and general engineering applications.",
    highlights: ["C45 | SAE 1050", "DIN EN 10083 Reference", "Max 207 HB Soft Annealed"],
    gradeGroups: [
      {
        standard: "GRADES",
        grades: "C45  |  SAE 1050",
      },
    ],
    tables: [
      {
        title: "C45 — Chemical Composition (Reference composition % by mass)",
        columns: ["C", "Mn", "Si", "P", "S", "Cr"],
        rows: [
          { cells: ["0.42 – 0.50", "0.50 – 0.80", "< 0.40", "< 0.045", "< 0.045", "< 0.40"] },
        ],
      },
      {
        title: "C45 — Hardness",
        columns: ["Condition", "Hardness"],
        rows: [{ cells: ["Soft annealed (+A)", "207 HB maximum"] }],
      },
    ],
    footnote:
      "Reference: thyssenkrupp Materials Ibérica C45 datasheet (DIN EN 10083). Values shown apply to C45 only. Final specifications are subject to the applicable standard and mill test certificate.",
  },
  {
    id: "cold-rolled-coils",
    slug: "cold-rolled-coils",
    number: "09",
    name: "Cold Rolled Coils",
    shortName: "CR Coils",
    family: "coils",
    familyLabel: "Cold Rolled Steel Coils",
    image: "/images/our-products/cold-rolled-coils.jpg",
    tagline: "Precision surface finish & formability (ASTM A1008 CS / DS / DDS / EDDS)",
    description:
      "Cold rolled coils offer improved surface finish, dimensional accuracy and formability, making them suitable for automotive components, appliances, fabrication and general engineering applications.",
    highlights: ["ASTM A1008/A1008M", "0.30 – 3.00 mm Gauge", "Smooth, Bright Finish"],
    gradeGroups: [
      {
        standard: "ASTM A1008/A1008M",
        grades: "CS  |  DS  |  DDS  |  EDDS",
      },
    ],
    tables: [
      {
        title: "Key Specifications — Cold Rolled Coils",
        columns: ["Parameter", "Range / Details"],
        rows: [
          { cells: ["Thickness (mm)", "0.30 – 3.00"] },
          { cells: ["Width (mm)", "600 – 1,600"] },
          { cells: ["Coil Inner Diameter (mm)", "508 / 610"] },
          { cells: ["Coil Outer Diameter (mm)", "Up to 2,000"] },
          { cells: ["Surface Finish", "Smooth, bright finish"] },
          { cells: ["Standard", "ASTM A1008/A1008M"] },
          { cells: ["Designations", "CS, DS, DDS, EDDS"] },
          { cells: ["Applications", "Automotive, appliances, fabrication and general engineering"] },
        ],
      },
    ],
  },
  {
    id: "structural-steel-angles",
    slug: "structural-steel-angles",
    number: "10",
    name: "Structural Steel — Angles",
    shortName: "MS Equal Angles",
    family: "structural",
    familyLabel: "Structural Steel Sections",
    image: "/images/our-products/structural-angles.jpg",
    tagline: "Hot-rolled M.S. equal angles in IS 2062 E250 & E350 for towers, trusses & frames",
    description:
      "Structural steel sections are hot-rolled products manufactured in a range of profiles, including angles, channels and beams. MS Angles are widely used in building and bridge construction, industrial structures, fabrication, transmission towers, frames and general engineering applications.",
    highlights: ["IS 2062: E250 | E350", "40×40 to 150×150 mm", "3 to 25 mm Thicknesses"],
    gradeGroups: [{ standard: "IS 2062", grades: "E250  |  E350" }],
    tables: [
      {
        title: "Key Specifications — M.S. Equal Angles (Weight kg/m at thickness mm)",
        groupHeaders: [
          { label: "M.S. Equal Angles", colSpan: 1 },
          { label: "Weight (kg/m) at thickness (mm)", colSpan: 11 },
        ],
        columns: ["Size (mm)", "3", "4", "5", "6", "8", "10", "12", "16", "18", "20", "25"],
        rows: [
          { cells: ["40 × 40", "1.8", "2.4", "3.0", "3.5", "—", "—", "—", "—", "—", "—", "—"] },
          { cells: ["45 × 45", "2.1", "2.7", "3.4", "3.5", "—", "—", "—", "—", "—", "—", "—"] },
          { cells: ["50 × 50", "2.3", "3.0", "3.8", "4.5", "—", "—", "—", "—", "—", "—", "—"] },
          { cells: ["65 × 65", "—", "—", "4.9", "5.8", "7.7", "9.4", "—", "—", "—", "—", "—"] },
          { cells: ["75 × 75", "—", "—", "5.7", "6.8", "8.9", "11.0", "—", "—", "—", "—", "—"] },
          { cells: ["80 × 80", "—", "—", "—", "7.3", "9.6", "11.8", "14.0", "—", "—", "—", "—"] },
          { cells: ["90 × 90", "—", "—", "—", "8.2", "10.8", "13.4", "15.8", "—", "—", "—", "—"] },
          { cells: ["100 × 100", "—", "—", "—", "9.2", "12.1", "14.9", "17.7", "—", "—", "—", "—"] },
          { cells: ["110 × 110", "—", "—", "—", "—", "13.4", "16.5", "19.6", "24.2", "—", "—", "—"] },
          { cells: ["130 × 130", "—", "—", "—", "—", "15.9", "19.7", "23.4", "28.9", "—", "—", "—"] },
          { cells: ["150 × 150", "—", "—", "—", "—", "—", "22.8", "27.2", "35.8", "39.9", "11.1", "—"] },
        ],
      },
    ],
  },
  {
    id: "structural-steel-channel",
    slug: "structural-steel-channel",
    number: "11",
    name: "Channel",
    shortName: "MS Channels",
    family: "structural",
    familyLabel: "Structural Steel Sections",
    image: "/images/our-products/structural-channels.jpg",
    tagline: "ISMC MS Channels (75×40 to 400×100 mm) in IS 2062 E250 & E350",
    description:
      "MS Channels are widely used in industrial structures, building construction, bridges, fabrication and general engineering applications.",
    highlights: ["IS 2062: E250 | E350", "10 Standard Channel Sizes", "7.1 to 50.1 kg/m"],
    gradeGroups: [{ standard: "IS 2062", grades: "E250  |  E350" }],
    tables: [
      {
        title: "Key Specifications — MS Channel Size & Unit Weight",
        columns: ["Channel Size (mm)", "Weight (kg/m)"],
        rows: [
          { cells: ["75 × 40", "7.1"] },
          { cells: ["100 × 50", "9.6"] },
          { cells: ["125 × 65", "13.1"] },
          { cells: ["150 × 75", "16.8"] },
          { cells: ["175 × 75", "19.6"] },
          { cells: ["200 × 75", "22.3"] },
          { cells: ["250 × 80", "30.6"] },
          { cells: ["250 × 82", "34.2"] },
          { cells: ["300 × 90", "36.3"] },
          { cells: ["400 × 100", "50.1"] },
        ],
      },
    ],
  },
  {
    id: "structural-steel-beam",
    slug: "structural-steel-beam",
    number: "12",
    name: "Beam",
    shortName: "MS Beams",
    family: "structural",
    familyLabel: "Structural Steel Sections",
    image: "/images/our-products/structural-beams.jpg",
    tagline: "Heavy load-bearing MS I-Beams & H-Beams (100×70 to 600×210 mm)",
    description:
      "MS Beams are structural steel sections designed to efficiently withstand vertical loads and bending forces, making them suitable for a wide range of construction, infrastructure, industrial structures and fabrication.",
    highlights: ["IS 2062 E250 | E350", "16 Standard Beam Sizes", "11.2 to 123.0 kg/m"],
    gradeGroups: [{ standard: "IS GRADES", grades: "IS 2062 E250  |  E350" }],
    tables: [
      {
        title: "Specifications — MS Beam Size & Unit Weight",
        columns: ["Beam Size (mm)", "Weight (kg/m)"],
        rows: [
          { cells: ["100 × 70", "11.5"] },
          { cells: ["120 × 58", "11.2"] },
          { cells: ["125 × 70", "13.2"] },
          { cells: ["150 × 75", "15.0"] },
          { cells: ["150 × 150", "37.1"] },
          { cells: ["175 × 85", "19.5"] },
          { cells: ["175 × 100", "25.9"] },
          { cells: ["200 × 150", "52.05"] },
          { cells: ["225 × 110", "31.2"] },
          { cells: ["250 × 125", "37.3"] },
          { cells: ["300 × 140", "46.0"] },
          { cells: ["350 × 140", "52.4"] },
          { cells: ["400 × 140", "61.5"] },
          { cells: ["450 × 150", "72.4"] },
          { cells: ["500 × 180", "86.9"] },
          { cells: ["600 × 210", "123.0"] },
        ],
      },
    ],
  },
  {
    id: "round-bars",
    slug: "round-bars",
    number: "13",
    name: "Round Bars",
    shortName: "Round Bars",
    family: "bars",
    familyLabel: "Engineering Round Bars",
    image: "/images/our-products/round-bars.jpg",
    tagline: "Carbon, alloy, bearing, case-hardening & forging grade round bars",
    description:
      "Round bars available in carbon, alloy, bearing and case-hardening steel grades for machining, fabrication and engineering applications.",
    highlights: ["EN8 / EN9 / S355J2", "AISI 4140 & EN19", "52100, 20MnCr5 & ASTM A105"],
    gradeGroups: [
      { standard: "Carbon Steel Round Bars", grades: "C45 | EN8, C55 | EN9, S355J2" },
      { standard: "Alloy Steel Round Bars", grades: "AISI 4140, En19 / 709M40" },
      { standard: "Bearing Steel Round Bars", grades: "52100 / 100Cr6" },
      { standard: "Case-Hardening Steel Round Bars", grades: "20MnCr5" },
      { standard: "Forging / Pressure Component Grade", grades: "ASTM A105" },
    ],
    tables: [
      {
        title: "Specifications — Chemical Composition (Typical %)",
        groupHeaders: [
          { label: "Grade", colSpan: 1 },
          { label: "Chemical Composition (Typical %)", colSpan: 9 },
        ],
        columns: ["Grade", "C", "Mn", "Si", "S", "P", "Cr", "Mo", "Ni", "Others"],
        rows: [
          { cells: ["C45 / EN8", "0.42 - 0.50", "0.50 - 0.80", "≤0.40", "≤0.045", "≤0.025", "0.20 - 0.40", "—", "≤0.40", "—"] },
          { cells: ["C55 / EN9", "0.47 - 0.60", "0.70 - 1.00", "0.17 - 0.37", "≤0.035", "≤0.035", "≤0.25", "—", "≤0.25", "—"] },
          { cells: ["AISI 4140", "0.38 - 0.43", "0.75 - 1.00", "0.15 - 0.25", "≤0.040", "≤0.040", "0.80 - 1.10", "0.15 - 0.25", "—", "—"] },
          { cells: ["EN19 / 709M40", "0.35 - 0.42", "0.60 - 0.90", "0.10 - 0.35", "≤0.035", "≤0.035", "0.90 - 1.20", "0.15 - 0.30", "—", "—"] },
          { cells: ["S355J2", "≤0.22", "≤1.60", "≤0.55", "≤0.035", "≤0.035", "≤0.30", "—", "≤0.55", "—"] },
          { cells: ["52100 / 100Cr6", "0.93 - 1.05", "0.25 - 0.45", "0.15 - 0.35", "≤0.025", "≤0.025", "1.35 - 1.60", "—", "≤0.30", "—"] },
          { cells: ["20MnCr5", "0.17 - 0.24", "1.10 - 1.40", "0.17 - 0.37", "≤0.035", "≤0.035", "1.00 - 1.30", "—", "≤0.30", "—"] },
          { cells: ["ASTM A105", "≤0.35", "0.60 - 1.05", "0.10 - 0.35", "≤0.035", "≤0.035", "≤0.40", "≤0.12", "≤0.40", "—"] },
        ],
      },
    ],
  },
];
