"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SectionHeader from "@/components/ui/SectionHeader";
import { MILESTONES, RECOGNITION, STATS, VISITS, type Recognition } from "@/lib/content/about";

function CertificateViewer({ item, onClose }: { item: Recognition; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
    >
      <figure className="relative max-h-full max-w-3xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <div className="relative w-full h-[75vh]">
          <Image quality={90} src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-contain" />
        </div>
        <figcaption className="mt-4 text-center">
          <div className="text-white font-semibold">{item.title}</div>
          <div className="text-[#888] text-xs mt-1 font-mono">
            {item.issuer} · {item.date}
          </div>
        </figcaption>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-2 right-0 sm:-right-8 text-white/70 hover:text-white text-2xl"
        >
          ×
        </button>
      </figure>
    </motion.div>
  );
}

export default function About() {
  const [open, setOpen] = useState<Recognition | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="about" className="py-24 lg:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Our Story"
          title={`BUILT IN THE\nLOCKDOWN`}
          subtitle="Rudra Innovations started in 2020, when factories were shut and parts still had to be made. The same idea still runs the company: engineer it properly, make it locally, deliver it fast."
          className="mb-16"
        />

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] border border-white/[0.06] rounded-xl overflow-hidden mb-20">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#0A0A0A] p-6 lg:p-8"
            >
              <div
                className="text-white leading-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.75rem,6vw,4.5rem)" }}
              >
                {s.label === "Founded" ? (
                  s.value
                ) : (
                  <AnimatedCounter value={s.value} suffix={s.suffix} duration={1800} />
                )}
              </div>
              <div className="mt-2 h-0.5 w-8 bg-[#E10600]" />
              <h3 className="text-white font-semibold text-sm mt-3">{s.label}</h3>
              <p className="text-[#666] text-xs leading-relaxed mt-1">{s.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-24">
          <ol className="relative border-l border-white/10 ml-2 max-w-3xl">
            {MILESTONES.map((m, i) => (
              <motion.li
                key={m.year + m.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.05 }}
                className="relative pl-8 pb-10 last:pb-0"
              >
                <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#E10600] ring-4 ring-[#E10600]/15" />
                <div className="font-mono text-[11px] tracking-widest text-[#E10600] uppercase">{m.year}</div>
                <h3 className="text-white font-semibold mt-1">{m.title}</h3>
                <p className="text-[#888] text-sm leading-relaxed mt-1.5 max-w-2xl">{m.body}</p>
              </motion.li>
            ))}
          </ol>

        </div>

        {/* Global exposure */}
        <div className="section-label mb-8 inline-flex items-center gap-2">
          <span className="w-6 h-px bg-[#E10600]" />
          Global exposure
        </div>
        <div className="space-y-12 mb-24">
          {VISITS.map((v) => (
            <div key={v.title} className="grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-10">
              <div>
                <div className="font-mono text-[11px] tracking-widest text-[#E10600] uppercase">
                  {v.place} · {v.year}
                </div>
                <h3 className="text-white font-semibold text-xl mt-2">{v.title}</h3>
                <p className="text-[#888] text-sm leading-relaxed mt-2">{v.body}</p>
              </div>
              <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
                {v.media.map((m, i) => (
                  <motion.figure
                    key={m.src}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.08 }}
                    className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#141414]"
                  >
                    {m.type === "video" ? (
                      <video
                        src={m.src}
                        poster={m.poster}
                        aria-label={m.alt}
                        className="absolute inset-0 w-full h-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="none"
                      />
                    ) : (
                      <Image quality={90} src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <figcaption className="absolute bottom-3 left-3 right-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white">
                      <span className="w-4 h-px bg-[#E10600]" />
                      {m.caption}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recognition */}
        <div className="section-label mb-8 inline-flex items-center gap-2">
          <span className="w-6 h-px bg-[#E10600]" />
          Recognition
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {RECOGNITION.map((r, i) => (
            <motion.button
              key={r.src}
              type="button"
              onClick={() => setOpen(r)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] rounded-xl"
              aria-label={`View certificate: ${r.title}`}
            >
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#141414] border border-white/[0.06] group-hover:border-[#E10600]/40 transition-colors">
                <Image
                  quality={90}
                  src={r.src}
                  alt={r.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-3 group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <h3 className="text-white font-semibold text-sm mt-4 leading-snug">{r.title}</h3>
              <p className="text-[#888] text-xs mt-1">{r.issuer}</p>
              <p className="text-[#555] text-[11px] font-mono mt-1">
                {r.date} · {r.recipient}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <CertificateViewer item={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
