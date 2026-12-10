"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import SplineScene, { SPLINE_HERO_SCENE } from "@/components/three/SplineScene";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const STAGES = [
  { id: "01", name: "Concept", detail: "Requirements, feasibility, cost targets" },
  { id: "02", name: "Design", detail: "Parametric CAD · DFM · simulation" },
  { id: "03", name: "Prototype", detail: "Additive build · fit & function testing" },
  { id: "04", name: "Production", detail: "Tool & die · 3D printing · inspection to drawing" },
] as const;

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [lowPower, setLowPower] = useState(false);
  const [active, setActive] = useState(true);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setWebgl(hasWebGL());
    setLowPower(
      window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4
    );
  }, []);

  // Pause the WebGL loop once the hero is fully scrolled past
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  // Reduced motion: no scroll-scrubbing, show the finished component
  const staticProgress = useMotionValue(1);
  const progress = reduceMotion ? staticProgress : scrollYProgress;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStage(Math.min(STAGES.length - 1, Math.floor(v * STAGES.length * 0.999)));
  });

  // Function-form transforms keep these on the JS path. framer-motion's
  // hardware-accelerated ScrollTimeline path mis-maps ranges for this pinned
  // (sticky) section, so array-form opacity transforms drift out of sync.
  const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
  const introOpacity = useTransform(scrollYProgress, (v) => 1 - ramp(v, 0, 0.1));
  const introY = useTransform(scrollYProgress, (v) => -40 * ramp(v, 0, 0.1));
  const stagesOpacity = useTransform(scrollYProgress, (v) => ramp(v, 0.06, 0.14));
  const ctaOpacity = useTransform(scrollYProgress, (v) => ramp(v, 0.88, 0.97));
  const barScale = useTransform(scrollYProgress, (v) => v);
  // Faded CTAs must not intercept clicks
  const introPointer = useTransform(scrollYProgress, (v) => (v < 0.08 ? "auto" : "none"));
  const ctaPointer = useTransform(scrollYProgress, (v) => (v > 0.9 ? "auto" : "none"));

  const useSpline = SPLINE_HERO_SCENE.length > 0;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Rudra Innovations — from concept to creation"
      className={`relative bg-[#0A0A0A] ${reduceMotion ? "h-screen" : "h-[400vh]"}`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ambient backdrop (also the no-WebGL fallback) */}
        <div className="absolute inset-0 blueprint-bg opacity-30 pointer-events-none" />
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-[#E10600] rounded-full opacity-[0.07] blur-[140px] pointer-events-none" />

        {/* 3D centrepiece */}
        <div className="absolute inset-0" aria-hidden="true">
          {useSpline ? (
            <SplineScene scene={SPLINE_HERO_SCENE} className="w-full h-full" />
          ) : (
            webgl && <HeroScene progress={progress} active={active} lowPower={lowPower} />
          )}
        </div>

        {/* Edge vignette for text legibility */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_50%,transparent_35%,rgba(10,10,10,0.85)_100%)]" />

        {/* Copy — deliberately minimal */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-end lg:justify-center pb-24 lg:pb-0">
          <motion.div
            style={reduceMotion ? undefined : { opacity: introOpacity, y: introY, pointerEvents: introPointer }}
            className="max-w-xl"
          >
            <p className="section-label mb-5 inline-flex items-center gap-2">
              <span className="w-6 h-px bg-[#E10600]" />
              Engineering Possibilities
            </p>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-wide text-white">
              From Concept
              <br />
              to <span className="text-[#E10600]">Creation</span>
            </h1>
            <p className="mt-6 text-base lg:text-lg text-white/60 leading-relaxed max-w-md">
              Product design, prototyping and precision manufacturing — engineered under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/get-a-quote" className="btn-primary">
                Start a Project <ArrowRight size={16} />
              </a>
              <a href="#work" className="btn-secondary">
                See Our Work
              </a>
            </div>
          </motion.div>

          {/* Stage read-out, scroll-synchronised with the 3D build */}
          {!reduceMotion && (
            <motion.ol
              style={{ opacity: stagesOpacity }}
              className="absolute left-6 lg:left-8 bottom-24 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 space-y-5 max-w-xs pointer-events-none"
            >
              {STAGES.map((s, i) => (
                <li
                  key={s.id}
                  className={`transition-opacity duration-500 ${
                    i === stage ? "opacity-100" : "opacity-25 hidden lg:block"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#E10600]">{s.id}</span>
                    <span className="font-display text-4xl lg:text-5xl tracking-wide text-white">
                      {s.name}
                    </span>
                  </div>
                  <p
                    className={`font-mono text-[11px] uppercase tracking-widest text-white/50 pl-8 overflow-hidden transition-all duration-500 ${
                      i === stage ? "max-h-10 mt-1" : "max-h-0"
                    }`}
                  >
                    {s.detail}
                  </p>
                </li>
              ))}
            </motion.ol>
          )}

          {!reduceMotion && (
            <motion.div style={{ opacity: ctaOpacity, pointerEvents: ctaPointer }} className="absolute right-6 lg:right-8 bottom-10">
              <a href="#work" className="btn-primary">
                Explore Projects <ArrowRight size={16} />
              </a>
            </motion.div>
          )}
        </div>

        {/* Progress rail + scroll cue */}
        {!reduceMotion && (
          <>
            <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10">
              <motion.div style={{ scaleX: barScale }} className="h-full bg-[#E10600] origin-left" />
            </div>
            <motion.div
              style={{ opacity: introOpacity }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-white/40 hidden lg:block"
            >
              SCROLL TO BUILD
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
