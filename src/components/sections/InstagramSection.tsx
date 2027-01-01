"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { BRAND, INSTAGRAM_FRAMES } from "@/data/brand";
import {
  EditorialReveal,
  HairlineRule,
  ImageCurtainReveal,
  LineMaskReveal,
} from "@/components/motion";

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="relative w-full bg-[#F2F1ED] py-24 text-[#050505] sm:py-32 lg:py-36"
      aria-label="Instagram community section"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between pb-6 font-mono text-[10px] tracking-[0.26em] text-[#050505]/65">
          <span>[ 06 / SOCIAL ]</span>
          <span>INSTAGRAM</span>
        </div>
        <HairlineRule className="bg-[#050505]/18" />

        {/* Header row */}
        <div className="mt-12 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#050505]/70">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
              OFFICIAL ACCOUNT
            </p>
            <h2
              className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.025em] text-[#050505]"
              style={{ fontSize: "clamp(3rem, 8.2vw, 7.2rem)" }}
            >
              <LineMaskReveal>{BRAND.instagram.handle}</LineMaskReveal>
            </h2>
          </div>

          {/* Verified profile stats */}
          <EditorialReveal delay={0.12} className="lg:col-span-5">
            <div className="grid grid-cols-3 border border-[#050505]/20">
              {[
                { label: "POSTS", value: BRAND.instagram.posts },
                { label: "FOLLOWERS", value: BRAND.instagram.followers },
                { label: "FOLLOWING", value: BRAND.instagram.following },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-r border-[#050505]/20 p-4 last:border-r-0 sm:p-5"
                >
                  <p className="font-display text-3xl font-bold leading-none text-[#050505] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-[#050505]/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-[#050505]/70">
              {BRAND.tagline} · {BRAND.delivery} · {BRAND.location}
            </p>
          </EditorialReveal>
        </div>

        {/* 4-frame curated lookbook crop strip (from real uploaded photography) */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {INSTAGRAM_FRAMES.map((frame, idx) => (
            <EditorialReveal key={frame.id} delay={idx * 0.07}>
              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden border border-[#050505]/18 bg-[#151515]"
                aria-label={`${frame.caption} on Instagram`}
              >
                <ImageCurtainReveal delay={idx * 0.05}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={frame.image}
                      alt={frame.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className={`object-cover ${frame.position} ${frame.scale} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-110`}
                    />
                  </div>
                </ImageCurtainReveal>
                <div className="flex items-center justify-between border-t border-[#050505]/15 bg-[#F2F1ED] px-3.5 py-2.5 font-mono text-[9px] tracking-[0.2em] text-[#050505]">
                  <span>{frame.caption}</span>
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </div>
              </a>
            </EditorialReveal>
          ))}
        </div>

        {/* Bottom action bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#050505]/18 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="relative h-12 w-12 overflow-hidden rounded-full border border-[#050505]/25 bg-[#050505]">
              <Image
                src={BRAND.logoSrc}
                alt="GRIZZZLYY profile avatar"
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <div className="font-mono text-[10px] tracking-[0.2em]">
              <p className="font-medium text-[#050505]">
                {BRAND.instagram.handle}
              </p>
              <p className="mt-0.5 text-[#050505]/65">
                {BRAND.storeStatus} · FB: {BRAND.instagram.facebook}
              </p>
            </div>
          </div>

          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-3 border border-[#050505] bg-[#050505] px-8 font-mono text-[11px] tracking-[0.22em] text-[#F2F1ED] transition-colors duration-300 hover:bg-transparent hover:text-[#050505]"
          >
            FOLLOW {BRAND.instagram.handle}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
