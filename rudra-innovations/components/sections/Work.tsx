"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { WORK, type WorkItem } from "@/lib/content/work";

function Placeholder({ item }: { item: WorkItem }) {
  return (
    <div className="absolute inset-0 blueprint-bg-fine bg-[#121212] flex items-center justify-center">
      <div className="text-center font-mono text-[10px] tracking-widest text-white/25 uppercase">
        <ImageIcon className="mx-auto mb-2 opacity-60" size={22} strokeWidth={1} />
        public/work/{item.slug}.jpg
      </div>
    </div>
  );
}

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = item.image && !imgFailed;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -6,
      y: ((e.clientX - r.left) / r.width - 0.5) * 8,
    });
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ perspective: 1000 }}
      className={`group ${item.featured ? "md:col-span-2" : ""}`}
    >
      <div
        className="relative aspect-[4/3] md:aspect-auto md:h-[380px] overflow-hidden border border-white/10 bg-[#121212] transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        {showImage ? (
          <Image
            src={item.image!}
            alt={item.title}
            fill
            sizes={item.featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <Placeholder item={item} />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-widest uppercase text-white/70 border border-white/15 bg-black/40 backdrop-blur px-2 py-1">
          {item.category}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
          <h3 className="font-display text-3xl tracking-wide text-white">{item.title}</h3>
          <p className="mt-1 text-sm text-white/60 max-w-lg">{item.summary}</p>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100 transition-all duration-500 overflow-hidden">
            {item.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#E10600]">{f.label}</dt>
                <dd className="text-xs text-white/80">{f.value}</dd>
              </div>
            ))}
            {item.result && (
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#E10600]">Result</dt>
                <dd className="text-xs text-white/80">{item.result}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Selected Work"
          title="Built, Not Rendered"
          subtitle="Real parts, tools and systems from our design office and shop floor."
          className="mb-14"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {WORK.map((item, i) => (
            <WorkCard key={item.slug} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
