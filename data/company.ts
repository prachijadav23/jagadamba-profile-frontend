// Single source of truth for company facts used across the site.
// Sourced from the company's own brochure pages and certificates.
// Anything not verifiable there is explicitly marked "to be updated" —
// never invented.

export const company = {
  name: "Jagdamba Profile Pvt. Ltd.",
  nameShort: "Jagdamba Profile",
  nameUpper: "JAGDAMBA PROFILE PVT. LTD.",
  registeredAs: "Jagdamba Profile",
  registeredAsNote:
    "Udyam registration is held under \"Jagdamba Profile Private Limited\" (UDYAM-GJ-24-0255189); ISO 9001:2015 and GST are registered under \"Jagdamba Profile.\"",
  tagline: "Precision in Steel. Strength in Every Cut.",
  strapline: "Steel Shapes Stronger Industries",
  since: 2002,
  sinceLabel: "Serving Industry Since 2002",
  description:
    "Jagdamba Profile Pvt. Ltd. is a professionally managed steel stockholding, processing and supply company based in Vadodara, Gujarat, combining steel trading, CNC profile cutting and laser cutting under one roof.",
  philosophy: [
    "Right Material",
    "Accurate Processing",
    "Testing",
    "Traceability",
    "Safe Handling",
    "Reliable Delivery",
  ],
  address: {
    line1: "504/1/1, Jagdamba Profile Pvt Ltd",
    line2: "M.I. Estate, Makarpura GIDC, Vadodara, Gujarat 390010",
    full: "504/1/1, Jagdamba Profile Pvt Ltd, M.I. Estate, Makarpura GIDC, Vadodara, Gujarat 390010, India",
    short: "504/1/1, GIDC Makarpura, Vadodara",
    mapQuery: "504/1A GIDC Makarpura, Vadodara, Gujarat 390010",
  },
  email: "jagdambaprofile@gmail.com",
  phones: {
    office: ["8799617251", "8799617252"],
    inquiry: ["8799617254"],
    accounts: ["8799617253", "8799617255"],
    dispatch: ["8799617251"],
    production: ["9924475250"],
    sales: ["8799617254"],
    billing: ["8799617252"],
    tc: ["6354330965"],
    paymentFollowup: ["9099040117"],
    dilipbhai: ["9824025001"],
    ansh: ["6354330965"],
    landline: ["9099969507"],
  },
  whatsapp: "918799617254",
  whatsappDisplay: "+91 87996 17254",
  owners: [
    {
      name: "Dilipbhai Patel",
      title: "Owner & Managing Director",
      role: "Owner",
      phone: "9824025001",
      phoneDisplay: "+91 98240 25001",
      bio: "Founding leadership guiding overall operations, raw material procurement and client relations.",
      whatsapp: true,
    },
    {
      name: "Ansh Patel",
      title: "Owner & Director",
      role: "Owner",
      phone: "6354330965",
      phoneDisplay: "+91 63543 30965",
      bio: "Leading modern production, quality assurance, technical compliance and industrial growth.",
      whatsapp: true,
    },
  ],
  people: [
    {
      name: "Dilipbhai Patel",
      role: "Owner & Managing Director",
      department: "Leadership & Ownership",
      phones: ["9824025001"],
      whatsapp: true,
    },
    {
      name: "Ansh Patel",
      role: "Owner & Director",
      department: "Leadership & Ownership",
      phones: ["6354330965"],
      whatsapp: true,
    },
    {
      name: "Bhavesh Patel",
      role: "Dispatch",
      department: "Dispatch",
      phones: ["8799617251"],
      whatsapp: true,
    },
    {
      name: "Sanjay Patel",
      role: "Production",
      department: "Production",
      phones: ["9924475250"],
      whatsapp: true,
    },
    {
      name: "Kunj Darji",
      role: "Sales Department",
      department: "Sales Department",
      phones: ["8799617254"],
      whatsapp: true,
    },
    {
      name: "Sejal Madam",
      role: "Billing Department",
      department: "Billing Department",
      phones: ["8799617252"],
      whatsapp: true,
    },
    {
      name: "Vijay",
      role: "Accounts Manager",
      department: "Accounts Manager",
      phones: ["8799617253"],
      whatsapp: true,
    },
    {
      name: "Jayesh",
      role: "Assistant Accounts",
      department: "Assistant Accounts",
      phones: ["8799617255"],
      whatsapp: true,
    },
    {
      name: "Balubhai",
      role: "Payment Follow-up",
      department: "Payment Follow-up",
      phones: ["9099040117"],
      whatsapp: true,
    },
  ],
  registrations: {
    gst: "24AJGPP9863R1Z5",
    udyam: "UDYAM-GJ-24-0255189",
    udyamRegisteredOn: "15 October 2026",
    incorporationDate: "21 September 2026",
    enterpriseType: "Micro (Manufacturing)",
    majorActivity: "Manufacturing",
    nicCode: "25999 - Manufacture of other fabricated metal products n.e.c.",
    pan: "AAHCJ6202H",
    dic: "Vadodara (Gujarat)",
    msmeDfo: "Ahmedabad (Gujarat)",
    bankName: "ICICI Bank",
    ifsc: "ICIC0004312",
    iso: "ISO 9001:2015 — Certificate No. 25RN03AQ",
    isoValidUntil: "4 March 2028",
    isoScope: "Manufacturing & supply of M.S. & S.S. CNC profile cutting and trading of steel products",
    constitution: "Private Limited Company",
    cin: "Registered Private Limited Company",
  },
} as const;

