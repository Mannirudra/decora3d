/**
 * PROJECT GALLERY — single source of truth for the "Work" section.
 *
 * Images live in public/work/<slug>/<n>.webp (first image = card cover).
 * To add a project: create the folder, export images as WebP (~1600px wide),
 * and add an entry below. Only publish what the client has cleared.
 */

export const WORK_CATEGORIES = [
  "Defence",
  "Automotive",
  "Industrial Design",
  "Tooling & Simulation",
  "Machines & Prototypes",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export interface WorkImage {
  src: string;
  alt: string;
  caption?: string;
  /** "contain" for CAD renders / boards on white, "cover" for photos */
  fit?: "contain" | "cover";
}

export interface WorkItem {
  slug: string;
  title: string;
  category: WorkCategory;
  summary: string;
  images: WorkImage[];
  facts: { label: string; value: string }[];
  /** Measured outcome only — leave undefined rather than estimate */
  result?: string;
  /** Spans two grid columns */
  featured?: boolean;
}

const img = (slug: string, n: number, alt: string, caption?: string, fit: WorkImage["fit"] = "contain"): WorkImage => ({
  src: `/work/${slug}/${n}.webp`,
  alt,
  caption,
  fit,
});

export const WORK: WorkItem[] = [
  {
    slug: "antidrone-jammer",
    title: "Anti-Drone RF Jammer Enclosure",
    category: "Defence",
    summary:
      "Ruggedised enclosure for a handheld counter-UAV jamming system: RF-transparent glass-fibre radome, aluminium structure and printed sub-components.",
    images: [
      { src: "/work/antidrone-jammer/exploded.webp", alt: "Anti-drone jammer — labelled exploded assembly of 14 components: RF antenna housing, amplifier, antenna array, waveguide, battery, PDU, chassis, EMI shield, covers, ECU, comms and GNSS modules", caption: "Exploded assembly — 14 components (illustration)", fit: "contain" },
      img("antidrone-jammer", 1, "Anti-drone jammer enclosure — CAD render", "Radome and housing — surface/loft modelled"),
    ],
    facts: [
      { label: "Modelling", value: "Advanced surfacing & solid modelling" },
      { label: "Materials", value: "GFRP epoxy · PETG · PU · AA6082" },
      { label: "Manufacture", value: "3D printing · CNC · fibre reinforcement" },
      { label: "Drawings", value: "Full GD&T" },
    ],
    featured: true,
  },
  {
    slug: "hydrasense",
    title: "HydraSense — Car-Carrier Deck Control",
    category: "Automotive",
    summary:
      "Hydraulic controller for car carriers: photoelectric deck sensing, proximity feedback on cylinder levers and automatic motor control — designed, wired and assembled in-house.",
    images: [
      img("hydrasense", 1, "HydraSense control pendants with car-carrier deck diagram", "Control pendants", "cover"),
      img("hydrasense", 2, "HydraSense units being wired at the Rudra electronics bench", "Assembly at our electronics bench", "cover"),
    ],
    facts: [
      { label: "Sensing", value: "Photoelectric · proximity" },
      { label: "Control", value: "Automatic motor start/stop" },
      { label: "Protection", value: "IP67 · OCP/OVP · reverse polarity" },
      { label: "Compliance", value: "RoHS" },
    ],
    featured: true,
  },
  {
    slug: "press-tool-dsi",
    title: "Press Tool Die Structural Analysis",
    category: "Tooling & Simulation",
    summary:
      "Die structural integrity (DSI) FEA of the upper die and punch under forming load — validating rib layout and deflection before tool steel is cut.",
    images: [
      img("press-tool-dsi", 1, "Punch DSI — total displacement plot", "Punch — total displacement"),
      img("press-tool-dsi", 2, "Upper die DSI — von Mises stress plot", "Solid upper die — von Mises stress"),
      img("press-tool-dsi", 3, "Upper die DSI — displacement plot", "Solid upper die — total displacement"),
      img("press-tool-dsi", 4, "Punch DSI — von Mises stress plot", "Punch — von Mises stress"),
      img("press-tool-dsi", 5, "Punch DSI — von Mises stress, underside view", "Punch underside — von Mises stress"),
      img("press-tool-dsi", 6, "Punch DSI — von Mises stress, ribbed side view", "Punch ribs — von Mises stress"),
    ],
    facts: [
      { label: "Analysis", value: "Von Mises stress · displacement" },
      { label: "Components", value: "Upper die · punch" },
      { label: "Peak stress", value: "369 MPa (punch)" },
      { label: "Max deflection", value: "0.73 mm (punch)" },
    ],
  },
  {
    slug: "hydraulic-power-unit",
    title: "Battery-Electric Hydraulic Power Unit",
    category: "Machines & Prototypes",
    summary:
      "Portable trolley-mounted hydraulic power pack: DC motor-pump, directional control valve, pressure monitoring and an emergency-stop control box.",
    images: [img("hydraulic-power-unit", 1, "Trolley-mounted battery-electric hydraulic power unit")],
    facts: [
      { label: "Drive", value: "Battery · DC motor-pump" },
      { label: "Controls", value: "DCV · pressure gauge · E-stop" },
      { label: "Build", value: "Fabricated frame · field-ready" },
    ],
  },
  {
    slug: "aerostrap",
    title: "AeroStrap — Drone Payload Release",
    category: "Defence",
    summary:
      "Our in-house product: a strap-on receiver and handheld remote that turn standard quadcopters into payload-delivery platforms — for defence, emergency supply drops and sensor deployment.",
    images: [
      img("aerostrap", 1, "AeroStrap strap-on receiver unit with payload", "Strap-on receiver (payload module)", "cover"),
      img("aerostrap", 2, "AeroStrap receiver — release mechanism", "Servo release mechanism", "cover"),
      img("aerostrap", 3, "AeroStrap remote transmitter and mounting strap", "Remote transmitter unit"),
    ],
    facts: [
      { label: "Payload", value: "1 kg" },
      { label: "Fit", value: "Strap-on · any quadcopter" },
      { label: "Deployment", value: "Case to airborne < 2 min" },
      { label: "Power", value: "Li-ion · USB-C charging" },
    ],
    featured: true,
  },
  {
    slug: "ev-scooter-platform",
    title: "Vehicle Chassis & Body Assemblies",
    category: "Automotive",
    summary:
      "Full-vehicle CAD for an electric scooter — tubular chassis, head assembly, body panels and seating — plus a tractor seat assembly.",
    images: [
      img("ev-scooter-platform", 1, "Electric scooter full-vehicle CAD assembly", "Full-vehicle assembly"),
      img("ev-scooter-platform", 2, "Scooter tubular chassis assembly", "Chassis assembly"),
      img("ev-scooter-platform", 3, "Electric scooter head assembly", "Head assembly"),
      img("ev-scooter-platform", 4, "Tractor seat assembly", "Tractor seat assembly"),
    ],
    facts: [
      { label: "Scope", value: "Chassis · head · body · seating" },
      { label: "Output", value: "3D assemblies for manufacture" },
    ],
    featured: true,
  },
  {
    slug: "infotainment-fascia",
    title: "Infotainment Fascia Frames",
    category: "Automotive",
    summary:
      "Moulded fascia frames that adapt large-screen head units to OEM dashboards — designed for injection moulding across multiple vehicle fitments.",
    images: [
      img("infotainment-fascia", 1, "Infotainment fascia frame render"),
      img("infotainment-fascia", 2, "Infotainment fascia frame with round vent cut-outs"),
      img("infotainment-fascia", 3, "Infotainment fascia frame — rectangular"),
      img("infotainment-fascia", 4, "Infotainment fascia frame — grey variant"),
      img("infotainment-fascia", 5, "Infotainment fascia frame — wide variant"),
      img("infotainment-fascia", 6, "Infotainment fascia frame — rear clips"),
    ],
    facts: [
      { label: "Process", value: "Injection moulding" },
      { label: "Variants", value: "6 vehicle fitments" },
    ],
  },
  {
    slug: "ev-mirror",
    title: "EV Rear-View Mirror",
    category: "Industrial Design",
    summary:
      "Sketch-to-render mirror housing mixing soft and sharp surfaces for an EV design language, with a removable centre reflector and a hidden rod groove.",
    images: [
      { src: "/work/ev-mirror/process.webp", alt: "EV rear-view mirror from pencil sketch to 2D render to 3D model", caption: "Sketch → 2D render → 3D model", fit: "contain" },
      img("ev-mirror", 1, "EV rear-view mirror — final render", "Final render"),
      img("ev-mirror", 2, "EV rear-view mirror — concept sketches", "Concept sketches"),
      img("ev-mirror", 3, "EV rear-view mirror — red variant with callouts", "Feature callouts"),
      img("ev-mirror", 4, "EV rear-view mirror — black variant with callouts", "Colour variant"),
    ],
    facts: [
      { label: "Process", value: "Sketch → 2D render → 3D model" },
      { label: "Features", value: "Removable reflector · hidden mount" },
    ],
    featured: true,
  },
  {
    slug: "ev-charger",
    title: "EV Charger — Cabinet & Kiosk",
    category: "Industrial Design",
    summary:
      "Charging-station kiosk concepts with ergonomic soft-edged forms, alongside engineered charger cabinet assemblies.",
    images: [
      img("ev-charger", 2, "EV charging kiosk concept board", "Concept board"),
      img("ev-charger", 3, "EV charging station sketches", "Station sketches"),
      img("ev-charger", 1, "EV charger cabinet assemblies", "Cabinet assemblies"),
    ],
    facts: [
      { label: "Scope", value: "Concept · ergonomics · cabinet CAD" },
    ],
  },
  {
    slug: "auto-accessories",
    title: "Wheel Covers & Floor Mats",
    category: "Automotive",
    summary: "Styled wheel covers and vehicle-specific moulded floor mats, developed for production tooling.",
    images: [
      img("auto-accessories", 1, "Wheel cover with blue accents"),
      img("auto-accessories", 2, "Black wheel cover"),
      img("auto-accessories", 3, "Silver wheel cover"),
      img("auto-accessories", 4, "Moulded floor mat set"),
      img("auto-accessories", 5, "Moulded floor mat set — alternate"),
    ],
    facts: [{ label: "Process", value: "Moulded · production tooling" }],
  },
  {
    slug: "vehicle-concepts",
    title: "Three-Wheeler & Motorcycle Concepts",
    category: "Industrial Design",
    summary: "Hand-sketched form exploration for an electric three-wheeler and a motorcycle — where every product starts.",
    images: [
      img("vehicle-concepts", 1, "Three-wheeler front concept sketches"),
      img("vehicle-concepts", 2, "Motorcycle side concept sketch"),
      img("vehicle-concepts", 3, "Three-wheeler perspective sketch"),
      img("vehicle-concepts", 4, "Motorcycle concept sketch — alternate"),
    ],
    facts: [{ label: "Scope", value: "Ideation · form exploration" }],
  },
];
