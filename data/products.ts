export const materialCategories = [
  {
    name: "Carbon Steel Plates",
    grades: "IS 2062 E250 / E350 / E450",
    note: "General structural and fabrication grade plate.",
  },
  {
    name: "Structural Steel Plates",
    grades: "S355JR / S355J0 / S355J2 / S355J2+N",
    note: "EN 10025-2 structural grades for engineering fabrication.",
  },
  {
    name: "Boiler & Pressure Vessel Plates",
    grades: "SA516 Gr. 60 / 65 / 70",
    note: "ASME SA-516 grades for pressure vessel and boiler work.",
  },
  {
    name: "Alloy & Engineering Steel",
    grades: "C45, EN19, ST52-3",
    note: "Carbon and alloy steel for machined and engineered components.",
  },
  {
    name: "High Strength / Wear Resistant Plates",
    grades: "Hardox 400 / 500, NM 400 / 500, 690QL",
    note: "For heavy wear, mining and earthmoving applications.",
  },
  {
    name: "Special Grade Steel Plates",
    grades: "As per customer requirement",
    note: "Additional grades sourced against confirmed order requirement.",
  },
  {
    name: "Imported Steel Plates",
    grades: "China-origin / imported material",
    note: "Availability subject to grade, size, thickness and stock.",
  },
] as const;

export const steelMakes = [
  {
    name: "Jindal Steel and Power",
    logo: "/mills/jindal.png",
    note: "Primary domestic mill source for heavy structural, high-tensile and boiler quality plates.",
  },
  {
    name: "Tata Steel",
    logo: "/mills/tata.png",
    note: "Premium industrial grade plates with comprehensive chemical and mechanical traceability.",
  },
  {
    name: "JSW Steel",
    logo: "/mills/jsw.png",
    note: "Primary domestic mill source with tight thickness tolerances and high tensile grades.",
  },
  {
    name: "SAIL",
    logo: "/mills/sail.png",
    note: "Steel Authority of India Limited — PSU certified prime plates with complete MTC.",
  },
  {
    name: "AM/NS India",
    logo: "/mills/amns.png",
    note: "ArcelorMittal Nippon Steel India — specialized heavy plate and structural grades.",
  },
  {
    name: "Posco India",
    logo: "/mills/posco.png",
    note: "Leading global mill providing certified alloy, structural and engineering steel grades.",
  },
  {
    name: "NMDC Steel Limited",
    logo: "/mills/nmdc.png",
    note: "State-of-the-art public sector steel plant delivering high-grade structural and HR steel plates.",
  },
  {
    name: "Evonith Steel",
    logo: "/mills/evonith.png",
    note: "High-integrity steel manufacturer supplying quality plates for structural and industrial applications.",
  },
  {
    name: "Namco Steel",
    logo: "/mills/namco.svg",
    note: "Trusted industrial steel manufacturer offering reliable heavy plate and fabrication material.",
  },
  {
    name: "China Steel",
    logo: "/mills/chinasteel.png",
    note: "China Steel Corporation — certified imported plate for structural and engineering grades.",
  },
  {
    name: "Uttam",
    logo: "/mills/uttam.png",
    note: "Uttam — domestic mill source for plate used in fabrication and structural work.",
  },
] as const;

export const globalPartners = [
  {
    name: "NISCO",
    logo: "/mills/nisco.svg",
    note: "Nanjing Iron & Steel Co. — international heavy plate and specialty steel manufacturer.",
  },
  {
    name: "KOBELCO",
    logo: "/mills/kobelco.svg",
    note: "Kobe Steel — Japanese prime steel manufacturer for high-grade industrial applications.",
  },
  {
    name: "DILLINGER",
    logo: "/mills/dillinger.png",
    note: "Dillinger Hütte — European leader in extra-thick heavy steel plates.",
  },
  {
    name: "Hyundai Steel",
    logo: "/mills/hyundai-steel.svg",
    note: "Hyundai Steel — South Korean integrated mill for structural and heavy plates.",
  },
  {
    name: "JFE Steel",
    logo: "/mills/jfe.svg",
    note: "JFE Steel Corporation — Japanese specialty and high-strength steel plates.",
  },
  {
    name: "Nippon Steel",
    logo: "/mills/nippon-steel.svg",
    note: "Nippon Steel — global benchmark for precision engineering and structural grades.",
  },
  {
    name: "Wuyang Steel",
    logo: "/mills/wuyang-steel.svg",
    note: "HBIS Wuyang Iron & Steel — specialist in wide and thick carbon/alloy plates.",
  },
  {
    name: "CITIC Pacific Special Steel",
    logo: "/mills/citic-pacific.svg",
    note: "CITIC Pacific Special Steel — high-grade alloy and special steel manufacturer.",
  },
  {
    name: "Benxi Steel Group",
    logo: "/mills/benxi-steel.svg",
    note: "Benxi Steel Group Corporation — major integrated flat steel producer.",
  },
  {
    name: "POSCO",
    logo: "/mills/posco.png",
    note: "POSCO — global leader in structural, boiler and engineering steel plates.",
  },
  {
    name: "NLMK",
    logo: "/mills/nlmk.svg",
    note: "NLMK Group — international producer of heavy plates and flat rolled steel.",
  },
  {
    name: "FHS",
    logo: "/mills/fhs.svg",
    note: "Formosa Ha Tinh Steel Corporation — integrated hot-rolled and structural steel mill.",
  },
  {
    name: "thyssenkrupp",
    logo: "/mills/thyssenkrupp.svg",
    note: "thyssenkrupp — German engineering and high-performance steel materials.",
  },
] as const;

export const stockRange = [
  { label: "Plate Thickness", value: "3 mm to 350 mm" },
  { label: "Standard Widths", value: "1250 / 1500 / 2000 / 2500 / 3000 mm" },
  { label: "Standard Lengths", value: "6000 / 8000 / 10000 / 12000 mm" },
  { label: "Supply Form", value: "Full plates, cut plates, profile-cut parts" },
  {
    label: "Delivery Condition",
    value: "As rolled / Normalized / N / Special grades subject to availability",
  },
  { label: "Documentation", value: "Mill Test Certificate / TC available" },
] as const;
