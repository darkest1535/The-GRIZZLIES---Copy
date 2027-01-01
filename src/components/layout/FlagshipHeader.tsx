"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE } from "@/components/motion";

const PRIMARY_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "SHOP", href: "#shop" },
  { label: "COLLECTIONS", href: "#collections" },
  { label: "ABOUT", href: "#about" },
] as const;

export function FlagshipHeader() {
  const { bagCount, setSearchOpen, setAccountOpen, setBagOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#F2F1ED]/14 bg-[#050505]">
        <div className="mx-auto grid h-16 w-full max-w-[1720px] grid-cols-12 items-center px-4 sm:px-6 lg:px-10">
          {/* Left: Official Grizzlly mark + wordmark */}
          <div className="col-span-6 flex items-center lg:col-span-3">
            <Link
              href="#home"
              className="group inline-flex items-center gap-3 focus-visible:outline-none"
              aria-label="THE GRIZZLIES Home"
            >
              <span className="relative h-8 w-8 shrink-0 overflow-hidden bg-[#050505] border border-[#F2F1ED]/25">
                <Image
                  src={SITE_CONFIG.logoSrc}
                  alt="GRIZZZLYY official emblem"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold tracking-[0.14em] text-[#F2F1ED]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="font-mono text-[8px] tracking-[0.26em] text-[#888888]">
                  {SITE_CONFIG.markName}
                </span>
              </span>
            </Link>
          </div>

          {/* Center: Precise editorial navigation */}
          <nav
            className="hidden items-center justify-center gap-9 lg:col-span-6 lg:flex"
            aria-label="Primary navigation"
          >
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-1 font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD] transition-colors duration-300 hover:text-[#F2F1ED]"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#F2F1ED] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* Right: Functional utility navigation */}
          <div className="col-span-6 flex items-center justify-end gap-5 lg:col-span-3 lg:gap-7">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD] transition-colors hover:text-[#F2F1ED] sm:inline-flex cursor-pointer"
            >
              SEARCH
            </button>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="hidden font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD] transition-colors hover:text-[#F2F1ED] sm:inline-flex cursor-pointer"
            >
              ACCOUNT
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="font-mono text-[10px] tracking-[0.22em] text-[#F2F1ED] transition-opacity hover:opacity-70 cursor-pointer"
              aria-label={`Open inquiry bag with ${bagCount} items`}
            >
              BAG ({bagCount})
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/20 text-[#F2F1ED] transition-colors hover:border-[#F2F1ED] lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen architectural mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] px-5 py-5 text-[#F2F1ED] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F2F1ED]/15 pb-4">
              <span className="font-display text-xl font-extrabold tracking-[0.14em]">
                {SITE_CONFIG.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/25 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="my-auto flex flex-col" aria-label="Mobile navigation">
              {PRIMARY_LINKS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#F2F1ED]/12 py-5"
                >
                  <span className="font-display text-5xl font-extrabold uppercase tracking-[0.02em]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#888888]">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <div className="mt-6 grid grid-cols-3 border border-[#F2F1ED]/18">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="border-r border-[#F2F1ED]/18 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD] cursor-pointer"
                >
                  SEARCH
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAccountOpen(true);
                  }}
                  className="border-r border-[#F2F1ED]/18 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD] cursor-pointer"
                >
                  ACCOUNT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setBagOpen(true);
                  }}
                  className="py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#F2F1ED] cursor-pointer"
                >
                  BAG ({bagCount})
                </button>
              </div>
            </nav>

            <div className="flex items-center justify-between border-t border-[#F2F1ED]/15 pt-4 font-mono text-[9px] tracking-[0.22em] text-[#888888]">
              <span>{SITE_CONFIG.location}</span>
              <a
                href={SITE_CONFIG.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F2F1ED]"
              >
                {SITE_CONFIG.instagram.handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