// Verified Owners / Leadership
export const owners = [
  {
    name: "Dilipbhai Patel",
    title: "Owner & Managing Director",
    role: "Owner",
    phone: "9824025001",
    phoneDisplay: "+91 98240 25001",
    bio: "Founding leadership guiding overall operations, raw material procurement, and client relations.",
    whatsapp: true,
  },
  {
    name: "Ansh Patel",
    title: "Owner & Director",
    role: "Owner",
    phone: "6354330965",
    phoneDisplay: "+91 63543 30965",
    bio: "Leading modern production, quality assurance, technical compliance, and industrial growth.",
    whatsapp: true,
  },
] as const;

// Verified direct department contact list as per the company's official contact card
export const departmentContacts = [
  {
    department: "Dispatch",
    name: "Bhavesh Patel",
    phone: "8799617251",
    phoneDisplay: "+91 87996 17251",
    icon: "Truck",
  },
  {
    department: "Production",
    name: "Sanjay Patel",
    phone: "9924475250",
    phoneDisplay: "+91 99244 75250",
    icon: "Cog",
  },
  {
    department: "Sales Department",
    name: "Kunj Darji",
    phone: "8799617254",
    phoneDisplay: "+91 87996 17254",
    icon: "TrendingUp",
  },
  {
    department: "Billing Department",
    name: "Sejal Madam",
    phone: "8799617252",
    phoneDisplay: "+91 87996 17252",
    icon: "Receipt",
  },
  {
    department: "TC Department",
    name: "Ansh Patel",
    phone: "6354330965",
    phoneDisplay: "+91 63543 30965",
    icon: "ShieldCheck",
  },
  {
    department: "Accounts Manager",
    name: "Vijay",
    phone: "8799617253",
    phoneDisplay: "+91 87996 17253",
    icon: "Coins",
  },
  {
    department: "Assistant Accounts",
    name: "Jayesh",
    phone: "8799617255",
    phoneDisplay: "+91 87996 17255",
    icon: "Users",
  },
  {
    department: "Payment Follow-up",
    name: "Balubhai",
    phone: "9099040117",
    phoneDisplay: "+91 90990 40117",
    icon: "IndianRupee",
  },
] as const;

export type DepartmentContact = (typeof departmentContacts)[number];

// Infrastructure & capacity — figures appear consistently across every
// brochure page, so they're treated as the verified baseline.
export const stats = [
  { value: 2500, suffix: " MT", label: "Ready Steel Stock" },
  { value: 75000, suffix: "", label: "Sq. Ft. Factory Area" },
  { value: 8, suffix: "", label: "CNC Profile Cutting Machines" },
  { value: 5, suffix: "", label: "× 20 Ton EOT Cranes" },
] as const;

export const capacitySpecs = [
  { label: "Factory Area", value: "Approx. 75,000 Sq. Ft." },
  { label: "Ready Steel Stock", value: "Approx. 2,500 MT" },
  { label: "Ready Stock Thickness Range", value: "3 mm to 300 mm" },
  { label: "EOT Cranes", value: "5 Nos., 20 Ton capacity each" },
  { label: "CNC Profile Cutting Machines", value: "8 Nos." },
  { label: "CNC Machine Bed Size", value: "3000 mm × 12000 mm" },
  { label: "Profile Cutting Capacity", value: "Up to 350 mm thickness" },
  { label: "Material Handling", value: "Magnet / forklift / crane support" },
] as const;

export const whyChooseUs = [
  {
    title: "Serving the Industry Since 2002",
    body: "Two decades of steel stockholding and processing experience for engineering and manufacturing buyers.",
    icon: "History",
  },
  {
    title: "Large Ready Stock",
    body: "Approx. 2,500 MT of ready steel stock across a 3 mm to 300 mm thickness range.",
    icon: "Layers",
  },
  {
    title: "Everything Under One Roof",
    body: "Steel trading, CNC profile cutting and laser cutting handled at a single facility — no coordination across vendors.",
    icon: "Building2",
  },
  {
    title: "Heavy Material Handling",
    body: "5 Nos. 20-ton EOT cranes plus forklift and magnet support for safe, fast handling of heavy plate.",
    icon: "MoveVertical",
  },
  {
    title: "Advanced Processing",
    body: "8 CNC profile cutting machines with a 3000 × 12000 mm bed, plus high-power laser cutting and CNC drilling.",
    icon: "Cpu",
  },
  {
    title: "Documented Quality",
    body: "Mill Test Certificates, heat and plate number traceability, and UT support on requirement.",
    icon: "ShieldCheck",
  },
  {
    title: "Competitive, Fast Delivery",
    body: "Ready stock for immediate dispatch and coordinated local and outstation transport.",
    icon: "Truck",
  },
  {
    title: "Drawing-Based Cutting",
    body: "Customized profile cutting as per customer drawing / DXF, from base plates to finished components.",
    icon: "FileCode2",
  },
] as const;
