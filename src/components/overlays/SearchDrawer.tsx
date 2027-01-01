"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATALOG_PRODUCTS, FRAGRANCE_LINE } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE } from "@/components/motion";

export function SearchDrawer() {
  const { searchOpen, setSearchOpen, setActiveProduct } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const normalized = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!normalized) return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => {
      const hay = [
        p.label,
        p.categoryLabel,
        p.description,
        p.status,
        ...p.specs,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(normalized);
    });
  }, [normalized]);

  const fragranceMatch = useMemo(() => {
    if (!normalized) return false;
    return (
      FRAGRANCE_LINE.title.toLowerCase().includes(normalized) ||
      "perfume".includes(normalized) ||
      "fragrance".includes(normalized) ||
      FRAGRANCE_LINE.labels.some((l) => l.toLowerCase().includes(normalized))
    );
  }, [normalized]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search archive"
        >
          <motion.button
            type="button"
            aria-label="Close search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#050505]/85 cursor-pointer"
          />

          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 max-h-[88vh] w-full overflow-y-auto border-b border-[#F2F1ED]/20 bg-[#050505] text-[#F2F1ED]"
          >
            <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#888888]">
                <span>[ SEARCH ARCHIVE ]</span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-2 border border-[#F2F1ED]/20 px-3 py-1.5 text-[#F2F1ED] transition-colors hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                >
                  CLOSE <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-6 flex items-center gap-4 border-b border-[#F2F1ED] pb-4">
                <Search className="h-5 w-5 text-[#888888]" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search crewneck, hoodie, sweatpants, katana, صبر, 400 GSM..."
                  className="w-full bg-transparent font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#F2F1ED] placeholder:text-[#888888]/60 focus:outline-none sm:text-4xl"
                />
              </div>

              <div className="mt-8">
                <p className="mb-5 font-mono text-[10px] tracking-[0.22em] text-[#888888]">
                  {matches.length} APPAREL RESULT
                  {matches.length === 1 ? "" : "S"}
                </p>

                {matches.length === 0 ? (
                  <p className="py-10 font-mono text-xs text-[#BDBDBD]">
                    No apparel pieces match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setActiveProduct(item);
                        }}
                        className="group flex items-center gap-4 border border-[#F2F1ED]/12 bg-[#151515] p-3 text-left transition-colors hover:border-[#F2F1ED]/55 cursor-pointer"
                      >
                        <div
                          className={`relative h-20 w-16 shrink-0 overflow-hidden border border-[#F2F1ED]/12 ${
                            item.surface === "light"
                              ? "bg-[#F2F1ED]"
                              : "bg-[#050505]"
                          }`}
                        >
                          <Image
                            src={item.frontImage}
                            alt={item.frontAlt}
                            fill
                            sizes="64px"
                            className="object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[9px] tracking-[0.2em] text-[#888888]">
                            [{item.index}] · {item.categoryLabel}
                          </p>
                          <p className="mt-1 truncate font-display text-xl font-bold uppercase text-[#F2F1ED]">
                            {item.label}
                          </p>
                          <p className="mt-1 font-mono text-[9px] tracking-[0.16em] text-[#BDBDBD]">
                            {item.status}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#888888] transition-colors group-hover:text-[#F2F1ED]"
                          strokeWidth={1.5}
                        />
                      </button>
                    ))}
                  </div>
                )}

                {fragranceMatch && (
                  <a
                    href="#non-apparel"
                    onClick={() => setSearchOpen(false)}
                    className="mt-6 flex items-center justify-between border border-[#F2F1ED]/20 bg-[#151515] px-5 py-4 transition-colors hover:border-[#F2F1ED]"
                  >
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.22em] text-[#888888]">
                        NON-APPAREL • SEPARATE RELEASE
                      </p>
                      <p className="mt-1 font-display text-2xl font-bold uppercase text-[#F2F1ED]">
                        {FRAGRANCE_LINE.title}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
