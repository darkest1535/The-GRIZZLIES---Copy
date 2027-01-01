"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE } from "@/components/motion";

export function ProductDrawer() {
  const { activeProduct, setActiveProduct, addToBag } = useStore();
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [selectedSize, setSelectedSize] = useState("L");

  useEffect(() => {
    setSelectedSlide(0);
    if (activeProduct) {
      setSelectedSize(activeProduct.sizes[1] ?? activeProduct.sizes[0] ?? "L");
    }
  }, [activeProduct]);

  useEffect(() => {
    if (!activeProduct) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeProduct, setActiveProduct]);

  const currentSlide = activeProduct?.gallery[selectedSlide] ?? activeProduct?.gallery[0];

  return (
    <AnimatePresence>
      {activeProduct && currentSlide && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.label}
        >
          <motion.button
            type="button"
            aria-label="Close product viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
            className="absolute inset-0 bg-[#050505]/86 cursor-pointer"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[#F2F1ED]/18 bg-[#050505] text-[#F2F1ED]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#F2F1ED]/15 bg-[#050505] px-6 py-4">
              <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                <span>[ PIECE {activeProduct.index} ]</span>
                <span className="hidden sm:inline">
                  {activeProduct.categoryLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/25 hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                aria-label="Close viewer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Active gallery plate */}
            <div
              className={`border-b border-[#F2F1ED]/15 p-5 sm:p-8 ${
                activeProduct.surface === "light"
                  ? "bg-[#F2F1ED]"
                  : "bg-[#151515]"
              }`}
            >
              <div className="relative mx-auto h-[46vh] w-full max-w-xl sm:h-[54vh]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.src}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div
                className={`mt-4 text-center font-mono text-[10px] tracking-[0.24em] ${
                  activeProduct.surface === "light"
                    ? "text-[#050505]/65"
                    : "text-[#BDBDBD]"
                }`}
              >
                {currentSlide.caption}
              </div>

              {/* Thumbnail strip (front, back, on-body, macro details!) */}
              {activeProduct.gallery.length > 1 && (
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {activeProduct.gallery.map((plate, idx) => (
                    <button
                      key={plate.src}
                      type="button"
                      onClick={() => setSelectedSlide(idx)}
                      className={`relative h-16 w-14 overflow-hidden border transition-all cursor-pointer ${
                        idx === selectedSlide
                          ? activeProduct.surface === "light"
                            ? "border-[#050505] opacity-100"
                            : "border-[#F2F1ED] opacity-100"
                          : "border-[#888888]/30 opacity-50 hover:opacity-85"
                      } ${
                        activeProduct.surface === "light"
                          ? "bg-[#F2F1ED]"
                          : "bg-[#050505]"
                      }`}
                      aria-label={plate.caption}
                    >
                      <Image
                        src={plate.src}
                        alt={plate.alt}
                        fill
                        sizes="56px"
                        className="object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Metadata & actions */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.24em] text-[#888888]">
                    {activeProduct.status}
                  </p>
                  <h3 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[#F2F1ED] sm:text-5xl">
                    {activeProduct.label}
                  </h3>
                </div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#BDBDBD]">
                  {activeProduct.price ?? "PRICE ON DM"}
                </p>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#BDBDBD]">
                {activeProduct.description}
              </p>

              {/* Size picker */}
              <div className="mt-7 border-t border-[#F2F1ED]/15 pt-6">
                <p className="mb-3 font-mono text-[10px] tracking-[0.24em] text-[#888888]">
                  [ SELECT SIZE — CONFIRM ON DM ]
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 min-w-[3.5rem] border px-4 font-mono text-[11px] tracking-[0.18em] transition-colors cursor-pointer ${
                        selectedSize === size
                          ? "border-[#F2F1ED] bg-[#F2F1ED] text-[#050505]"
                          : "border-[#F2F1ED]/25 text-[#BDBDBD] hover:border-[#F2F1ED]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    addToBag(activeProduct, selectedSize);
                    setActiveProduct(null);
                  }}
                  className="h-12 border border-[#F2F1ED] bg-[#F2F1ED] font-mono text-[11px] tracking-[0.22em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F2F1ED] cursor-pointer"
                >
                  ADD TO BAG — {selectedSize}
                </button>
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 border border-[#F2F1ED]/30 font-mono text-[11px] tracking-[0.22em] text-[#F2F1ED] transition-colors hover:border-[#F2F1ED]"
                >
                  DM {SITE_CONFIG.instagram.handle}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>

              {/* Verified specifications */}
              <div className="mt-9 border-t border-[#F2F1ED]/15 pt-6">
                <p className="mb-3 font-mono text-[10px] tracking-[0.24em] text-[#888888]">
                  [ VERIFIED SPECIFICATIONS ]
                </p>
                <ul className="divide-y divide-[#F2F1ED]/10 border-t border-b border-[#F2F1ED]/10">
                  {activeProduct.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center justify-between py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#F2F1ED]"
                    >
                      <span>{spec}</span>
                      <span className="h-1 w-1 bg-[#888888]" />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified size chart (only shown where printed on image) */}
              {activeProduct.sizeChart && (
                <div className="mt-7">
                  <p className="mb-3 font-mono text-[10px] tracking-[0.24em] text-[#888888]">
                    [ SIZE CHART PRINTED ON SHEET ]
                  </p>
                  <div className="border border-[#F2F1ED]/15">
                    <div className="grid grid-cols-3 border-b border-[#F2F1ED]/15 bg-[#151515] px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#888888]">
                      <span>SIZE</span>
                      <span>LENGTH</span>
                      <span>WAIST</span>
                    </div>
                    {activeProduct.sizeChart.map((row) => (
                      <div
                        key={row.size}
                        className="grid grid-cols-3 border-b border-[#F2F1ED]/10 px-4 py-2.5 font-mono text-xs last:border-b-0"
                      >
                        <span>{row.size}</span>
                        <span>{row.length}</span>
                        <span>{row.waist}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
