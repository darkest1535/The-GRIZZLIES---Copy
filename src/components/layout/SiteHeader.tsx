"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND } from "@/data/brand";
import { EDITORIAL_EASE } from "@/components/motion";

const NAV_LINKS = [
  { label: "COLLECTION", href: "#collection" },
  { label: "STATEMENT", href: "#statement" },
  { label: "CAMPAIGN", href: "#campaign" },
  { label: "PILLARS", href: "#pillars" },
  { label: "INSTAGRAM", href: "#instagram" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-500 ${
          scrolled
            ? "border-b border-[#F2F1ED]/15 bg-[#050505]/92 backdrop-blur-md"
            : "border-b border-[#F2F1ED]/10 bg-[#050505]/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1680px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Official Grizzlly emblem + identity */}
          <Link
            href="#top"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="THE GRIZZLIES Home"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className="relative h-9 w-9 overflow-hidden rounded-full border border-[#F2F1ED]/25 bg-[#050505] transition-transform duration-500 group-hover:scale-105"
            >
              <Image
                src={BRAND.logoSrc}
                alt="GRIZZZLYY official emblem"
                fill
                sizes="36px"
                className="object-cover mix-blend-lighten"
              />
            </motion.span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-[0.14em] text-[#F2F1ED]">
                {BRAND.name}
              </span>
              <span className="font-mono text-[9px] tracking-[0.26em] text-[#BDBDBD]">
                {BRAND.markName} · {BRAND.established}
              </span>
            </span>
          </Link>

          {/* Center: Editorial index links */}
          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-1 font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD] transition-colors duration-300 hover:text-[#F2F1ED]"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#F2F1ED] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* Right: Direct Instagram Order CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={BRAND.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 border border-[#F2F1ED]/30 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#F2F1ED] transition-colors duration-300 hover:bg-[#F2F1ED] hover:text-[#050505] sm:inline-flex"
            >
              DM TO ORDER
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F2F1ED]/20 text-[#F2F1ED] transition-colors hover:border-[#F2F1ED] lg:hidden cursor-pointer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F2F1ED]/15 pb-5">
              <div className="flex items-center gap-3">
                <span className="relative h-9 w-9 overflow-hidden rounded-full border border-[#F2F1ED]/30">
                  <Image
                    src={BRAND.logoSrc}
                    alt="GRIZZZLYY official emblem"
                    fill
                    sizes="36px"
                    className="object-cover mix-blend-lighten"
                  />
                </span>
                <span className="font-display text-xl font-bold tracking-[0.14em] text-[#F2F1ED]">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F2F1ED]/25 text-[#F2F1ED] cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="my-auto flex flex-col" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.06 * idx + 0.1,
                    duration: 0.45,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-[#F2F1ED]/10 py-5"
                  >
                    <span className="font-display text-5xl font-bold tracking-[0.04em] text-[#F2F1ED]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#BDBDBD]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#F2F1ED]/15 pt-5">
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD]">
                <span>{BRAND.delivery}</span>
                <span>{BRAND.location}</span>
              </div>
              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 bg-[#F2F1ED] font-mono text-[11px] tracking-[0.2em] text-[#050505]"
              >
                DM {BRAND.instagram.handle} TO ORDER
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
