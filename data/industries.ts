export const industries = [
  {
    name: "Pressure Vessel & Boiler",
    icon: "Gauge",
    note: "Boiler-quality and pressure vessel plate, including SA516 grades.",
    image: "/images/industries/pressure-vessel-2.jpg",
  },
  {
    name: "Heavy Engineering",
    icon: "Cog",
    note: "Structural and machine components cut to drawing.",
    image: "/images/industries/heavy-engineering-2.jpg",
  },
  {
    name: "Power Plant & Energy",
    icon: "Factory",
    note: "Plate and profile-cut parts for power generation equipment.",
    image: "/images/industries/power-plant-2.jpg",
  },
  {
    name: "Oil & Gas Fabrication",
    icon: "Flame",
    note: "Fabrication-grade plate for oil & gas equipment builders.",
    image: "/images/industries/oil-gas-2.jpg",
    focus: "object-top",
  },
  {
    name: "Cement & Mining",
    icon: "Mountain",
    note: "Wear-resistant and high-strength plate for abrasive duty.",
    image: "/images/industries/cement-mining-2.jpg",
  },
  {
    name: "Structural & Infrastructure",
    icon: "Building2",
    note: "Structural steel plate for infrastructure projects.",
    image: "/images/industries/structural-2.jpg",
  },
  {
    name: "Material Handling & Cranes",
    icon: "MoveVertical",
    note: "Components for cranes and material-handling equipment.",
    image: "/images/industries/cranes-2.jpg",
  },
  {
    name: "OEM & Machinery Manufacturing",
    icon: "Settings2",
    note: "Drawing-based components for machine builders and OEMs.",
    image: "/images/industries/oem-2.jpg",
  },
] as const;

export const applications = [
  "Base Plates",
  "Connection Plates",
  "Machine Components",
  "Structural Components",
  "Rings",
  "Flanges",
  "Circles",
  "Heavy Engineering Parts",
  "Pressure Vessel Components",
  "Fabrication Parts",
  "Wear Parts",
  "Custom Profiles",
] as const;

export const applicationImages: Record<(typeof applications)[number], string> = {
  "Base Plates": "/images/applications/base-plates.jpg",
  "Connection Plates": "/images/applications/connection-plates.jpg",
  "Machine Components": "/images/applications/machine-components.jpg",
  "Structural Components": "/images/applications/structural-components.jpg",
  Rings: "/images/applications/rings.jpg",
  Flanges: "/images/applications/flanges.jpg",
  Circles: "/images/applications/circles.jpg",
  "Heavy Engineering Parts": "/images/applications/heavy-parts.jpg",
  "Pressure Vessel Components": "/images/applications/vessel-parts.jpg",
  "Fabrication Parts": "/images/applications/fabrication-parts.jpg",
  "Wear Parts": "/images/applications/wear-parts.jpg",
  "Custom Profiles": "/images/applications/custom-profiles.jpg",
};
