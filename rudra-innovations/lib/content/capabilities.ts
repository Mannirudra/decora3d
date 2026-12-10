/**
 * PROCESS & INFRASTRUCTURE DATA — single source of truth for the
 * "Capabilities" section.
 *
 * Only processes Rudra actually offers are listed (no CNC machining or
 * sheet-metal fabrication services). Tool-room machines are used to build our
 * own tools, dies and moulds. ⚠ Machine envelopes / tolerances not yet supplied.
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
        envelope: "430 × 430 × 480 mm",
        tolerance: "± 0.2 mm",
        materials: "PLA, PETG, ABS, ASA, Nylon, CF-filled",
        inHouse: true,
      },
      {
        process: "Resin (MSLA)",
        equipment: "In-house resin (MSLA) printers",
        envelope: "180 × 230 × 120 mm",
        tolerance: "± 0.1 mm",
        materials: "Standard, tough, high-temp resins",
        inHouse: true,
      },
    ],
  },
  {
    id: "tooling",
    name: "Tool, Die & Mould",
    items: [
      {
        process: "Sheet-metal press tools & dies",
        equipment: "Strip layout, die design, DSI simulation, build in own tool room",
        envelope: "Blanking · piercing · forming · progressive",
        tolerance: "Per part drawing",
        materials: "Per tool specification",
        inHouse: true,
      },
      {
        process: "Injection moulds",
        equipment: "Complete mould: design, machining and assembly in own tool room",
        envelope: "Single & multi-cavity",
        tolerance: "Per part drawing",
        materials: "Per mould specification",
        inHouse: true,
      },
    ],
  },
  {
    id: "toolroom",
    name: "Tool Room",
    items: [
      {
        process: "Wire-cut EDM",
        equipment: "Wire-cut machine",
        envelope: "—",
        tolerance: "—",
        materials: "Hardened tool steels, punches, die inserts",
        inHouse: true,
      },
      {
        process: "Milling",
        equipment: "Milling machine",
        envelope: "—",
        tolerance: "—",
        materials: "Die plates, mould bases, holders",
        inHouse: true,
      },
      {
        process: "Surface grinding",
        equipment: "2 × surface grinders",
        envelope: "—",
        tolerance: "—",
        materials: "Die plates, punches, inserts",
        inHouse: true,
      },
      {
        process: "Turning",
        equipment: "Lathe",
        envelope: "—",
        tolerance: "—",
        materials: "Pillars, bushes, guide components",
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
  "3D printing",
  "Press tools & dies",
  "Injection moulds",
  "Wire-cut · milling · grinding",
  "Embedded & IoT",
];
