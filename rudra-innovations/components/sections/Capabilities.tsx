"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Image from "next/image";
import { CAPABILITY_GROUPS, ENGINEERING_STACK, LAB_PHOTOS, TOOLROOM_PHOTOS } from "@/lib/content/capabilities";

const COLUMNS = ["Process", "Equipment", "Envelope", "Tolerance", "Materials"] as const;

export default function Capabilities() {
  const [active, setActive] = useState(CAPABILITY_GROUPS[0].id);
  const group = CAPABILITY_GROUPS.find((g) => g.id === active) ?? CAPABILITY_GROUPS[0];

  return (
    <section id="capabilities" className="relative py-24 lg:py-32 bg-[#0F0F0F] border-y border-white/5">
      <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Capabilities"
          title="Process & Infrastructure"
          subtitle="What we design for, and what we build on."
          className="mb-10"
        />

        {/* Inside the lab */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-12">
          {LAB_PHOTOS.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative aspect-[4/5] overflow-hidden border border-white/10"
            >
              <Image
                quality={90}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-3 right-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white">
                <span className="w-4 h-px bg-[#E10600]" />
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Tool room */}
        <div className="section-label mb-4 inline-flex items-center gap-2">
          <span className="w-6 h-px bg-[#E10600]" />
          Tool room
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 mb-12">
          {TOOLROOM_PHOTOS.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-[#141414]"
            >
              <Image quality={90} src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 140px, 33vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <figcaption className="absolute bottom-2 left-2 right-2 font-mono text-[9px] uppercase tracking-widest text-white">
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <ul className="flex flex-wrap gap-2 mb-12" aria-label="Engineering stack">
          {ENGINEERING_STACK.map((s) => (
            <li
              key={s}
              className="font-mono text-[11px] uppercase tracking-widest text-white/60 border border-white/10 px-3 py-1.5"
            >
              {s}
            </li>
          ))}
        </ul>

        <div role="tablist" aria-label="Process groups" className="flex gap-1 overflow-x-auto mb-6 -mx-1 px-1">
          {CAPABILITY_GROUPS.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={g.id === active}
              onClick={() => setActive(g.id)}
              className={`shrink-0 px-4 py-2 font-mono text-xs uppercase tracking-widest border transition-colors ${
                g.id === active
                  ? "border-[#E10600] text-white bg-[#E10600]/10"
                  : "border-white/10 text-white/50 hover:text-white hover:border-white/30"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="border border-white/10 bg-black/40 backdrop-blur">
          {/* Desktop table header */}
          <div className="hidden md:grid grid-cols-[1.1fr_1.4fr_1.2fr_0.8fr_1.6fr] gap-4 px-6 py-3 border-b border-white/10">
            {COLUMNS.map((c) => (
              <span key={c} className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                {c}
              </span>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {group.items.map((c) => (
                <div
                  key={c.process}
                  className="grid grid-cols-2 md:grid-cols-[1.1fr_1.4fr_1.2fr_0.8fr_1.6fr] gap-x-4 gap-y-3 px-6 py-5 border-b border-white/5 last:border-b-0"
                >
                  <div className="col-span-2 md:col-span-1">
                    <div className="font-display text-2xl tracking-wide text-white">{c.process}</div>
                    <div
                      className={`font-mono text-[10px] uppercase tracking-widest mt-0.5 ${
                        c.inHouse ? "text-[#E10600]" : "text-white/35"
                      }`}
                    >
                      {c.inHouse ? "In-house" : "Partner network"}
                    </div>
                  </div>
                  {(
                    [
                      ["Equipment", c.equipment],
                      ["Envelope", c.envelope],
                      ["Tolerance", c.tolerance],
                      ["Materials", c.materials],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="text-sm text-white/75">
                      <span className="md:hidden block font-mono text-[10px] uppercase tracking-widest text-white/35 mb-0.5">
                        {label}
                      </span>
                      <span className={label === "Tolerance" ? "font-mono" : ""}>{value}</span>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-white/30">
          Tolerances are process-typical; drawing-specific capability is confirmed at quotation.
        </p>
      </div>
    </section>
  );
}
