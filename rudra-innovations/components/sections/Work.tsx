"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { WORK, WORK_CATEGORIES, type WorkItem } from "@/lib/content/work";

const FILTERS = ["All", ...WORK_CATEGORIES] as const;
type Filter = (typeof FILTERS)[number];

function WorkCard({ item, onOpen }: { item: WorkItem; onOpen: () => void }) {
  const cover = item.images[0];
  const isPhoto = cover.fit === "cover";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4 }}
      className={`group ${item.featured ? "md:col-span-2" : ""}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${item.title} gallery`}
        className="block w-full text-left border border-white/10 bg-[#111] hover:border-[#E10600]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600]"
      >
        <div className={`relative h-[260px] lg:h-[300px] overflow-hidden ${isPhoto ? "bg-[#1a1a1a]" : "bg-[#F3F3F3]"}`}>
          <Image
            quality={90}
            src={cover.src}
            alt={cover.alt}
            fill
            sizes={item.featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className={`transition-transform duration-700 group-hover:scale-[1.04] ${
              isPhoto ? "object-cover" : "object-contain p-6"
            }`}
          />
          <span className="absolute top-3 left-3 font-mono text-[10px] tracking-widest uppercase text-white bg-black/75 px-2 py-1">
            {item.category}
          </span>
          {item.images.length > 1 && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 font-mono text-[10px] text-white bg-black/75 px-2 py-1">
              <Images size={12} /> {item.images.length}
            </span>
          )}
          <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E10600] group-hover:w-full transition-all duration-500" />
        </div>
        <div className="p-5 lg:p-6">
          <h3 className="font-display text-2xl lg:text-3xl tracking-wide text-white">{item.title}</h3>
          <p className="mt-1.5 text-sm text-white/55 leading-relaxed">{item.summary}</p>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {item.facts.slice(0, item.featured ? 4 : 2).map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#E10600]">{f.label}</dt>
                <dd className="text-xs text-white/80">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </button>
    </motion.article>
  );
}

function Lightbox({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = item.images.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);
  const image = item.images[i];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col"
      onClick={onClose}
    >
      <div className="flex items-start justify-between gap-6 px-6 lg:px-10 pt-6" onClick={(e) => e.stopPropagation()}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E10600]">{item.category}</p>
          <h3 className="font-display text-3xl lg:text-4xl tracking-wide text-white">{item.title}</h3>
        </div>
        <button onClick={onClose} aria-label="Close" className="p-2 text-white/70 hover:text-white">
          <X size={26} />
        </button>
      </div>

      <div className="relative flex-1 min-h-0 mx-4 lg:mx-24 my-4" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.div
            key={image.src}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className={`absolute inset-0 ${image.fit === "cover" ? "" : "bg-[#F3F3F3]"}`}
          >
            <Image quality={90} src={image.src} alt={image.alt} fill sizes="90vw" className="object-contain p-2 lg:p-6" priority />
          </motion.div>
        </AnimatePresence>
        {n > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 lg:-left-16 top-1/2 -translate-y-1/2 p-3 bg-black/70 border border-white/15 text-white hover:border-[#E10600]"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 lg:-right-16 top-1/2 -translate-y-1/2 p-3 bg-black/70 border border-white/15 text-white hover:border-[#E10600]"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>

      <div
        className="px-6 lg:px-24 pb-6 grid lg:grid-cols-[1fr_auto] gap-4 items-end"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-sm text-white/70 max-w-2xl">{item.summary}</p>
          <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {item.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#E10600]">{f.label}</dt>
                <dd className="text-xs text-white/85">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="font-mono text-xs text-white/50">
          {image.caption ? `${image.caption} · ` : ""}
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<WorkItem | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const items = filter === "All" ? WORK : WORK.filter((w) => w.category === filter);

  return (
    <section id="work" className="relative py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <SectionHeader
            label="Selected Work"
            title="Built, Not Rendered"
            subtitle="From first sketch to simulation, prototype and production — real projects from our team."
          />
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1.5 lg:justify-end lg:max-w-md">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest border transition-colors ${
                  filter === f
                    ? "border-[#E10600] bg-[#E10600]/10 text-white"
                    : "border-white/10 text-white/50 hover:text-white hover:border-white/30"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 grid-flow-dense">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <WorkCard key={item.slug} item={item} onOpen={() => setOpen(item)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{open && <Lightbox key={open.slug} item={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
