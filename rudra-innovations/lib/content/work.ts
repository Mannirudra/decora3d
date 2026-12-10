/**
 * REAL PROJECT GALLERY — single source of truth for the "Work" section.
 *
 * To add a photo:
 *   1. Put the image in  public/work/  (JPG/WebP, ~2000px wide, < 500 KB).
 *   2. Set `image: "/work/<file-name>.jpg"` on the entry below.
 * Entries without an image render an engineered placeholder panel.
 *
 * Only publish facts you can stand behind (client approval for names/photos,
 * measured results). Leave `result` empty rather than estimating.
 */

export type WorkCategory =
  | "Product Design"
  | "Additive Manufacturing"
  | "Sheet Metal"
  | "Tooling"
  | "CNC"
  | "Electronics & IoT";

export interface WorkItem {
  slug: string;
  title: string;
  category: WorkCategory;
  /** One line: what was delivered */
  summary: string;
  /** Public path under /public, e.g. "/work/hydrasense-install.jpg" */
  image?: string;
  /** Short key–value facts shown on hover / expanded card */
  facts: { label: string; value: string }[];
  /** Optional measured outcome, e.g. "Lead time cut from 6 to 2 weeks" */
  result?: string;
  /** Span two columns in the grid (use for your strongest 1–2 images) */
  featured?: boolean;
}

// PLACEHOLDER ENTRIES — replace titles/facts with your actual projects.
export const WORK: WorkItem[] = [
  {
    slug: "hydrasense-install",
    title: "HydraSense — Press Safety Retrofit",
    category: "Electronics & IoT",
    summary: "Hydraulic press safety and monitoring system, designed and installed in-house.",
    facts: [
      { label: "Scope", value: "Design · Electronics · Install" },
      { label: "Platform", value: "Embedded + IIoT" },
    ],
    featured: true,
  },
  {
    slug: "sheet-metal-enclosure",
    title: "Sheet Metal Enclosure",
    category: "Sheet Metal",
    summary: "Flat-pattern development, bend sequencing and tool design for a production enclosure.",
    facts: [
      { label: "Process", value: "Laser · Bending · Welding" },
      { label: "Material", value: "CRCA / SS" },
    ],
  },
  {
    slug: "injection-mould-tool",
    title: "Injection Mould Tool",
    category: "Tooling",
    summary: "Mould design and DFM review for a moulded plastic housing.",
    facts: [
      { label: "Process", value: "Mould design · Flow analysis" },
      { label: "Material", value: "PP / ABS" },
    ],
  },
  {
    slug: "functional-prototype",
    title: "Functional Prototype",
    category: "Additive Manufacturing",
    summary: "Print-ready redesign and functional prototype for fit and assembly validation.",
    facts: [
      { label: "Process", value: "FDM / Resin" },
      { label: "Material", value: "PETG · ABS · Nylon" },
    ],
    featured: true,
  },
  {
    slug: "cnc-fixture",
    title: "Machined Fixture",
    category: "CNC",
    summary: "Workholding fixture designed and machined for repeatable production setup.",
    facts: [
      { label: "Process", value: "CNC milling" },
      { label: "Material", value: "Al 6061 / EN8" },
    ],
  },
  {
    slug: "product-concept",
    title: "Consumer Product Concept",
    category: "Product Design",
    summary: "Industrial design through engineering CAD and prototype for a new product.",
    facts: [
      { label: "Scope", value: "ID · CAD · Prototype" },
      { label: "Tools", value: "FreeCAD · Rendering" },
    ],
  },
];
