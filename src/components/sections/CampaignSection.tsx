"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { BRAND, FRAGRANCE_EXTENSION } from "@/data/brand";
import {
  EditorialReveal,
  HairlineRule,
  ImageCurtainReveal,
  LineMaskReveal,
  ScrollParallaxFrame,
} from "@/components/motion";

export function CampaignSection() {
  return (
    <section
      id="campaign"
      className="relative w-full border-t border-[#F2F1ED]/12 bg-[#151515] py-24 text-[#F2F1ED] sm:py-32 lg:py-40"
      aria-label="Editorial campaign"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Top index */}
        <div className="flex items-center justify-between pb-6 font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
          <span>[ 04 / EDITORIAL CAMPAIGN ]</span>
          <span>{BRAND.established}</span>
        </div>
        <HairlineRule />

        {/* Title row */}
        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2
              className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#F2F1ED]"
              style={{ fontSize: "clamp(3.2rem, 8.8vw, 8.2rem)" }}
            >
              <LineMaskReveal>DARK</LineMaskReveal>
              <LineMaskReveal delay={0.1} className="text-[#BDBDBD]">
                STUDY / 2026
              </LineMaskReveal>
            </h2>
          </div>
          <EditorialReveal delay={0.15} className="lg:col-span-4 lg:pb-2">
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
              [ LOOKBOOK PAIRING ]
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F2F1ED]/80">
              Original studio lookbook compositions uniting on-body silhouette,
              macro fabric detail, and distressed graphic work from the{" "}
              {BRAND.markName} visual archive.
            </p>
          </EditorialReveal>
        </div>

        {/* Dramatic asymmetric diptych */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Left dominant frame — WA0011 */}
          <EditorialReveal className="lg:col-span-7">
            <div className="border border-[#F2F1ED]/15 bg-[#050505]">
              <ScrollParallaxFrame
                offset={28}
                className="aspect-[1203/1280] w-full"
              >
                <Image
                  src="/images/IMG-20261225-WA0011.jpg"
                  alt="Editorial lookbook and flat-lay study for black oversized crewneck with صبر back calligraphy and woven cuff star tag"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain"
                />
              </ScrollParallaxFrame>
              <div className="flex items-center justify-between border-t border-[#F2F1ED]/12 px-5 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD]">
                <span>CAMPAIGN PLATE A — صبر</span>
                <span>{BRAND.motto}</span>
              </div>
            </div>
          </EditorialReveal>

          {/* Right offset column — WA0010 + statement block */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <EditorialReveal delay={0.12}>
              <div className="border border-[#F2F1ED]/15 bg-[#050505]">
                <ImageCurtainReveal>
                  <div className="relative aspect-[1170/1280] w-full overflow-hidden">
                    <Image
                      src="/images/IMG-20261225-WA0010.jpg"
                      alt="Editorial lookbook study showing black wide-leg graphic pants paired with GRIZZLYY hoodie"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-contain transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </ImageCurtainReveal>
                <div className="flex items-center justify-between border-t border-[#F2F1ED]/12 px-5 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD]">
                  <span>CAMPAIGN PLATE B</span>
                  <span>FULL FIT</span>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.2}
              className="border-t border-[#F2F1ED]/20 pt-6"
            >
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                [ ARCHIVE NOTE ]
              </p>
              <p className="mt-3 font-display text-3xl font-bold uppercase leading-[0.95] text-[#F2F1ED]">
                {BRAND.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
                {BRAND.location} — {BRAND.delivery}.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Strictly separated NON-APPAREL extension band (never mixed with clothing!) */}
        <div className="mt-24 border-t border-[#F2F1ED]/18 pt-12 lg:mt-32">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
            <span>[ {FRAGRANCE_EXTENSION.eyebrow} ]</span>
            <span className="border border-[#F2F1ED]/25 px-3 py-1 text-[#F2F1ED]">
              NOT CLOTHING MERCHANDISE
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 border border-[#F2F1ED]/15 bg-[#050505] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            <EditorialReveal className="lg:col-span-5">
              <div className="relative aspect-[1193/1280] w-full overflow-hidden border border-[#F2F1ED]/12 bg-[#050505]">
                <Image
                  src={FRAGRANCE_EXTENSION.image}
                  alt={FRAGRANCE_EXTENSION.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-contain"
                />
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12} className="lg:col-span-7 lg:pl-6">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                {BRAND.markName} — {FRAGRANCE_EXTENSION.tagline}
              </p>
              <h3 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.9] text-[#F2F1ED] sm:text-5xl lg:text-6xl">
                {FRAGRANCE_EXTENSION.title}
              </h3>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#BDBDBD]">
                {FRAGRANCE_EXTENSION.note}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {FRAGRANCE_EXTENSION.labels.map((label) => (
                  <span
                    key={label}
                    className="border border-[#F2F1ED]/15 px-3 py-2 font-mono text-[10px] tracking-[0.14em] text-[#F2F1ED]/85"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 items-center gap-2 border border-[#F2F1ED]/30 px-6 font-mono text-[10px] tracking-[0.22em] text-[#F2F1ED] transition-colors duration-300 hover:bg-[#F2F1ED] hover:text-[#050505]"
              >
                INQUIRE ON INSTAGRAM
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
