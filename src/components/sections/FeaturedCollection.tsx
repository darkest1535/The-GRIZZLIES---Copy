"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import {
  APPAREL_ARCHIVE,
  BRAND,
  type GarmentPiece,
} from "@/data/brand";
import {
  EDITORIAL_EASE,
  EditorialReveal,
  HairlineRule,
  ImageCurtainReveal,
  LineMaskReveal,
} from "@/components/motion";
import { PieceViewerDrawer } from "./PieceViewerDrawer";

type FilterKey = "ALL" | "TOPS" | "BOTTOMS";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "ALL", label: "ALL" },
  { key: "TOPS", label: "TOPS & HOODIES" },
  { key: "BOTTOMS", label: "BOTTOMS" },
];

export function FeaturedCollection() {
  const [filter, setFilter] = useState<FilterKey>("ALL");
  const [activePiece, setActivePiece] = useState<GarmentPiece | null>(null);

  const pieces = useMemo(() => {
    if (filter === "ALL") return APPAREL_ARCHIVE;
    if (filter === "TOPS") {
      return APPAREL_ARCHIVE.filter(
        (p) =>
          p.category.includes("TOPS") ||
          p.category.includes("OUTERWEAR") ||
          p.category.includes("ZIP HOODIE")
      );
    }
    return APPAREL_ARCHIVE.filter((p) => p.category.includes("BOTTOMS"));
  }, [filter]);

  return (
    <section
      id="collection"
      className="relative w-full bg-[#050505] py-24 text-[#F2F1ED] sm:py-32 lg:py-36"
      aria-label="Featured clothing archive"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Top index */}
        <div className="flex items-center justify-between pb-6 font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
          <span>[ 03 / APPAREL ARCHIVE ]</span>
          <span>VERIFIED PHOTOGRAPHY ONLY</span>
        </div>
        <HairlineRule />

        {/* Section heading + filter bar */}
        <div className="mt-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2
              className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#F2F1ED]"
              style={{ fontSize: "clamp(3.1rem, 7.6vw, 6.8rem)" }}
            >
              <LineMaskReveal>FEATURED</LineMaskReveal>
              <LineMaskReveal delay={0.1} className="text-[#BDBDBD]">
                CLOTHING
              </LineMaskReveal>
            </h2>
            <p className="mt-4 max-w-md font-mono text-[11px] leading-relaxed tracking-[0.14em] text-[#BDBDBD]">
              Select any piece to inspect the original photograph and verified
              specs. Availability and pricing via Instagram DM.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter clothing archive"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.key;
              const count =
                item.key === "ALL"
                  ? APPAREL_ARCHIVE.length
                  : item.key === "TOPS"
                  ? APPAREL_ARCHIVE.filter(
                      (p) =>
                        p.category.includes("TOPS") ||
                        p.category.includes("OUTERWEAR") ||
                        p.category.includes("ZIP HOODIE")
                    ).length
                  : APPAREL_ARCHIVE.filter((p) =>
                      p.category.includes("BOTTOMS")
                    ).length;

              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.key)}
                  className={`relative border px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "border-[#F2F1ED] bg-[#F2F1ED] text-[#050505]"
                      : "border-[#F2F1ED]/20 bg-transparent text-[#BDBDBD] hover:border-[#F2F1ED]/60 hover:text-[#F2F1ED]"
                  }`}
                >
                  {item.label} [{String(count).padStart(2, "0")}]
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical editorial grid (ALL view uses magazine rhythm) */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24"
        >
          {pieces.map((piece, idx) => {
            // Asymmetrical 12-column editorial layout for ALL view
            let spanClass = "lg:col-span-6";
            if (filter === "ALL") {
              if (idx === 0) spanClass = "lg:col-span-7";
              else if (idx === 1) spanClass = "lg:col-span-5 lg:mt-20";
              else if (idx === 2) spanClass = "lg:col-span-8";
              else if (idx === 3) spanClass = "lg:col-span-4";
              else if (idx === 4) spanClass = "lg:col-span-6";
              else if (idx === 5) spanClass = "lg:col-span-6 lg:mt-16";
            }

            return (
              <EditorialReveal
                key={piece.id}
                delay={Math.min(idx * 0.06, 0.3)}
                className={spanClass}
              >
                <article className="group flex h-full flex-col">
                  {/* Interactive image frame — exact aspect ratio preserved */}
                  <button
                    type="button"
                    onClick={() => setActivePiece(piece)}
                    className={`relative block w-full overflow-hidden border text-left transition-colors duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F2F1ED] ${
                      piece.surface === "light"
                        ? "border-[#F2F1ED]/30 bg-[#F2F1ED] p-4 sm:p-6 hover:border-[#F2F1ED]"
                        : "border-[#F2F1ED]/15 bg-[#151515] hover:border-[#F2F1ED]/55"
                    }`}
                    aria-label={`Inspect ${piece.label}`}
                  >
                    <ImageCurtainReveal delay={0.05}>
                      <div className={`relative w-full ${piece.aspectClass}`}>
                        <Image
                          src={piece.image}
                          alt={piece.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 55vw"
                          className="object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                    </ImageCurtainReveal>

                    {/* Architectural corner brackets on hover */}
                    <span
                      className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#F2F1ED] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        borderColor:
                          piece.surface === "light" ? "#050505" : "#F2F1ED",
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        borderColor:
                          piece.surface === "light" ? "#050505" : "#F2F1ED",
                      }}
                      aria-hidden="true"
                    />

                    {/* Subtle inspect pill */}
                    <span
                      className={`absolute right-4 top-4 inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[9px] tracking-[0.22em] transition-all duration-300 ${
                        piece.surface === "light"
                          ? "bg-[#050505] text-[#F2F1ED]"
                          : "border border-[#F2F1ED]/25 bg-[#050505]/85 text-[#F2F1ED] backdrop-blur-sm group-hover:bg-[#F2F1ED] group-hover:text-[#050505]"
                      }`}
                    >
                      <Plus className="h-3 w-3" strokeWidth={1.6} />
                      INSPECT
                    </span>
                  </button>

                  {/* Minimal editorial metadata footer */}
                  <div className="mt-4 flex flex-1 flex-col justify-between border-t border-[#F2F1ED]/12 pt-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD]">
                          [{piece.index}] — {piece.category}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#F2F1ED] transition-colors group-hover:text-white sm:text-3xl">
                          {piece.label}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActivePiece(piece)}
                        className="mt-1 inline-flex shrink-0 items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD] transition-colors hover:text-[#F2F1ED] cursor-pointer"
                      >
                        VIEW
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-[#BDBDBD]">
                      <span>{piece.specs[0]}</span>
                      <span className="border border-[#F2F1ED]/20 px-2.5 py-1 text-[9px] text-[#F2F1ED]">
                        {piece.status}
                      </span>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </motion.div>

        {/* Bottom archive ordering bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mt-20 flex flex-col items-start justify-between gap-6 border border-[#F2F1ED]/15 bg-[#151515] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
              [ HOW TO ORDER ]
            </p>
            <p className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.03em] text-[#F2F1ED] sm:text-3xl">
              {BRAND.storeStatus} · {BRAND.delivery}
            </p>
          </div>
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 border border-[#F2F1ED] bg-[#F2F1ED] px-7 font-mono text-[11px] tracking-[0.2em] text-[#050505] transition-colors duration-300 hover:bg-transparent hover:text-[#F2F1ED]"
          >
            DM {BRAND.instagram.handle}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </a>
        </motion.div>
      </div>

      {/* Interactive uncropped viewer drawer */}
      <PieceViewerDrawer
        piece={activePiece}
        onClose={() => setActivePiece(null)}
      />
    </section>
  );
}
