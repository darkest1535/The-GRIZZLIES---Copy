"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Minus, Plus, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE } from "@/components/motion";

export function BagDrawer() {
  const { bag, bagCount, bagOpen, setBagOpen, updateQty, removeFromBag, clearBag } =
    useStore();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!bagOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBagOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [bagOpen, setBagOpen]);

  const handleCopy = async () => {
    const summary = [
      `THE GRIZZLIES / ${SITE_CONFIG.instagram.handle} — Inquiry List`,
      ...bag.map(
        (item) => `- ${item.label} | Size: ${item.size} | Qty: ${item.quantity}`
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Inquiry bag"
        >
          <motion.button
            type="button"
            aria-label="Close bag"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            className="absolute inset-0 bg-[#050505]/82 cursor-pointer"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#F2F1ED]/18 bg-[#050505] text-[#F2F1ED]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F2F1ED]/15 px-6 py-5">
              <span className="font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
                [ INQUIRY BAG ({bagCount}) ]
              </span>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/20 hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                aria-label="Close bag drawer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {bag.length === 0 ? (
                <div className="flex h-full flex-col items-start justify-center">
                  <p className="font-editorial text-4xl italic text-[#F2F1ED]">
                    Your bag is empty.
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#888888]">
                    Select garments from the catalogue to build an inquiry list
                    for {SITE_CONFIG.instagram.handle}.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#F2F1ED]/12">
                  {bag.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 py-5 first:pt-0"
                    >
                      <div
                        className={`relative h-24 w-20 shrink-0 overflow-hidden border border-[#F2F1ED]/15 ${
                          item.surface === "light"
                            ? "bg-[#F2F1ED]"
                            : "bg-[#151515]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.label}
                          fill
                          sizes="80px"
                          className="object-contain"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-xl font-bold uppercase leading-tight text-[#F2F1ED]">
                              {item.label}
                            </p>
                            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#888888]">
                              SIZE: {item.size} · PRICE ON DM
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromBag(item.productId, item.size)
                            }
                            className="text-[#888888] transition-colors hover:text-[#F2F1ED] cursor-pointer"
                            aria-label={`Remove ${item.label}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-3 inline-flex w-fit items-center border border-[#F2F1ED]/20">
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(item.productId, item.size, -1)
                            }
                            className="flex h-7 w-7 items-center justify-center hover:bg-[#151515] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                          <span className="min-w-[2rem] text-center font-mono text-[11px]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(item.productId, item.size, 1)
                            }
                            className="flex h-7 w-7 items-center justify-center hover:bg-[#151515] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {bag.length > 0 && (
              <div className="space-y-3 border-t border-[#F2F1ED]/15 bg-[#151515] p-6">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                  <span className="text-[#BDBDBD]">PRICING &amp; AVAILABILITY</span>
                  <span className="text-[#F2F1ED]">CONFIRMED ON DM</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-11 w-full items-center justify-center gap-2 border border-[#F2F1ED]/30 bg-transparent font-mono text-[10px] tracking-[0.22em] text-[#F2F1ED] transition-colors hover:border-[#F2F1ED] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
                      COPIED INQUIRY LIST
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      COPY INQUIRY LIST
                    </>
                  )}
                </button>
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 border border-[#F2F1ED] bg-[#F2F1ED] font-mono text-[11px] tracking-[0.22em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F2F1ED]"
                >
                  DM {SITE_CONFIG.instagram.handle}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
                <button
                  type="button"
                  onClick={clearBag}
                  className="w-full pt-1 font-mono text-[9px] tracking-[0.22em] text-[#888888] transition-colors hover:text-[#F2F1ED] cursor-pointer"
                >
                  CLEAR BAG
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
