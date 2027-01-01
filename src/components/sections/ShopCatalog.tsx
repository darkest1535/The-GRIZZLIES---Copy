"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { CATALOG_PRODUCTS, SITE_CONFIG } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import {
  EditorialReveal,
  HairlineRule,
  ImageCurtainReveal,
  LineMaskReveal,
} from "@/components/motion";

const FILTER_TABS = [
  { key: "ALL", label: "ALL" },
  { key: "TOPS", label: "TOPS" },
  { key: "HOODIES", label: "HOODIES" },
  { key: "BOTTOMS", label: "BOTTOMS" },
] as const;

export function ShopCatalog() {
  const { shopFilter, setShopFilter, setActiveProduct, addToBag } = useStore();

  const visibleProducts = useMemo(() => {
    if (shopFilter === "ALL") return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.category === shopFilter);
  }, [shopFilter]);

  return (
    <section
      id="shop"
      className="relative w-full bg-[#050505] py-24 text-[#F2F1ED] sm:py-32 lg:py-36"
      aria-label="Shop catalogue"
    >
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between pb-5 font-mono text-[9px] tracking-[0.26em] text-[#888888]">
          <span>[ SPREAD 02 / CATALOGUE ]</span>
          <span>VERIFIED PHOTOGRAPHY · EDITABLE DATA</span>
        </div>
        <HairlineRule />

        {/* Header + Filter bar */}
        <div className="mt-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2
              className="uppercase leading-[0.84] tracking-[-0.025em] text-[#F2F1ED]"
              style={{ fontSize: "clamp(3.2rem, 8vw, 7.2rem)" }}
            >
              <LineMaskReveal className="font-display font-extrabold">
                THE
              </LineMaskReveal>
              <LineMaskReveal
                delay={0.08}
                className="font-editorial font-normal lowercase italic text-[#BDBDBD]"
              >
                catalogue.
              </LineMaskReveal>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter shop catalogue"
          >
            {FILTER_TABS.map((tab) => {
              const active = shopFilter === tab.key;
              const count =
                tab.key === "ALL"
                  ? CATALOG_PRODUCTS.length
                  : CATALOG_PRODUCTS.filter((p) => p.category === tab.key)
                      .length;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setShopFilter(tab.key)}
                  className={`border px-4 py-2 font-mono text-[10px] tracking-[0.22em] transition-colors cursor-pointer ${
                    active
                      ? "border-[#F2F1ED] bg-[#F2F1ED] text-[#050505]"
                      : "border-[#F2F1ED]/20 text-[#BDBDBD] hover:border-[#F2F1ED]/60 hover:text-[#F2F1ED]"
                  }`}
                >
                  {tab.label} [{String(count).padStart(2, "0")}]
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial product grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24"
        >
          {visibleProducts.map((product, idx) => {
            // Intentional alternating magazine widths in ALL view
            let spanClass = "lg:col-span-6";
            if (shopFilter === "ALL") {
              if (idx === 0) spanClass = "lg:col-span-5";
              else if (idx === 1) spanClass = "lg:col-span-7 lg:mt-16";
              else if (idx === 2) spanClass = "lg:col-span-6";
              else if (idx === 3) spanClass = "lg:col-span-6 lg:mt-20";
              else if (idx === 4) spanClass = "lg:col-span-5";
              else if (idx === 5) spanClass = "lg:col-span-7 lg:mt-12";
            }

            return (
              <EditorialReveal
                key={product.id}
                delay={Math.min(idx * 0.06, 0.28)}
                className={spanClass}
              >
                <article className="group flex h-full flex-col">
                  {/* Image container with real Front -> Back hover transition */}
                  <div
                    className={`relative overflow-hidden border transition-colors duration-500 ${
                      product.surface === "light"
                        ? "border-[#F2F1ED]/25 bg-[#F2F1ED] p-5 sm:p-8"
                        : "border-[#F2F1ED]/14 bg-[#151515]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-none"
                      aria-label={`Inspect ${product.label}`}
                    >
                      <ImageCurtainReveal>
                        <div
                          className={`relative w-full ${product.aspectClass} overflow-hidden`}
                        >
                          {/* Primary front image */}
                          <Image
                            src={product.frontImage}
                            alt={product.frontAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 48vw"
                            className={`${
                              product.fitMode === "cover"
                                ? "object-cover object-top"
                                : "object-contain"
                            } transition-opacity duration-500 ${
                              product.backImage
                                ? "group-hover:opacity-0"
                                : "group-hover:scale-[1.03] transition-transform"
                            }`}
                          />

                          {/* Secondary real back view on hover */}
                          {product.backImage && (
                            <Image
                              src={product.backImage}
                              alt={product.backAlt ?? product.frontAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 48vw"
                              className={`${
                                product.fitMode === "cover"
                                  ? "object-cover object-top"
                                  : "object-contain"
                              } opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                            />
                          )}
                        </div>
                      </ImageCurtainReveal>
                    </button>

                    {/* Minimal view tag */}
                    {product.backImage && (
                      <span className="pointer-events-none absolute top-3.5 left-3.5 bg-[#050505] px-2.5 py-1 font-mono text-[8px] tracking-[0.22em] text-[#BDBDBD]">
                        <span className="group-hover:hidden">FRONT</span>
                        <span className="hidden group-hover:inline text-[#F2F1ED]">
                          BACK
                        </span>
                      </span>
                    )}

                    {/* Quick size + add strip on hover/desktop */}
                    <div className="flex items-center justify-between border-t border-[#F2F1ED]/12 bg-[#050505] px-3 py-2.5 lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#888888]">
                        QUICK ADD
                      </span>
                      <div className="flex gap-1.5">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => addToBag(product, size)}
                            className="border border-[#F2F1ED]/25 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-[#F2F1ED] transition-colors hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                            aria-label={`Add ${product.label} size ${size} to bag`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Minimal fashion-catalogue metadata */}
                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-[#F2F1ED]/12 pt-3.5">
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] tracking-[0.24em] text-[#888888]">
                        {product.index} / {product.categoryLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="mt-1 block text-left font-display text-2xl font-bold uppercase leading-tight tracking-[0.02em] text-[#F2F1ED] transition-opacity hover:opacity-75 cursor-pointer sm:text-3xl"
                      >
                        {product.label}
                      </button>
                    </div>

                    <div className="shrink-0 text-right font-mono text-[10px] tracking-[0.18em]">
                      <p className="text-[#F2F1ED]">
                        {product.price ?? "PRICE ON DM"}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="mt-1 inline-flex items-center gap-1 text-[9px] text-[#888888] transition-colors hover:text-[#F2F1ED] cursor-pointer"
                      >
                        DETAILS
                        <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </motion.div>

        {/* Honest editable catalog note */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#F2F1ED]/14 pt-6 font-mono text-[10px] tracking-[0.2em] text-[#888888] sm:flex-row sm:items-center">
          <span>
            {SITE_CONFIG.storeStatus} · {SITE_CONFIG.delivery}
          </span>
          <a
            href={SITE_CONFIG.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F2F1ED] transition-opacity hover:opacity-70"
          >
            CONFIRM PRICING &amp; STOCK ON {SITE_CONFIG.instagram.handle}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
