"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BRAND } from "@/data/brand";
import { HairlineRule } from "@/components/motion";

export function WordmarkBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xTop = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const xBottom = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section
      id="wordmark"
      ref={ref}
      className="relative overflow-hidden bg-[#050505] py-16 sm:py-24 lg:py-32"
      aria-label="THE GRIZZLIES wordmark"
    >
      <div className="mx-auto mb-6 flex w-full max-w-[1680px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <span className="font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
          [ 01 / IDENTITY ]
        </span>
        <span className="font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
          {BRAND.markName} — {BRAND.established}
        </span>
      </div>

      <HairlineRule />

      <div className="py-6 sm:py-10 lg:py-14">
        <motion.div style={{ x: xTop }} className="whitespace-nowrap">
          <h2
            className="text-center font-display font-extrabold uppercase leading-[0.82] tracking-[-0.03em] text-[#F2F1ED]"
            style={{ fontSize: "clamp(4.4rem, 19.2vw, 22rem)" }}
          >
            {BRAND.name}
          </h2>
        </motion.div>

        <motion.div
          style={{ x: xBottom }}
          className="mt-2 whitespace-nowrap sm:mt-4"
          aria-hidden="true"
        >
          <p
            className="text-center font-display font-bold uppercase leading-[0.82] tracking-[0.06em] text-transparent"
            style={{
              fontSize: "clamp(2.2rem, 8.8vw, 9.6rem)",
              WebkitTextStroke: "1px rgba(242, 241, 237, 0.24)",
            }}
          >
            {BRAND.markName} · {BRAND.markName} · {BRAND.markName}
          </p>
        </motion.div>
      </div>

      <HairlineRule delay={0.15} />

      <div className="mx-auto mt-6 flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-4 px-4 font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD] sm:px-6 lg:px-10">
        <span>{BRAND.storeStatus}</span>
        <span>{BRAND.delivery}</span>
        <span>{BRAND.location}</span>
      </div>
    </section>
  );
}
