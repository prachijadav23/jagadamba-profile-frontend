export type NavChild = { label: string; href: string; blurb?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Our Products",
    href: "/our-products",
    children: [
      { label: "All Products (13 Categories)", href: "/our-products" },
      { label: "Hot Rolled & Cold Rolled Coils", href: "/our-products#hot-rolled-coils" },
      { label: "Mild, High Tensile & Boiler Plates", href: "/our-products#mild-steel-plates" },
      { label: "Alloy, Wear & Chequered Plates", href: "/our-products#alloy-steel-plates" },
      { label: "Structural Angles, Channels & Beams", href: "/our-products#structural-steel-angles" },
      { label: "Engineering Round Bars", href: "/our-products#round-bars" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "CNC Profile Cutting", href: "/services/cnc-profile-cutting" },
      { label: "Fiber Laser Cutting", href: "/services/laser-cutting" },
      { label: "CNC Drilling & Flanges", href: "/services/cnc-drilling" },
      { label: "Heavy Plate Cutting", href: "/services/heavy-plate-cutting" },
      { label: "Ultrasonic UT Testing", href: "/services/ut-testing" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Machinery", href: "/machinery" },
  { label: "Grades", href: "/grades" },
  { label: "Quality & UT", href: "/quality" },
  { label: "Contact", href: "/contact" },
];


export const footerColumns: { title: string; links: NavChild[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Quality & UT", href: "/quality" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Products & Services",
    links: [
      { label: "Our Products", href: "/our-products" },
      { label: "Steel Plates", href: "/products/steel-plates" },
      { label: "Steel Makes", href: "/products/steel-makes" },
      { label: "CNC Profile Cutting", href: "/services/cnc-profile-cutting" },
      { label: "Laser Cutting", href: "/services/laser-cutting" },
      { label: "Machinery", href: "/machinery" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Grades & Technical Data", href: "/grades" },
      { label: "Industries We Serve", href: "/industries" },
      { label: "Transport & Logistics", href: "/transport" },
      { label: "Downloads & Certifications", href: "/downloads" },
    ],
  },
  {
    title: "Get a Quote",
    links: [
      { label: "Stock Enquiry", href: "/stock-enquiry" },
      { label: "Request a Quote", href: "/quote" },
      { label: "Contact Sales", href: "/contact" },
    ],
  },
];
