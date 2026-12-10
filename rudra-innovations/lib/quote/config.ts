/** Quote request configuration — services, file rules and build volume. */

export interface QuoteService {
  id: string;
  title: string;
  description: string;
  /** Guidance shown on the "describe" step */
  prompt: string;
}

export const QUOTE_SERVICES: QuoteService[] = [
  {
    id: "3d-printing",
    title: "3D Printing",
    description: "You have 3D model files (STL / OBJ / STEP) and need FDM or resin parts — prototypes, fixtures or short runs.",
    prompt:
      "Material and colour preference, quantity, intended use (visual, functional, end-use), surface finish and your deadline.",
  },
  {
    id: "product-development",
    title: "Product Design & Development",
    description: "From sketch or idea to manufacturable product — industrial design, mechanical CAD, DFM and prototypes.",
    prompt:
      "What the product does, who uses it, target cost and volume, any existing sketches or references, and your timeline.",
  },
  {
    id: "tooling",
    title: "Tool, Die & Mould",
    description: "Press tools, dies and complete injection moulds — designed, simulated and built in our own tool room.",
    prompt: "Part material (and sheet thickness), annual volume, press or moulding machine available, tolerance-critical features and deadline.",
  },
  {
    id: "automotive",
    title: "Automotive Engineering",
    description: "Body, chassis, interior and accessory design; vehicle assemblies and car-carrier systems such as HydraSense.",
    prompt: "Vehicle platform, component scope, OEM or aftermarket, standards to meet and programme timing.",
  },
  {
    id: "iot-ai",
    title: "IoT, Electronics & AI",
    description: "Embedded controllers, machine monitoring, Industry 4.0 dashboards and AI for manufacturing.",
    prompt: "Machines or process involved, signals to capture, existing PLC/controls, and the outcome you need.",
  },
];

/** In-house FDM build volume (mm) used for the fit check */
export const BUILD_VOLUME_MM = { x: 430, y: 430, z: 480 } as const;

export const ACCEPTED_EXTENSIONS = [
  ".stl", ".obj", ".3mf", ".step", ".stp", ".iges", ".igs",
  ".pdf", ".dxf", ".dwg", ".png", ".jpg", ".jpeg", ".webp", ".zip",
];

export const MAX_FILES = 10;
/** Keep total upload under typical serverless body limits */
export const MAX_TOTAL_BYTES = 20 * 1024 * 1024;
export const DESCRIPTION_MAX = 1000;

export function extOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
