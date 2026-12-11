/**
 * COMPANY STORY & RECOGNITION — single source of truth for the About section.
 *
 * Facts below come from the founder and from the certificates on file
 * (World Manufacturing Congress & Awards, Siemens PLM, Indian Army letter).
 * The Army letter is NOT published or quoted (owner's decision).
 */

export const STATS = [
  { value: 2020, suffix: "", label: "Founded", description: "Started during the COVID-19 lockdown." },
  { value: 200, suffix: "+", label: "Projects delivered", description: "Product design, tooling, prototypes and electronics." },
  { value: 50, suffix: "+", label: "Customers", description: "Automotive, industrial equipment, defence and start-ups." },
  { value: 5, suffix: "", label: "Engineering verticals", description: "Design · AM · tooling · electronics · IoT & AI." },
] as const;

export interface Milestone {
  year: string;
  title: string;
  body: string;
}

export const MILESTONES: Milestone[] = [
  {
    year: "2016",
    title: "The engineer before the company",
    body: "Our founder, Manish Saini, certified as a Siemens NX Designer Certified Professional, four years before founding the company.",
  },
  {
    year: "2020",
    title: "Started in the lockdown",
    body: "When COVID-19 stalled supply chains, manufacturers still needed parts, fixtures and prototypes. Rudra Innovations began with CAD and 3D printers, making those locally and fast.",
  },
  {
    year: "Then",
    title: "From prints to products",
    body: "Customers came back with bigger problems: full product design, sheet-metal press tools and injection moulds, and control electronics for hydraulic equipment. We set up our own tool room — three VMCs, milling, EDM, surface grinding, radial drilling and a 35-tonne moulding machine for tryouts — to build those tools ourselves.",
  },
  {
    year: "2023",
    title: "Recognised as Most Iconic Organization",
    body: "World Manufacturing Congress & Awards, Mumbai.",
  },
  {
    year: "2024",
    title: "Working with the Indian Army",
    body: "Co-developed a Doppler-radar anti-collision device for gun-towing vehicles.",
  },
  {
    year: "2025–26",
    title: "Recognised for leadership in manufacturing",
    body: "Super Achiever Award (2025) and the award for Outstanding Contribution to the Electrical, Electronics & Engineering industry (2026), World Manufacturing Congress & Awards, Mumbai.",
  },
  {
    year: "Today",
    title: "200+ projects, 50+ customers",
    body: "ISO 9001 certified, with an engineering studio, print farm and tool room — taking products from concept to production.",
  },
];

export interface Recognition {
  src: string;
  alt: string;
  title: string;
  issuer: string;
  date: string;
  recipient: string;
}

export const RECOGNITION: Recognition[] = [
  {
    src: "/recognition/wmca-2026-e3-contribution.webp",
    alt: "Certificate: Award for Outstanding Contribution to the Engineering, Electronics & Electricals (E3) Industry, World Manufacturing Congress & Awards 2026",
    title: "Outstanding Contribution to the Electrical, Electronics & Engineering (E³) Industry",
    issuer: "World Manufacturing Congress & Awards",
    date: "Feb 2026 · Mumbai",
    recipient: "Manish Saini, Managing Director",
  },
  {
    src: "/recognition/wmca-2025-super-achiever.webp",
    alt: "Certificate: Super Achiever Award, World Manufacturing Congress & Awards 2025",
    title: "Super Achiever Award",
    issuer: "World Manufacturing Congress & Awards",
    date: "Feb 2025 · Mumbai",
    recipient: "Manish Saini, Managing Director",
  },
  {
    src: "/recognition/wmca-2023-most-iconic.webp",
    alt: "Certificate: Most Iconic Organization, World Manufacturing Congress & Awards 2023",
    title: "Most Iconic Organization",
    issuer: "World Manufacturing Congress & Awards",
    date: "Feb 2023 · Mumbai",
    recipient: "Rudra Innovations",
  },
  {
    src: "/recognition/siemens-nx-certified.webp",
    alt: "Siemens PLM Software certificate: NX Designer Certified Professional",
    title: "NX Designer Certified Professional",
    issuer: "Siemens PLM Software",
    date: "2016 · NX 10",
    recipient: "Manish Saini",
  },
];
