/**
 * Single source of truth for school facts, contact details and fee rows.
 * Content sourced from www.efapublicschool.com — update here to change it everywhere.
 */

export const site = {
  name: "E.F.A. Public School",
  shortName: "EFA Public School",
  tagline: "Cultivating Excellence, Ingenuity and Creativity",
  url: "https://www.efapublicschool.com",
  foundedYear: 2012,
  foundedDate: "2012-03",
  affiliation: {
    board: "CBSE",
    number: "330960",
    udise: "10310905703",
  },
  address: {
    street: "Jangalchhera, Mahuar, Sahuka P.O.",
    locality: "Ramgarh",
    district: "Kaimur (Bhabua)",
    region: "Bihar",
    postalCode: "821110",
    country: "IN",
    /** short single-line form used across the design */
    short: "Ramgarh, District Kaimur (Bhabua), Bihar — 821110",
    full: "Jangalchhera, Mahuar, Sahuka P.O., Ramgarh, District Kaimur (Bhabua), Bihar — 821110",
  },
  phone: {
    main: "+91-7654265055",
    mainHref: "tel:+917654265055",
    admissions: "+91-8969464191",
    admissionsHref: "tel:+918969464191",
    whatsappHref: "https://wa.me/918969464191",
  },
  email: {
    info: "info@efapublicschool.com",
    principal: "principal@efapublicschool.com",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=E.F.A.+Public+School+Jangalchhera+Mahuar+Ramgarh+Kaimur+Bihar+821110",
  officeHours: [
    { days: "Monday – Friday", time: "8:00 AM – 2:00 PM" },
    { days: "Saturday", time: "8:00 AM – 12:00 PM" },
    { days: "Sunday", time: "Closed", closed: true },
  ],
} as const;

/** Fee amounts are pending from the school office — "₹ —" until supplied. */
export const feeRows = [
  { group: "Pre-Primary", amount: "₹ —" },
  { group: "Classes I–V", amount: "₹ —" },
  { group: "Classes VI–VIII", amount: "₹ —" },
  { group: "Classes IX–X", amount: "₹ —" },
] as const;

export const feeTable = [
  {
    stage: "Pre-Primary",
    rows: [
      { className: "Nursery", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
      { className: "LKG", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
      { className: "UKG", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
    ],
  },
  {
    stage: "Primary & Preparatory",
    rows: [
      { className: "Classes I–II", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
      { className: "Classes III–V", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
    ],
  },
  {
    stage: "Middle",
    rows: [
      { className: "Classes VI–VIII", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
    ],
  },
  {
    stage: "Secondary",
    rows: [
      { className: "Class IX", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
      { className: "Class X", admission: "₹ —", annual: "₹ —", tuition: "₹ —", total: "₹ —" },
    ],
  },
] as const;

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

/** CBSE mandatory public disclosure documents (hosted locally in /public/documents). */
export const disclosureDocs = [
  { label: "Affiliation Letter", file: "/documents/affiliation-letter.pdf", group: "Affiliation & Recognition" },
  { label: "Recognition Certificate", file: "/documents/recognition-certificate.pdf", group: "Affiliation & Recognition" },
  { label: "NOC (State Government)", file: "/documents/noc.pdf", group: "Affiliation & Recognition" },
  { label: "Trust Deed", file: "/documents/trust-deed.pdf", group: "Trust & Management" },
  { label: "Gift Deed", file: "/documents/gift-deed.pdf", group: "Trust & Management" },
  { label: "Land Certificate", file: "/documents/land-certificate.pdf", group: "Trust & Management" },
  { label: "School Management Committee (SMC)", file: "/documents/smc-members.pdf", group: "Committees" },
  { label: "Parent Teacher Association (PTA)", file: "/documents/pta-list.pdf", group: "Committees" },
  { label: "Internal Complaints Committee", file: "/documents/internal-complaints-committee.pdf", group: "Committees" },
  { label: "Building Safety Certificate", file: "/documents/building-certificate.pdf", group: "Safety & Infrastructure" },
  { label: "Fire Safety Certificate", file: "/documents/fire-safety-certificate.pdf", group: "Safety & Infrastructure" },
  { label: "Water Test Report", file: "/documents/water-test-report.pdf", group: "Safety & Infrastructure" },
  { label: "Water, Health & Sanitation", file: "/documents/water-test.pdf", group: "Safety & Infrastructure" },
  { label: "Annual Academic Calendar", file: "/documents/academic-calendar.pdf", group: "Academics" },
  { label: "School Prospectus", file: "/documents/prospectus.pdf", group: "Academics" },
] as const;
