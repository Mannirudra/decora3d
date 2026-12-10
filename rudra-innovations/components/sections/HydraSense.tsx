"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { CheckCircle, ArrowRight, Wifi, Shield, Zap, Eye } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Collision Prevention",
    description: "Real-time proximity detection prevents carrier-to-carrier collisions during hydraulic operations.",
  },
  {
    icon: Eye,
    title: "Vehicle Detection",
    description: "Intelligent sensor array detects vehicle presence and positioning for safe hydraulic actuation.",
  },
  {
    icon: Zap,
    title: "Hydraulic Automation",
    description: "Smart control logic automates hydraulic arm sequencing based on sensor inputs and safety conditions.",
  },
  {
    icon: Wifi,
    title: "IoT Integration",
    description: "Real-time monitoring, alerts, and remote diagnostics via cloud-connected sensor hub.",
  },
];

const specs = [
  { label: "Response Time", value: "<50ms" },
  { label: "Detection Range", value: "0.1 – 5m" },
  { label: "Sensor Accuracy", value: "±2mm" },
  { label: "Operating Temp", value: "-20°C to 85°C" },
  { label: "IP Rating", value: "IP67" },
  { label: "Communication", value: "CAN / IoT" },
];

export default function HydraSense() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="hydrasense" ref={ref} className="py-24 lg:py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Blueprint grid */}
      <div className="absolute inset-0 blueprint-bg opacity-40 pointer-events-none" />

      {/* Red gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#E10600]/04 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label mb-3 flex items-center gap-2"
          >
            <span className="w-6 h-px bg-[#E10600]" />
            Signature Product
            <span className="w-6 h-px bg-[#E10600]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-[clamp(3rem,8vw,7rem)] text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}
          >
            HYDRA<span className="text-[#E10600]">SENSE</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#666] text-lg mt-3 max-w-xl"
          >
            Smart hydraulic safety & automation system engineered for automotive car carriers.
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Product Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Real unit — HydraSense control pendants */}
            <div className="relative max-w-lg mx-auto">
              <div className="absolute -inset-6 rounded-3xl bg-[#E10600] opacity-[0.06] blur-3xl pointer-events-none" />
              <div className="relative overflow-hidden border border-[#E10600]/25 bg-[#111] red-glow-sm">
                <Image
                  src="/work/hydrasense/1.webp"
                  alt="HydraSense deck control pendants for a car-carrier trailer, with deck-position diagram and indicators"
                  width={1231}
                  height={1099}
                  sizes="(min-width: 1024px) 512px, 100vw"
                  className="w-full h-auto"
                />
                <div className="ai-scanner" />
                <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] text-white bg-black/75 px-2 py-1">
                  HYDRASENSE · CONTROL UNIT
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#555] uppercase tracking-widest">
                <span>Designed &amp; assembled in-house</span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Production units
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Features & Specs */}
          <div>
            {/* Features */}
            <div className="space-y-4 mb-10">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 glass border border-white/05 rounded-xl hover:border-[#E10600]/20 transition-all group"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-[#E10600]/10 border border-[#E10600]/20 flex items-center justify-center text-[#E10600] group-hover:bg-[#E10600]/15 transition-colors">
                    <feature.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">{feature.title}</h4>
                    <p className="text-[#555] text-xs leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tech Specs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass border border-[#E10600]/15 rounded-xl p-6"
            >
              <div className="section-label mb-4">Technical Specifications</div>
              <div className="grid grid-cols-2 gap-3">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-0.5">
                    <span className="text-[#444] text-[10px] font-mono">{spec.label}</span>
                    <span className="text-white text-sm font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 flex gap-4"
            >
              <a href="#contact" className="btn-primary text-xs py-3 px-6">
                Request Product Demo <ArrowRight size={14} />
              </a>
              <a href="#contact" className="btn-secondary text-xs py-3 px-6">
                Request Datasheet
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
