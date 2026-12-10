"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Box, Check, FileText, Loader2, Send, Trash2, UploadCloud } from "lucide-react";
import {
  ACCEPTED_EXTENSIONS,
  BUILD_VOLUME_MM,
  DESCRIPTION_MAX,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  QUOTE_SERVICES,
  extOf,
  formatBytes,
} from "@/lib/quote/config";
import type { MeshStats } from "@/lib/quote/meshStats";
import { submitRequest, type SubmitResult } from "@/lib/quote/submit";
import { COMPANY } from "@/lib/content/company";

const ModelPreview = dynamic(() => import("./ModelPreview"), { ssr: false });

const STEPS = ["Service", "Requirement", "Files", "Contact"] as const;

interface UploadItem {
  id: string;
  file: File;
  ext: string;
  analysing: boolean;
  stats?: MeshStats;
  error?: string;
}

const fmt = (n: number) => String(n >= 100 ? Math.round(n) : Number(n.toFixed(1)));

export default function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [deadline, setDeadline] = useState("");
  const [items, setItems] = useState<UploadItem[]>([]);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [contact, setContact] = useState({ name: "", company: "", email: "", phone: "", website: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Exclude<SubmitResult, { status: "invalid" }> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = QUOTE_SERVICES.find((s) => s.id === service);
  const totalBytes = items.reduce((n, i) => n + i.file.size, 0);
  const previewItem = items.find((i) => i.id === previewId && i.stats);

  const addFiles = useCallback(
    (list: FileList | File[]) => {
      setError("");
      const incoming = Array.from(list);
      const rejected = incoming.filter((f) => !ACCEPTED_EXTENSIONS.includes(extOf(f.name)));
      const ok = incoming.filter((f) => ACCEPTED_EXTENSIONS.includes(extOf(f.name)));
      const room = MAX_FILES - items.length;
      const accepted = ok.slice(0, Math.max(0, room));
      const size = totalBytes + accepted.reduce((n, f) => n + f.size, 0);
      if (rejected.length) setError(`Unsupported file type: ${rejected.map((f) => f.name).join(", ")}`);
      else if (ok.length > room) setError(`Maximum ${MAX_FILES} files.`);
      if (size > MAX_TOTAL_BYTES) {
        setError(`Total upload must be under ${formatBytes(MAX_TOTAL_BYTES)}. For larger models, share a download link in the description.`);
        return;
      }
      const next: UploadItem[] = accepted.map((file) => ({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        ext: extOf(file.name),
        analysing: [".stl", ".obj"].includes(extOf(file.name)),
      }));
      setItems((prev) => [...prev, ...next]);

      next
        .filter((n) => n.analysing)
        .forEach(async (n) => {
          try {
            const { analyseMeshFile } = await import("@/lib/quote/meshStats");
            const stats = await analyseMeshFile(n.file, n.ext);
            setItems((prev) => prev.map((p) => (p.id === n.id ? { ...p, analysing: false, stats } : p)));
            setPreviewId((cur) => cur ?? n.id);
          } catch {
            setItems((prev) =>
              prev.map((p) => (p.id === n.id ? { ...p, analysing: false, error: "Could not read this model" } : p))
            );
          }
        });
    },
    [items.length, totalBytes]
  );

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
    if (previewId === id) setPreviewId(null);
  };

  const validate = (s: number): string => {
    if (s === 0 && !service) return "Please choose a service.";
    if (s === 1 && description.trim().length < 15) return "Please describe your requirement (at least a sentence).";
    if (s === 2 && service === "3d-printing" && items.length === 0)
      return "Please upload at least one model file for 3D printing.";
    if (s === 3) {
      if (!contact.name.trim()) return "Please enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.email)) return "Please enter a valid email address.";
    }
    return "";
  };

  const next = () => {
    const e = validate(step);
    if (e) return setError(e);
    setError("");
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };
  const back = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async () => {
    const e = validate(3);
    if (e) return setError(e);
    setError("");
    setSubmitting(true);
    const meta = items
      .filter((i) => i.stats)
      .map(
        (i) =>
          `${i.file.name}: ${fmt(i.stats!.size.x)} × ${fmt(i.stats!.size.y)} × ${fmt(i.stats!.size.z)} mm, ` +
          `${fmt(i.stats!.volumeCm3)} cm³, ${i.stats!.fits ? "fits" : "EXCEEDS"} ${BUILD_VOLUME_MM.x}×${BUILD_VOLUME_MM.y}×${BUILD_VOLUME_MM.z} mm`
      )
      .join("\n");
    const fullDescription = [
      description.trim(),
      quantity && `Quantity: ${quantity}`,
      deadline && `Needed by: ${deadline}`,
    ]
      .filter(Boolean)
      .join("\n");
    const r = await submitRequest({
      kind: "quote",
      service,
      description: fullDescription,
      files: items.map((i) => i.file),
      meta,
      ...contact,
    });
    setSubmitting(false);
    if (r.status === "invalid") return setError("Please check the highlighted details and try again.");
    setResult(r);
  };

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-[#E10600]/25 bg-[#0f0f0f] p-8 lg:p-12 text-center"
      >
        <div className="mx-auto w-14 h-14 border border-[#E10600]/40 bg-[#E10600]/10 flex items-center justify-center mb-6">
          {result.status === "sent" ? <Check className="text-[#E10600]" /> : <Send className="text-[#E10600]" />}
        </div>
        {result.status === "sent" ? (
          <>
            <h2 className="font-display text-4xl tracking-wide text-white">Request received</h2>
            <p className="mt-3 text-white/60 max-w-md mx-auto">
              Thank you, {contact.name.split(" ")[0]}. An engineer will review your requirement and reply to{" "}
              <span className="text-white">{contact.email}</span> within 24 hours.
            </p>
          </>
        ) : (
          <>
            <h2 className="font-display text-4xl tracking-wide text-white">One more step</h2>
            <p className="mt-3 text-white/60 max-w-md mx-auto">
              Our online upload is temporarily unavailable. Open the pre-filled email below
              {items.length ? " and attach your files before sending" : ""}, or send them on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={result.mailto} className="btn-primary">
                Open email <ArrowRight size={16} />
              </a>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                WhatsApp {COMPANY.phoneDisplay}
              </a>
            </div>
          </>
        )}
      </motion.div>
    );
  }

  return (
    <div className="min-w-0 border border-white/10 bg-[#0f0f0f]">
      {/* Stepper */}
      <ol className="grid grid-cols-4 border-b border-white/10">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={`relative px-3 lg:px-5 py-4 font-mono text-[10px] lg:text-[11px] uppercase tracking-widest ${
              i === step ? "text-white" : i < step ? "text-white/60" : "text-white/25"
            }`}
          >
            <span className={i <= step ? "text-[#E10600]" : ""}>{String(i + 1).padStart(2, "0")}</span>{" "}
            <span className="hidden sm:inline">{label}</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#E10600] transition-all duration-500 ${
                i < step ? "w-full" : i === step ? "w-1/2" : "w-0"
              }`}
            />
          </li>
        ))}
      </ol>

      <div className="p-6 lg:p-10 min-h-[420px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <fieldset>
                <legend className="font-display text-3xl lg:text-4xl tracking-wide text-white mb-6">
                  What can we help you with?
                </legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {QUOTE_SERVICES.map((s) => (
                    <label
                      key={s.id}
                      className={`cursor-pointer border p-5 transition-colors ${
                        service === s.id
                          ? "border-[#E10600] bg-[#E10600]/[0.07]"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={s.id}
                        checked={service === s.id}
                        onChange={() => {
                          setService(s.id);
                          setError("");
                        }}
                        className="sr-only"
                      />
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-display text-2xl tracking-wide text-white">{s.title}</span>
                        <span
                          className={`mt-1 w-4 h-4 shrink-0 border flex items-center justify-center ${
                            service === s.id ? "border-[#E10600] bg-[#E10600]" : "border-white/30"
                          }`}
                        >
                          {service === s.id && <Check size={11} className="text-white" />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-white/55 leading-relaxed">{s.description}</p>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <h2 className="font-display text-3xl lg:text-4xl tracking-wide text-white">What are we making?</h2>
                <p className="mt-2 text-sm text-white/55 max-w-2xl">
                  <b className="text-white/80">Include:</b> {selected?.prompt} You can upload files in the next step.
                </p>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value.slice(0, DESCRIPTION_MAX))}
                  rows={8}
                  placeholder="Describe your requirement…"
                  className="form-input mt-6 w-full resize-y"
                  aria-label="Requirement description"
                />
                <div className="mt-1 text-right font-mono text-[10px] text-white/30">
                  {description.length} / {DESCRIPTION_MAX}
                </div>
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">Quantity (optional)</span>
                    <input
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value.slice(0, 40))}
                      placeholder="e.g. 5 prototypes, 2,000/yr"
                      className="form-input mt-1.5 w-full"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">Needed by (optional)</span>
                    <input
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="form-input mt-1.5 w-full [color-scheme:dark]"
                    />
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="font-display text-3xl lg:text-4xl tracking-wide text-white">Upload relevant files</h2>
                <p className="mt-2 text-sm text-white/55 max-w-2xl">
                  3D models, drawings or reference images. STL and OBJ files are previewed and checked against our{" "}
                  {BUILD_VOLUME_MM.x} × {BUILD_VOLUME_MM.y} × {BUILD_VOLUME_MM.z} mm build volume.
                </p>

                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    addFiles(e.dataTransfer.files);
                  }}
                  className={`mt-6 flex flex-col items-center justify-center gap-2 border border-dashed py-10 cursor-pointer transition-colors ${
                    dragging ? "border-[#E10600] bg-[#E10600]/[0.06]" : "border-white/20 hover:border-white/40"
                  }`}
                >
                  <UploadCloud className="text-[#E10600]" size={30} strokeWidth={1.5} />
                  <span className="text-white text-sm">Drag + drop or click to upload</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">
                    STL · OBJ · 3MF · STEP · IGES · PDF · DXF · DWG · images · ZIP — up to {MAX_FILES} files,{" "}
                    {formatBytes(MAX_TOTAL_BYTES)} total
                  </span>
                  <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept={ACCEPTED_EXTENSIONS.join(",")}
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files) addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>

                {items.length > 0 && (
                  <div className="mt-6 grid lg:grid-cols-[1fr_1.1fr] gap-4">
                    <ul className="space-y-2">
                      {items.map((it) => (
                        <li
                          key={it.id}
                          className={`flex items-center gap-3 border px-3 py-2.5 ${
                            previewId === it.id ? "border-[#E10600]/60" : "border-white/10"
                          }`}
                        >
                          {it.stats ? (
                            <Box size={16} className="text-[#E10600] shrink-0" />
                          ) : (
                            <FileText size={16} className="text-white/40 shrink-0" />
                          )}
                          <button
                            type="button"
                            onClick={() => it.stats && setPreviewId(it.id)}
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="truncate text-sm text-white">{it.file.name}</div>
                            <div className="font-mono text-[10px] text-white/40">
                              {formatBytes(it.file.size)}
                              {it.analysing && " · analysing…"}
                              {it.error && <span className="text-[#ff6b5e]"> · {it.error}</span>}
                              {it.stats && (
                                <>
                                  {" · "}
                                  {fmt(it.stats.size.x)} × {fmt(it.stats.size.y)} × {fmt(it.stats.size.z)} mm ·{" "}
                                  {fmt(it.stats.volumeCm3)} cm³ ·{" "}
                                  <span className={it.stats.fits ? "text-green-400" : "text-[#ff6b5e]"}>
                                    {it.stats.fits ? "fits build volume" : "exceeds build volume — we'll split or advise"}
                                  </span>
                                </>
                              )}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(it.id)}
                            aria-label={`Remove ${it.file.name}`}
                            className="p-1.5 text-white/40 hover:text-[#E10600]"
                          >
                            <Trash2 size={15} />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="relative h-[300px] border border-white/10 bg-black/40">
                      {previewItem?.stats ? (
                        <>
                          <ModelPreview geometry={previewItem.stats.geometry} />
                          <div className="absolute top-2 left-2 font-mono text-[10px] uppercase tracking-widest text-white/60 bg-black/70 px-2 py-1">
                            Drag to rotate · red box = {BUILD_VOLUME_MM.x}×{BUILD_VOLUME_MM.y}×{BUILD_VOLUME_MM.z} mm
                          </div>
                        </>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-widest text-white/30">
                          3D preview for STL / OBJ files
                        </div>
                      )}
                    </div>
                  </div>
                )}
                {service !== "3d-printing" && (
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-white/30">
                    Files are optional for this service.
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="font-display text-3xl lg:text-4xl tracking-wide text-white">How can we reach you?</h2>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  {(
                    [
                      ["name", "Full name *", "text", "Your name"],
                      ["company", "Company", "text", "Company / organisation"],
                      ["email", "Email *", "email", "you@company.com"],
                      ["phone", "Phone / WhatsApp", "tel", "+91 XXXXX XXXXX"],
                    ] as const
                  ).map(([key, label, type, ph]) => (
                    <label key={key} className="block">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">{label}</span>
                      <input
                        type={type}
                        value={contact[key]}
                        onChange={(e) => setContact((c) => ({ ...c, [key]: e.target.value.slice(0, 120) }))}
                        placeholder={ph}
                        autoComplete={key === "name" ? "name" : key === "company" ? "organization" : key === "email" ? "email" : "tel"}
                        className="form-input mt-1.5 w-full"
                      />
                    </label>
                  ))}
                  {/* Honeypot — hidden from people, filled by bots */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={contact.website}
                    onChange={(e) => setContact((c) => ({ ...c, website: e.target.value }))}
                    className="hidden"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6 border border-white/10 p-4 font-mono text-[11px] text-white/50 space-y-1">
                  <div>
                    <span className="text-[#E10600]">Service:</span> {selected?.title}
                  </div>
                  <div className="truncate">
                    <span className="text-[#E10600]">Requirement:</span> {description}
                  </div>
                  <div>
                    <span className="text-[#E10600]">Files:</span> {items.length ? `${items.length} (${formatBytes(totalBytes)})` : "none"}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <p role="alert" className="mt-6 text-sm text-[#ff6b5e]">
            {error}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="btn-secondary disabled:opacity-0 disabled:pointer-events-none"
          >
            <ArrowLeft size={16} /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className="btn-primary">
              Next: {STEPS[step + 1]} <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" onClick={submit} disabled={submitting} className="btn-primary disabled:opacity-60">
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              {submitting ? "Sending…" : "Submit request"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
