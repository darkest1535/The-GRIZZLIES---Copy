"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BRAND } from "@/data/brand";
import { EDITORIAL_EASE, HairlineRule } from "@/components/motion";

const PILLARS = [
  {
    index: "01",
    title: "STREETWEAR",
    tag: "HEAVYWEIGHT SILHOUETTES",
    detail: "Oversized fits, boxy drop-shoulder cuts, and graphic studio releases.",
  },
  {
    index: "02",
    title: "CULTURE",
    tag: BRAND.location,
    detail: `${BRAND.markName} — ${BRAND.tagline}. Built online with ${BRAND.delivery.toLowerCase()}.`,
  },
  {
    index: "03",
    title: "PERFORMANCE",
    tag: BRAND.motto,
    detail: "Grounded directly in the official brand identity and Instagram manifesto.",
  },
] as const;

export function PillarsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="pillars"
      className="relative w-full overflow-hidden border-t border-[#F2F1ED]/15 bg-[#050505] py-24 text-[#F2F1ED] sm:py-32 lg:py-40"
      aria-label="STREETWEAR × CULTURE × PERFORMANCE"
    >
      {/* Slow atmospheric background marquee */}
      <div
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 select-none opacity-[0.045]"
        aria-hidden="true"
      >
        <div className="animate-marquee-slow whitespace-nowrap font-display text-[18vw] font-extrabold uppercase tracking-[0.04em] text-[#F2F1ED]">
          <span className="pr-16">STREETWEAR × CULTURE × PERFORMANCE ×</span>
          <span className="pr-16">STREETWEAR × CULTURE × PERFORMANCE ×</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between pb-6 font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
          <span>[ 05 / BRAND PILLARS ]</span>
          <span>STREETWEAR × CULTURE × PERFORMANCE</span>
        </div>
        <HairlineRule />

        {/* Interactive three-pillar architectural grid */}
        <div className="mt-14 grid grid-cols-1 border border-[#F2F1ED]/15 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const active = hoveredIndex === idx;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative flex min-h-[300px] flex-col justify-between border-b border-[#F2F1ED]/15 p-8 transition-colors duration-500 last:border-b-0 sm:p-10 lg:min-h-[380px] lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                  active ? "bg-[#151515]" : "bg-[#050505]/70"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                  <span>[ {pillar.index} ]</span>
                  <span
                    className={`h-px w-8 bg-[#F2F1ED] transition-transform duration-500 origin-right ${
                      active ? "scale-x-100" : "scale-x-40 opacity-40"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="my-10">
                  <h2
                    className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#F2F1ED] transition-transform duration-500 group-hover:translate-x-1.5"
                    style={{ fontSize: "clamp(2.8rem, 4.4vw, 4.8rem)" }}
                  >
                    {pillar.title}
                  </h2>
                  <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD]">
                    {pillar.tag}
                  </p>
                </div>

                <p className="max-w-xs text-sm leading-relaxed text-[#BDBDBD]">
                  {pillar.detail}
                </p>

                {/* Active accent bar */}
                <span
                  className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#F2F1ED] transition-transform duration-500 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
