/**
 * PROCESS & INFRASTRUCTURE DATA — single source of truth for the
 * "Capabilities" section.
 *
 * Only processes Rudra actually offers are listed (no CNC machining or
 * sheet-metal fabrication services). Tool-room machines are used to build our
 * own tools, dies and moulds. Machine list from the factory equipment sheet.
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
        process: "CNC vertical machining",
        equipment: "3 × VMC — Haas, Kaizen's, Zico",
        envelope: "Tables 700 × 350 · 1000 × 600 · 1200 × 700 mm",
        tolerance: "—",
        materials: "Die plates, mould cores & cavities, electrodes",
        inHouse: true,
      },
      {
        process: "Milling",
        equipment: "Milling machine — Precicut",
        envelope: "Table 1200 × 350 mm",
        tolerance: "—",
        materials: "Die sets, mould bases, holders",
        inHouse: true,
      },
      {
        process: "EDM",
        equipment: "EDM — Parul",
        envelope: "Table 350 × 200 mm",
        tolerance: "—",
        materials: "Hardened inserts, mould details",
        inHouse: true,
      },
      {
        process: "Surface grinding",
        equipment: "Surface grinder — Ramana",
        envelope: "Table 500 × 300 mm",
        tolerance: "—",
        materials: "Die plates, punches, inserts",
        inHouse: true,
      },
      {
        process: "Radial drilling",
        equipment: "Radial drill — P'Parmar",
        envelope: "500 × 500 mm",
        tolerance: "—",
        materials: "Die sets, mould plates",
        inHouse: true,
      },
      {
        process: "Mould tryout & short runs",
        equipment: "Vertical injection moulding machine — Supermax, 35 T",
        envelope: "Platen 350 × 350 × 350 mm · 90 g shot",
        tolerance: "—",
        materials: "Thermoplastics, insert moulding",
        inHouse: true,
      },
      {
        process: "Inspection",
        equipment: "Surface table — Luthra",
        envelope: "1000 × 500 × 150 mm",
        tolerance: "—",
        materials: "Tool & part layout and inspection",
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
        equipment: "Advanced surfacing & solid modelling",
        envelope: "Full-vehicle assemblies",
        tolerance: "GD&T on all drawings",
        materials: "GFRP, PETG, PU, AA6082, steels",
        inHouse: true,
      },
      {
        process: "Reverse Engineering",
        equipment: "Physical part → measured and rebuilt as editable CAD",
        envelope: "Components, housings, legacy spares",
        tolerance: "Per measurement method",
        materials: "Any",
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

/** Tool-room machines (photos from the factory equipment sheet — low resolution) */
export const TOOLROOM_PHOTOS: LabPhoto[] = [
  { src: "/toolroom/vmc-1.webp", alt: "Vertical machining centre in the Rudra tool room", caption: "VMC" },
  { src: "/toolroom/vmc-2.webp", alt: "Kaizen's vertical machining centre", caption: "VMC" },
  { src: "/toolroom/vmc-3.webp", alt: "Vertical machining centre", caption: "VMC" },
  { src: "/toolroom/milling.webp", alt: "Milling machine", caption: "Milling" },
  { src: "/toolroom/edm.webp", alt: "EDM machine", caption: "EDM" },
  { src: "/toolroom/surface-grinder.webp", alt: "Surface grinder", caption: "Surface grinder" },
  { src: "/toolroom/radial-drill.webp", alt: "Radial drill machine", caption: "Radial drill" },
  { src: "/toolroom/vertical-injection-moulding.webp", alt: "35 tonne vertical injection moulding machine", caption: "Moulding 35 T" },
  { src: "/toolroom/surface-table.webp", alt: "Inspection surface table with height gauge", caption: "Surface table" },
];

export const ENGINEERING_STACK = [
  "Industrial sketching",
  "Advanced surfacing",
  "Solid modelling",
  "Reverse engineering",
  "GD&T",
  "Die structural FEA",
  "3D printing",
  "Press tools & dies",
  "Injection moulds",
  "VMC · EDM · grinding",
  "Embedded & IoT",
];
