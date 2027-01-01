"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { COLLECTIONS_INDEX } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE, HairlineRule } from "@/components/motion";

export function CollectionsIndex() {
  const { setShopFilter } = useStore();
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const current = COLLECTIONS_INDEX[hoveredIdx];

  const handleSelect = (category: "ALL" | "TOPS" | "HOODIES" | "BOTTOMS") => {
    setShopFilter(category);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="collections"
      className="relative w-full border-t border-[#F2F1ED]/14 bg-[#050505] py-24 text-[#F2F1ED] sm:py-32"
      aria-label="Collections index"
    >
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between pb-5 font-mono text-[9px] tracking-[0.26em] text-[#888888]">
          <span>[ SPREAD 04 / COLLECTIONS ]</span>
          <span>INDEX VIEW</span>
        </div>
        <HairlineRule />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Interactive typographic index list */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#F2F1ED]/14 border-t border-b border-[#F2F1ED]/14">
              {COLLECTIONS_INDEX.map((entry, idx) => {
                const active = hoveredIdx === idx;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      onClick={() => handleSelect(entry.filterCategory)}
                      className={`group flex w-full flex-col justify-between gap-4 py-7 text-left transition-colors duration-300 sm:flex-row sm:items-center sm:py-9 cursor-pointer ${
                        active ? "text-[#F2F1ED]" : "text-[#888888]"
                      }`}
                    >
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span className="font-mono text-[11px] tracking-[0.2em]">
                          {entry.index}
                        </span>
                        <div>
                          <span className="block font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-[0.01em] transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl lg:text-6xl">
                            {entry.title}
                          </span>
                          <span className="mt-2 block text-xs text-[#888888] sm:text-sm">
                            {entry.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 pl-10 font-mono text-[10px] tracking-[0.2em] sm:pl-0">
                        <span>{entry.pieceCount}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Live cross-fading preview plate */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 border border-[#F2F1ED]/16 bg-[#151515] p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#050505]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={current.previewImage}
                      alt={current.previewAlt}
                      fill
                      sizes="32vw"
                      className={
                        current.id === "archive-plate"
                          ? "object-contain bg-[#F2F1ED] p-3"
                          : "object-cover object-top"
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[9px] tracking-[0.22em] text-[#BDBDBD]">
                <span>{current.index} / PREVIEW</span>
                <span>{current.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
