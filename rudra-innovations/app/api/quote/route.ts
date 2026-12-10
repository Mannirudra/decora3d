import { NextResponse } from "next/server";
import { ACCEPTED_EXTENSIONS, DESCRIPTION_MAX, MAX_FILES, MAX_TOTAL_BYTES, QUOTE_SERVICES, extOf } from "@/lib/quote/config";
import { COMPANY } from "@/lib/content/company";

/**
 * Receives quote / contact requests and emails them (with attachments) to the
 * sales inbox via Resend's HTTP API.
 *
 * Required environment variables (set on the hosting platform, never in git):
 *   RESEND_API_KEY      API key from resend.com (domain rudrainnovations.com verified there)
 *   QUOTE_FROM_EMAIL    e.g. "Rudra Website <quotes@rudrainnovations.com>"
 * Optional:
 *   QUOTE_TO_EMAIL      defaults to the company email
 *
 * Without RESEND_API_KEY the route answers 503 so the client can fall back to
 * email / WhatsApp instead of silently dropping the lead.
 */

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function field(form: FormData, key: string, max = 200): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field
  if (field(form, "website")) return NextResponse.json({ ok: true });

  const kind = field(form, "kind", 20) === "contact" ? "contact" : "quote";
  const name = field(form, "name", 100);
  const email = field(form, "email", 120);
  const phone = field(form, "phone", 30);
  const company = field(form, "company", 120);
  const serviceId = field(form, "service", 60);
  const description = field(form, "description", DESCRIPTION_MAX);
  const service = QUOTE_SERVICES.find((s) => s.id === serviceId)?.title ?? serviceId;

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!EMAIL_RE.test(email)) errors.push("email");
  if (!description) errors.push("description");
  if (!service) errors.push("service");

  const files = form.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (files.length > MAX_FILES) errors.push("too_many_files");
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL_BYTES) errors.push("files_too_large");
  if (files.some((f) => !ACCEPTED_EXTENSIONS.includes(extOf(f.name)))) errors.push("file_type");
  if (errors.length) return NextResponse.json({ error: "validation", fields: errors }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!apiKey || !from) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const meta = field(form, "meta", 2000); // client-side mesh analysis summary
  const rows: [string, string][] = [
    ["Type", kind === "quote" ? "Quote request" : "Contact inquiry"],
    ["Service", service],
    ["Name", name],
    ["Company", company || "—"],
    ["Email", email],
    ["Phone", phone || "—"],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#E10600">New ${kind === "quote" ? "quote request" : "inquiry"} — ${esc(service)}</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join("")}
    </table>
    <h3 style="font-family:Arial,sans-serif">Requirement</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(description)}</p>
    ${meta ? `<h3 style="font-family:Arial,sans-serif">Model analysis (auto)</h3><pre style="font-size:12px">${esc(meta)}</pre>` : ""}
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#888">${files.length} file(s) attached · sent from ${COMPANY.url}</p>`;

  const attachments = await Promise.all(
    files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()).toString("base64") }))
  );

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.QUOTE_TO_EMAIL || COMPANY.email],
      reply_to: email,
      subject: `[${kind === "quote" ? "Quote" : "Inquiry"}] ${service} — ${company || name}`,
      html,
      attachments,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
