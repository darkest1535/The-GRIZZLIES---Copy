"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/catalog";
import { EDITORIAL_EASE, LineMaskReveal } from "@/components/motion";

export function HeroCampaign() {
  const heroRef = useRef<HTMLElement>(null);
  const [introActive, setIntroActive] = useState(true);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

  useEffect(() => {
    const t = window.setTimeout(() => setIntroActive(false), 950);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#050505] text-[#F2F1ED]"
      aria-label="THE GRIZZLIES flagship campaign hero"
    >
      {/* Fast fashion-film shutter intro (skippable) */}
      <AnimatePresence>
        {introActive && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-[#F2F1ED]"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.45em" }}
              animate={{ opacity: 1, letterSpacing: "0.28em" }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="font-mono text-[10px] text-[#BDBDBD]"
            >
              {SITE_CONFIG.established} · {SITE_CONFIG.markName}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mt-3 font-display text-5xl font-extrabold uppercase tracking-[0.06em] sm:text-7xl"
            >
              {SITE_CONFIG.brandName}
            </motion.p>
            <button
              type="button"
              onClick={() => setIntroActive(false)}
              className="absolute right-6 bottom-6 border border-[#F2F1ED]/25 px-4 py-2 font-mono text-[9px] tracking-[0.26em] text-[#BDBDBD] transition-colors hover:border-[#F2F1ED] hover:text-[#F2F1ED] cursor-pointer"
            >
              SKIP INTRO
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top campaign metadata hairline */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1720px] items-center justify-between border-b border-[#F2F1ED]/12 px-4 py-3 font-mono text-[9px] tracking-[0.24em] text-[#BDBDBD] sm:px-6 lg:px-10">
        <span>{SITE_CONFIG.established} — CAMPAIGN 01</span>
        <span className="hidden md:inline">{SITE_CONFIG.pillars}</span>
        <span>{SITE_CONFIG.location}</span>
      </div>

      {/* Monumental campaign photography dominating viewport */}
      <div className="relative flex flex-1 flex-col justify-between">
        <div className="relative mx-auto grid min-h-[70svh] w-full max-w-[1720px] flex-1 grid-cols-1 lg:grid-cols-12">
          {/* Dominant Portrait A — Full-body back view with arched GRIZZZLYY script */}
          <motion.div
            style={{ y: backY }}
            className="relative min-h-[58svh] border-b border-[#F2F1ED]/12 lg:col-span-6 lg:min-h-[76svh] lg:border-r lg:border-b-0"
          >
            <Image
              src="/images/editorial/wa0009-model-back.jpg"
              alt="THE GRIZZLIES black oversized crewneck back view with arched GRIZZZLYY script"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[50%_18%] contrast-[1.06] brightness-[0.88]"
            />
            <div className="pointer-events-none absolute top-4 left-4 font-mono text-[9px] tracking-[0.22em] text-[#F2F1ED]/80">
              PLATE 01 / BACK
            </div>
          </motion.div>

          {/* Dominant Portrait B — Full-body front view with chest star (visible side-by-side on desktop) */}
          <motion.div
            style={{ y: frontY }}
            className="relative hidden min-h-[76svh] lg:col-span-6 lg:block"
          >
            <Image
              src="/images/editorial/wa0009-model-front.jpg"
              alt="THE GRIZZLIES black oversized crewneck front view with four-point chest star"
              fill
              priority
              sizes="50vw"
              className="object-cover object-[50%_16%] contrast-[1.06] brightness-[0.82]"
            />
            <div className="pointer-events-none absolute top-4 right-4 font-mono text-[9px] tracking-[0.22em] text-[#F2F1ED]/80">
              PLATE 02 / FRONT
            </div>
          </motion.div>

          {/* Film texture overlay */}
          <div
            className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
            aria-hidden="true"
          />

          {/* OVERSIZED INTERACTING WORDMARK — blends across BOTH real photographs */}
          <motion.div
            style={{ x: wordmarkX }}
            className="pointer-events-none absolute inset-x-0 bottom-[18%] z-10 select-none overflow-hidden px-3 sm:bottom-[14%] sm:px-6 lg:bottom-[16%] lg:px-8"
          >
            <h1
              className="text-center font-display font-extrabold uppercase leading-[0.78] tracking-[-0.03em] text-[#F2F1ED] mix-blend-difference"
              style={{ fontSize: "clamp(3.8rem, 15.6vw, 17.5rem)" }}
            >
              <LineMaskReveal mount delay={0.1}>
                {SITE_CONFIG.brandName}
              </LineMaskReveal>
            </h1>
          </motion.div>
        </div>

        {/* Bottom editorial statement bar */}
        <div className="relative z-20 border-t border-[#F2F1ED]/14 bg-[#050505]">
          <div className="mx-auto grid w-full max-w-[1720px] grid-cols-1 items-center gap-5 px-4 py-5 sm:px-6 md:grid-cols-12 lg:px-10 lg:py-6">
            <div className="md:col-span-5">
              <p className="font-editorial text-3xl italic leading-none text-[#F2F1ED] sm:text-4xl">
                {SITE_CONFIG.tagline}
              </p>
            </div>
            <div className="md:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD]">
                {SITE_CONFIG.pillars}
              </p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.22em] text-[#888888]">
                {SITE_CONFIG.storeStatus} · {SITE_CONFIG.delivery}
              </p>
            </div>
            <div className="flex md:col-span-3 md:justify-end">
              <Link
                href="#shop"
                className="group inline-flex h-11 items-center justify-center gap-3 border border-[#F2F1ED] bg-[#F2F1ED] px-6 font-mono text-[10px] tracking-[0.22em] text-[#050505] transition-colors duration-300 hover:bg-transparent hover:text-[#F2F1ED]"
              >
                EXPLORE SHOP
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.6}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
