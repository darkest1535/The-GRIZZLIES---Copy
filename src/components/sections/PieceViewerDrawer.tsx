"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { BRAND, type GarmentPiece } from "@/data/brand";
import { EDITORIAL_EASE } from "@/components/motion";

interface PieceViewerDrawerProps {
  piece: GarmentPiece | null;
  onClose: () => void;
}

export function PieceViewerDrawer({ piece, onClose }: PieceViewerDrawerProps) {
  useEffect(() => {
    if (!piece) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [piece, onClose]);

  return (
    <AnimatePresence>
      {piece && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={piece.label}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close detail viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050505]/82 backdrop-blur-sm cursor-pointer"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#F2F1ED]/18 bg-[#050505] text-[#F2F1ED]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#F2F1ED]/15 bg-[#050505]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                <span>[ PIECE {piece.index} ]</span>
                <span className="hidden sm:inline">{piece.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/25 text-[#F2F1ED] transition-colors hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                aria-label="Close piece viewer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Original uncropped photograph */}
            <div
              className={`w-full border-b border-[#F2F1ED]/15 p-5 sm:p-8 ${
                piece.surface === "light" ? "bg-[#F2F1ED]" : "bg-[#151515]"
              }`}
            >
              <div
                className={`relative mx-auto w-full ${piece.aspectClass} max-h-[65vh] overflow-hidden`}
              >
                <Image
                  src={piece.image}
                  alt={piece.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Verified details */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                    {piece.status}
                  </p>
                  <h3 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-[0.01em] text-[#F2F1ED]">
                    {piece.label}
                  </h3>
                  <p className="pt-2 text-sm leading-relaxed text-[#BDBDBD]">
                    {piece.note}
                  </p>
                </div>

                {/* Specs printed / verified */}
                <div className="border-t border-[#F2F1ED]/15 pt-5">
                  <p className="mb-3 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                    [ VERIFIED DETAILS ]
                  </p>
                  <ul className="divide-y divide-[#F2F1ED]/10 border-t border-b border-[#F2F1ED]/10">
                    {piece.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center justify-between py-2.5 font-mono text-[11px] tracking-[0.1em] text-[#F2F1ED]"
                      >
                        <span>{spec}</span>
                        <span className="h-1 w-1 bg-[#BDBDBD]" />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Optional verified size chart (only shown where printed on asset) */}
                {piece.sizeChart && (
                  <div className="pt-1">
                    <p className="mb-3 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                      [ SIZE CHART ON POSTER ]
                    </p>
                    <div className="border border-[#F2F1ED]/15">
                      <div className="grid grid-cols-3 border-b border-[#F2F1ED]/15 bg-[#151515] px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD]">
                        <span>SIZE</span>
                        <span>LENGTH</span>
                        <span>WAIST</span>
                      </div>
                      {piece.sizeChart.map((row) => (
                        <div
                          key={row.size}
                          className="grid grid-cols-3 border-b border-[#F2F1ED]/10 px-4 py-2.5 font-mono text-xs text-[#F2F1ED] last:border-b-0"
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

              {/* Order CTA */}
              <div className="mt-8 space-y-3 border-t border-[#F2F1ED]/15 pt-6">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#BDBDBD]">
                  Pricing &amp; availability confirmed via Instagram DM.
                </p>
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 border border-[#F2F1ED] bg-[#F2F1ED] font-mono text-[11px] tracking-[0.22em] text-[#050505] transition-colors duration-300 hover:bg-transparent hover:text-[#F2F1ED]"
                >
                  DM {BRAND.instagram.handle}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
