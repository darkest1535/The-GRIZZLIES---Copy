"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/data/catalog";
import {
  EditorialReveal,
  HairlineRule,
  ImageCurtainReveal,
  LineMaskReveal,
  ScrollParallaxFrame,
} from "@/components/motion";

export function CultureSpread() {
  return (
    <section
      className="relative w-full border-t border-[#F2F1ED]/12 bg-[#151515] py-24 text-[#F2F1ED] sm:py-32 lg:py-40"
      aria-label="CULTURE HAS NO UNIFORM editorial spread"
    >
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between pb-5 font-mono text-[9px] tracking-[0.26em] text-[#888888]">
          <span>[ SPREAD 03 / EDITORIAL ]</span>
          <span>{SITE_CONFIG.pillars}</span>
        </div>
        <HairlineRule />

        {/* Asymmetric editorial headline */}
        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <h2
              className="uppercase leading-[0.84] tracking-[-0.025em] text-[#F2F1ED]"
              style={{ fontSize: "clamp(3.3rem, 9.2vw, 8.6rem)" }}
            >
              <LineMaskReveal className="font-display font-extrabold">
                CULTURE HAS
              </LineMaskReveal>
              <LineMaskReveal
                delay={0.1}
                className="font-editorial font-normal lowercase italic text-[#BDBDBD]"
              >
                no uniform.
              </LineMaskReveal>
            </h2>
          </div>
          <EditorialReveal delay={0.14} className="lg:col-span-3 lg:pb-2">
            <p className="text-sm leading-relaxed text-[#BDBDBD]">
              Genuine on-body silhouette study paired with macro graphic and
              construction plates extracted directly from the brand lookbooks.
            </p>
          </EditorialReveal>
        </div>

        {/* Dramatic magazine diptych + macro detail stack */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Dominant tall portrait: full-fit katana pants & hoodie */}
          <EditorialReveal className="lg:col-span-7">
            <div className="border border-[#F2F1ED]/14 bg-[#050505]">
              <ScrollParallaxFrame
                offset={28}
                className="aspect-[582/1020] w-full max-h-[88vh]"
              >
                <Image
                  src="/images/editorial/wa0010-model-fit.jpg"
                  alt="Full-fit editorial portrait showing katana graphic wide-leg pants and black GRIZZLYY hoodie"
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover object-top"
                />
              </ScrollParallaxFrame>
              <div className="flex items-center justify-between border-t border-[#F2F1ED]/12 px-4 py-3 font-mono text-[9px] tracking-[0.22em] text-[#BDBDBD]">
                <span>STUDY 01 — FULL FIT</span>
                <span>{SITE_CONFIG.markName}</span>
              </div>
            </div>
          </EditorialReveal>

          {/* Right macro detail sequence (different proportions!) */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <EditorialReveal delay={0.08}>
              <div className="border border-[#F2F1ED]/14 bg-[#050505]">
                <ImageCurtainReveal>
                  <div className="relative aspect-[386/320] w-full overflow-hidden">
                    <Image
                      src="/images/editorial/wa0009-detail-back.jpg"
                      alt="Macro close-up of arched GRIZZZLYY back graphic"
                      fill
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                </ImageCurtainReveal>
                <div className="border-t border-[#F2F1ED]/12 px-4 py-2.5 font-mono text-[9px] tracking-[0.22em] text-[#888888]">
                  MACRO A — BACK SCRIPT
                </div>
              </div>
            </EditorialReveal>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <EditorialReveal delay={0.14}>
                <div className="border border-[#F2F1ED]/14 bg-[#050505]">
                  <ImageCurtainReveal>
                    <div className="relative aspect-[339/404] w-full overflow-hidden">
                      <Image
                        src="/images/editorial/wa0011-detail-sabr.jpg"
                        alt="Macro close-up of distressed Arabic calligraphy صبر"
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover"
                      />
                    </div>
                  </ImageCurtainReveal>
                  <div className="border-t border-[#F2F1ED]/12 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-[#888888]">
                    MACRO B — صبر
                  </div>
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.2} className="sm:mt-10">
                <div className="border border-[#F2F1ED]/14 bg-[#050505]">
                  <ImageCurtainReveal>
                    <div className="relative aspect-[339/250] w-full overflow-hidden">
                      <Image
                        src="/images/editorial/wa0011-detail-cuff.jpg"
                        alt="Macro close-up of woven cuff star label"
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover"
                      />
                    </div>
                  </ImageCurtainReveal>
                  <div className="border-t border-[#F2F1ED]/12 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-[#888888]">
                    MACRO C — CUFF TAG
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
