"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import {
  EditorialReveal,
  HairlineRule,
  LineMaskReveal,
} from "@/components/motion";

export function BrandStatement() {
  return (
    <section
      id="statement"
      className="relative w-full bg-[#F2F1ED] py-24 text-[#050505] sm:py-32 lg:py-40"
      aria-label="ESCAPE THE ORDINARY brand statement"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Top index rule */}
        <div className="flex items-center justify-between pb-6 font-mono text-[10px] tracking-[0.26em] text-[#050505]/65">
          <span>[ 02 / STATEMENT ]</span>
          <span>{BRAND.established}</span>
        </div>
        <HairlineRule className="bg-[#050505]/18" />

        {/* Asymmetric statement composition */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Left massive display statement */}
          <div className="lg:col-span-8">
            <h2
              className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.025em] text-[#050505]"
              style={{ fontSize: "clamp(3.8rem, 11.5vw, 10.5rem)" }}
            >
              <LineMaskReveal>ESCAPE</LineMaskReveal>
              <LineMaskReveal delay={0.1}>
                <span className="font-light italic tracking-[0.02em]">THE</span>
              </LineMaskReveal>
              <LineMaskReveal delay={0.2}>ORDINARY</LineMaskReveal>
            </h2>
          </div>

          {/* Right structured verified metadata column */}
          <EditorialReveal
            delay={0.18}
            className="flex flex-col justify-between border-t border-[#050505]/18 pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            <div className="space-y-8">
              <div className="relative h-28 w-28 overflow-hidden bg-[#050505] p-1">
                <Image
                  src={BRAND.logoSrc}
                  alt="GRIZZZLYY circular crowned grizzly artwork"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <p className="font-mono text-[10px] tracking-[0.24em] text-[#050505]/60">
                  VERIFIED BRAND ETHOS
                </p>
                <p className="font-display text-3xl font-bold uppercase tracking-[0.04em] text-[#050505] sm:text-4xl">
                  {BRAND.motto}
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-[#050505]/75">
                  {BRAND.pillars.join(" × ")}. {BRAND.storeStatus} with{" "}
                  {BRAND.delivery.toLowerCase()}. {BRAND.location}.
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-[#050505]/18 pt-6">
              <div className="grid grid-cols-2 gap-6 font-mono text-[10px] tracking-[0.18em]">
                <div>
                  <p className="text-[#050505]/50">HANDLE</p>
                  <p className="mt-1 text-[#050505]">
                    {BRAND.instagram.handle}
                  </p>
                </div>
                <div>
                  <p className="text-[#050505]/50">DISPATCH</p>
                  <p className="mt-1 text-[#050505]">{BRAND.delivery}</p>
                </div>
              </div>

              <Link
                href="#collection"
                className="mt-8 inline-flex h-12 w-full items-center justify-between border border-[#050505] bg-[#050505] px-6 font-mono text-[11px] tracking-[0.2em] text-[#F2F1ED] transition-colors duration-300 hover:bg-transparent hover:text-[#050505]"
              >
                VIEW VERIFIED ARCHIVE
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
