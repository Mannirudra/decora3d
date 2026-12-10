"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const differentiators = [
  {
    title: "End-to-End Engineering",
    desc: "From concept to deployed product — design, simulate, prototype, manufacture, and automate under one roof.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Simulation-First Approach",
    desc: "FEA, CFD, and digital twin validation before cutting metal — reducing costly physical iterations.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l3 3 2-2 4 4" />
      </svg>
    ),
  },
  {
    title: "Industry 4.0 Native",
    desc: "Every solution designed for connectivity — IoT-ready, OEE-trackable, and cloud-integrated from day one.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2" />
        <circle cx="12" cy="4" r="1" />
        <circle cx="20" cy="8" r="1" />
        <circle cx="20" cy="16" r="1" />
        <circle cx="12" cy="20" r="1" />
        <circle cx="4" cy="16" r="1" />
        <circle cx="4" cy="8" r="1" />
        <path d="M12 6v4M18.9 9.5l-3.5 2M18.9 14.5l-3.5-2M12 18v-4M5.1 14.5l3.5-2M5.1 9.5l3.5 2" />
      </svg>
    ),
  },
  {
    title: "Speed to Market",
    desc: "Rapid prototyping, agile design iterations, and parallel manufacturing tracks compress time-to-market.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "ISO 9001 Quality",
    desc: "ISO 9001 quality system, dimensional inspection to drawing and documented hand-over for every job.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    title: "IP-Protected Engagement",
    desc: "All projects conducted under strict NDA. Your designs, data, and innovations stay yours.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
];

export default function WhyRudra() {
  return (
    <section id="why-rudra" className="py-24 lg:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 blueprint-bg opacity-30 pointer-events-none" />

      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
        aria-hidden
      >
        <span
          className="text-[20vw] font-bold text-white/[0.015] select-none whitespace-nowrap"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          RUDRA
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Why Rudra Innovations"
          title={`ENGINEERING\nEXCELLENCE`}
          subtitle="What you get when one team owns the design, the tooling, the prototype and the electronics."
          centered
          className="mb-16"
        />

        {/* Differentiators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="flex gap-4 p-5 glass border border-white/05 rounded-xl hover:border-[#E10600]/20 transition-all group"
            >
              <div className="text-[#E10600] shrink-0 group-hover:scale-110 transition-transform">
                {d.icon}
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm mb-1.5">{d.title}</h4>
                <p className="text-[#444] text-xs leading-relaxed">{d.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
