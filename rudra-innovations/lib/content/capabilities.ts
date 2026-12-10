/**
 * PROCESS & INFRASTRUCTURE DATA — single source of truth for the
 * "Capabilities" section.
 *
 * ⚠ PLACEHOLDER VALUES. Figures below are process-typical industry ranges,
 * NOT a statement of Rudra's installed equipment. Replace every row with your
 * actual machines, envelopes and tolerances before going live. Delete rows for
 * processes you subcontract, or set `inHouse: false` so they are labelled
 * "Partner network".
 */

export interface Capability {
  process: string;
  /** What the equipment is, generically (avoid model names unless owned) */
  equipment: string;
  /** Max part envelope, e.g. "300 × 300 × 400 mm" */
  envelope: string;
  /** Typical achievable tolerance — confirmed per drawing at quote */
  tolerance: string;
  materials: string;
  inHouse: boolean;
}

export interface CapabilityGroup {
  id: string;
  name: string;
  items: Capability[];
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "additive",
    name: "Additive",
    items: [
      {
        process: "FDM / FFF",
        equipment: "In-house FDM print farm + large-format FDM",
        envelope: "300 × 300 × 400 mm",
        tolerance: "± 0.2 mm",
        materials: "PLA, PETG, ABS, ASA, Nylon, CF-filled",
        inHouse: true,
      },
      {
        process: "Resin (MSLA)",
        equipment: "In-house resin (MSLA) printers",
        envelope: "220 × 125 × 250 mm",
        tolerance: "± 0.1 mm",
        materials: "Standard, tough, high-temp resins",
        inHouse: true,
      },
    ],
  },
  {
    id: "subtractive",
    name: "Machining",
    items: [
      {
        process: "CNC Milling",
        equipment: "3-axis VMC",
        envelope: "600 × 400 × 400 mm",
        tolerance: "± 0.02 mm",
        materials: "Aluminium, MS, EN8, SS, engineering plastics",
        inHouse: false,
      },
      {
        process: "CNC Turning",
        equipment: "CNC lathe",
        envelope: "Ø 250 × 400 mm",
        tolerance: "± 0.02 mm",
        materials: "Aluminium, MS, brass, SS",
        inHouse: false,
      },
    ],
  },
  {
    id: "sheet-metal",
    name: "Sheet Metal",
    items: [
      {
        process: "Laser Cutting",
        equipment: "Fibre laser",
        envelope: "3000 × 1500 mm sheet",
        tolerance: "± 0.1 mm",
        materials: "MS up to 12 mm, SS up to 6 mm, Al",
        inHouse: false,
      },
      {
        process: "Bending & Press Tools",
        equipment: "CNC press brake · progressive / compound tools",
        envelope: "Up to 2500 mm bend length",
        tolerance: "± 0.5° / ± 0.2 mm",
        materials: "CRCA, HR, SS, Al",
        inHouse: false,
      },
    ],
  },
  {
    id: "tooling",
    name: "Tooling & Simulation",
    items: [
      {
        process: "Press Tool Design",
        equipment: "Die design + die structural integrity (DSI) FEA",
        envelope: "Upper die · punch · lower die",
        tolerance: "Per part drawing",
        materials: "Per tool specification",
        inHouse: true,
      },
      {
        process: "Injection Mould Design",
        equipment: "CAD + flow analysis",
        envelope: "Single & multi-cavity tools",
        tolerance: "Per part drawing",
        materials: "P20, H13, NAK80 tool steels",
        inHouse: true,
      },
    ],
  },
  {
    id: "design",
    name: "Design",
    items: [
      {
        process: "Industrial Design",
        equipment: "Hand sketching · surfacing · rendering",
        envelope: "Vehicles, accessories, enclosures",
        tolerance: "—",
        materials: "Plastics, composites, sheet metal",
        inHouse: true,
      },
      {
        process: "Mechanical Design",
        equipment: "SolidWorks surface & solid modelling",
        envelope: "Full-vehicle assemblies",
        tolerance: "GD&T on all drawings",
        materials: "GFRP, PETG, PU, AA6082, steels",
        inHouse: true,
      },
    ],
  },
  {
    id: "electronics",
    name: "Electronics & IoT",
    items: [
      {
        process: "Embedded & PCB Design",
        equipment: "Schematic, layout, firmware, bring-up",
        envelope: "Up to 4-layer boards",
        tolerance: "—",
        materials: "ESP32, STM32, industrial I/O, Modbus",
        inHouse: true,
      },
    ],
  },
];

/** Short engineering-stack strip shown above the table */
export interface LabPhoto {
  src: string;
  alt: string;
  caption: string;
}

/** Photos of our own facility, Sector 88, Gurgaon */
export const LAB_PHOTOS: LabPhoto[] = [
  { src: "/lab/print-farm.webp", alt: "Rack of FDM 3D printers in the Rudra print farm", caption: "FDM print farm" },
  { src: "/lab/large-format-fdm.webp", alt: "Large-format FDM printer alongside desktop printers", caption: "Large-format FDM" },
  { src: "/lab/electronics-bench.webp", alt: "Engineer wiring control units at the electronics bench", caption: "Electronics assembly" },
  { src: "/lab/studio.webp", alt: "Rudra Innovations studio wall with red brand wall and mural", caption: "Studio · Gurgaon" },
];

export const ENGINEERING_STACK = [
  "Industrial sketching",
  "SolidWorks",
  "Surface modelling",
  "GD&T",
  "Die structural FEA",
  "Mould-flow",
  "3D printing",
  "CNC",
  "Embedded & IoT",
];
