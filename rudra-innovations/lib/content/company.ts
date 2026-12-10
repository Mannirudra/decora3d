/** Official company details — single source for navbar, footer, contact and SEO. */
export const COMPANY = {
  name: "Rudra Innovations",
  tagline: "Engineering Possibilities",
  url: "https://www.rudrainnovations.com",
  email: "info@rudrainnovations.com",
  phoneDisplay: "+91 79821 63963",
  phoneE164: "+917982163963",
  whatsapp: "https://wa.me/917982163963",
  address: {
    line1: "1st Floor, Above ICICI Bank",
    line2: "Sector 88, Harsaru",
    city: "Gurgaon",
    region: "Haryana",
    postalCode: "122001",
    country: "IN",
  },
  gstin: "06DYCPS2123F1ZP",
  linkedin: "https://www.linkedin.com/company/90907680",
  verticals: [
    "Automotive Engineering",
    "Product Design & Development",
    "Tools & Mould Manufacturing",
    "IoT Solutions for Industry 4.0",
    "AI for Manufacturing",
  ],
} as const;

export const ADDRESS_ONE_LINE = `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.city}, ${COMPANY.address.region} ${COMPANY.address.postalCode}`;
