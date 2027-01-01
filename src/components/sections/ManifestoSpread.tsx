"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/data/catalog";
import {
  EditorialReveal,
  HairlineRule,
  LineMaskReveal,
  ScrollParallaxFrame,
} from "@/components/motion";

export function ManifestoSpread() {
  return (
    <section
      className="relative w-full bg-[#F2F1ED] py-20 text-[#050505] sm:py-28 lg:py-36"
      aria-label="NOT MADE TO FIT IN editorial spread"
    >
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between pb-5 font-mono text-[9px] tracking-[0.26em] text-[#050505]/60">
          <span>[ SPREAD 01 / MANIFESTO ]</span>
          <span>{SITE_CONFIG.motto}</span>
        </div>
        <HairlineRule className="bg-[#050505]/18" />

        <div className="mt-14 grid grid-cols-1 items-end gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial typography */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:min-h-[640px]">
            <h2
              className="uppercase leading-[0.84] tracking-[-0.025em] text-[#050505]"
              style={{ fontSize: "clamp(3.8rem, 10.6vw, 9.6rem)" }}
            >
              <LineMaskReveal className="font-display font-extrabold">
                NOT MADE
              </LineMaskReveal>
              <LineMaskReveal
                delay={0.1}
                className="font-editorial font-normal lowercase italic tracking-[-0.01em]"
              >
                to fit in.
              </LineMaskReveal>
            </h2>

            <EditorialReveal
              delay={0.18}
              className="mt-12 grid max-w-xl grid-cols-1 gap-6 border-t border-[#050505]/18 pt-6 sm:grid-cols-2"
            >
              <div>
                <p className="font-mono text-[9px] tracking-[0.24em] text-[#050505]/55">
                  IDENTITY
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#050505]/80">
                  {SITE_CONFIG.brandName} / {SITE_CONFIG.markName}.{" "}
                  {SITE_CONFIG.pillars}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] tracking-[0.24em] text-[#050505]/55">
                  PRESENCE
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#050505]/80">
                  {SITE_CONFIG.location}. {SITE_CONFIG.delivery}.{" "}
                  {SITE_CONFIG.storeStatus}.
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* Right tall editorial portrait */}
          <EditorialReveal delay={0.12} className="lg:col-span-5">
            <div className="border border-[#050505]/18 bg-[#151515]">
              <ScrollParallaxFrame
                offset={24}
                className="aspect-[426/820] w-full"
              >
                <Image
                  src="/images/editorial/wa0011-model-back.jpg"
                  alt="Tall editorial portrait of masked model wearing black crewneck with distressed صبر back calligraphy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </ScrollParallaxFrame>
              <div className="flex items-center justify-between border-t border-[#050505]/18 bg-[#F2F1ED] px-4 py-2.5 font-mono text-[9px] tracking-[0.22em] text-[#050505]/70">
                <span>GRIZZZLYY — صبر</span>
                <span>{SITE_CONFIG.established}</span>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
