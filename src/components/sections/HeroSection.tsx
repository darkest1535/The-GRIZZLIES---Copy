"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { BRAND } from "@/data/brand";
import { EDITORIAL_EASE, LineMaskReveal } from "@/components/motion";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-6.1rem)] w-full flex-col justify-between overflow-hidden bg-[#050505]"
      aria-label="Hero showcase"
    >
      {/* Background photographic canvas — verified lookbook triptych WA0009 */}
      <motion.div
        initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.4 }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        transition={{ duration: 1.15, ease: EDITORIAL_EASE }}
        style={{ y: mediaY, scale: mediaScale }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/IMG-20261225-WA0009.jpg"
            alt="THE GRIZZLIES black oversized crewneck lookbook campaign"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[56%_22%] brightness-[0.82] contrast-[1.06]"
          />
          {/* Asymmetric editorial scrim for razor-sharp typography legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/78 to-[#050505]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/45" />
        </div>
      </motion.div>

      {/* Subtle architectural film grain */}
      <div
        className="editorial-grain pointer-events-none absolute inset-0 opacity-[0.045]"
        aria-hidden="true"
      />

      {/* Vertical editorial guide lines */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1680px] grid-cols-12 px-10 lg:grid"
        aria-hidden="true"
      >
        <div className="col-span-5 border-r border-[#F2F1ED]/[0.07]" />
        <div className="col-span-4 border-r border-[#F2F1ED]/[0.07]" />
      </div>

      {/* Top coordinate bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] items-center justify-between px-4 pt-6 sm:px-6 lg:px-10 lg:pt-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EDITORIAL_EASE }}
          className="flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]"
        >
          <span className="h-1.5 w-1.5 bg-[#F2F1ED]" aria-hidden="true" />
          <span>{BRAND.established}</span>
          <span className="hidden text-[#F2F1ED]/30 sm:inline">/</span>
          <span className="hidden sm:inline">{BRAND.markName}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EDITORIAL_EASE }}
          className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]"
        >
          {BRAND.location}
        </motion.div>
      </div>

      {/* Center hero composition */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-end gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16"
      >
        <div className="lg:col-span-7">
          {/* Official logo reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: EDITORIAL_EASE }}
            className="mb-7 inline-flex items-center gap-4 border border-[#F2F1ED]/20 bg-[#050505]/70 pr-5 backdrop-blur-sm"
          >
            <span className="relative h-12 w-12 overflow-hidden border-r border-[#F2F1ED]/20 bg-[#050505]">
              <Image
                src={BRAND.logoSrc}
                alt="Official GRIZZZLYY crowned grizzly logo"
                fill
                priority
                sizes="48px"
                className="object-cover mix-blend-lighten"
              />
            </span>
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#F2F1ED]">
              {BRAND.instagram.handle}
            </span>
          </motion.div>

          {/* Primary headline */}
          <h1
            className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#F2F1ED]"
            style={{ fontSize: "clamp(3.9rem, 11.2vw, 9.8rem)" }}
          >
            <LineMaskReveal mount delay={0.3}>
              ESCAPE
            </LineMaskReveal>
            <LineMaskReveal mount delay={0.44} className="text-[#F2F1ED]">
              <span className="text-[#BDBDBD]">THE</span> ORDINARY
            </LineMaskReveal>
          </h1>

          {/* Supporting verified subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-xl font-mono text-[11px] leading-relaxed tracking-[0.22em] text-[#BDBDBD] sm:text-xs"
          >
            {BRAND.pillars.join(" × ")} — {BRAND.storeStatus}.{" "}
            {BRAND.delivery}.
          </motion.p>

          {/* Architectural rectangular CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.74, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#collection"
              className="group inline-flex h-12 items-center justify-center gap-3 border border-[#F2F1ED] bg-[#F2F1ED] px-7 font-mono text-[11px] tracking-[0.2em] text-[#050505] transition-colors duration-300 hover:bg-transparent hover:text-[#F2F1ED]"
            >
              EXPLORE COLLECTION
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </Link>
            <Link
              href="#campaign"
              className="inline-flex h-12 items-center justify-center border border-[#F2F1ED]/35 bg-[#050505]/45 px-7 font-mono text-[11px] tracking-[0.2em] text-[#F2F1ED] backdrop-blur-xs transition-colors duration-300 hover:border-[#F2F1ED] hover:bg-[#151515]"
            >
              VIEW CAMPAIGN
            </Link>
          </motion.div>
        </div>

        {/* Right editorial plate indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: EDITORIAL_EASE }}
          className="hidden justify-end lg:col-span-5 lg:flex"
        >
          <div className="w-64 border border-[#F2F1ED]/20 bg-[#050505]/72 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.24em] text-[#BDBDBD]">
              <span>[ PLATE 01 ]</span>
              <span>ARCHIVE</span>
            </div>
            <div className="relative mt-3 aspect-[1280/1170] w-full overflow-hidden border border-[#F2F1ED]/12 bg-[#151515]">
              <Image
                src="/images/IMG-20261225-WA0009.jpg"
                alt="Featured crewneck lookbook plate"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#F2F1ED]">
              <span>{BRAND.motto.split(" • ")[0]}</span>
              <span className="text-[#BDBDBD]">{BRAND.established}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom architectural strip */}
      <div className="relative z-10 border-t border-[#F2F1ED]/15 bg-[#050505]/75 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-6 font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD]">
            <span>{BRAND.motto}</span>
            <span className="hidden text-[#F2F1ED]/30 md:inline">|</span>
            <span className="hidden md:inline">{BRAND.delivery}</span>
          </div>
          <Link
            href="#wordmark"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#F2F1ED] transition-opacity hover:opacity-70"
          >
            SCROLL
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
