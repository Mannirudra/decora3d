import { COMPANY } from "@/lib/content/company";

export type SubmitResult =
  | { status: "sent" }
  /** Server email not configured / failed — user must send it themselves */
  | { status: "fallback"; mailto: string }
  | { status: "invalid"; fields: string[] };

export interface RequestPayload {
  kind: "quote" | "contact";
  service: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  description: string;
  files?: File[];
  meta?: string;
  /** Honeypot */
  website?: string;
}

export function buildMailto(p: RequestPayload): string {
  const subject = `${p.kind === "quote" ? "Quote request" : "Project inquiry"} — ${p.service} — ${p.company || p.name}`;
  const body = [
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    `Company: ${p.company ?? ""}`,
    `Phone: ${p.phone ?? ""}`,
    `Service: ${p.service}`,
    "",
    p.description,
    p.files?.length ? `\nFiles to attach: ${p.files.map((f) => f.name).join(", ")}` : "",
    p.meta ? `\n${p.meta}` : "",
  ].join("\n");
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Posts to /api/quote; on server-side unavailability returns a mailto fallback. */
export async function submitRequest(p: RequestPayload): Promise<SubmitResult> {
  const fd = new FormData();
  Object.entries(p).forEach(([k, v]) => {
    if (k !== "files" && typeof v === "string") fd.append(k, v);
  });
  p.files?.forEach((f) => fd.append("files", f, f.name));
  try {
    const res = await fetch("/api/quote", { method: "POST", body: fd });
    if (res.ok) return { status: "sent" };
    const data = await res.json().catch(() => ({}));
    if (res.status === 400 && data.error === "validation") return { status: "invalid", fields: data.fields ?? [] };
  } catch {
    /* network error → fallback */
  }
  return { status: "fallback", mailto: buildMailto(p) };
}
