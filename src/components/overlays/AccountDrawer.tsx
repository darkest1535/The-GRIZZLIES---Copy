"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { SITE_CONFIG } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE } from "@/components/motion";

export function AccountDrawer() {
  const { accountOpen, setAccountOpen } = useStore();

  useEffect(() => {
    if (!accountOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAccountOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [accountOpen, setAccountOpen]);

  return (
    <AnimatePresence>
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Client account"
        >
          <motion.button
            type="button"
            aria-label="Close account panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAccountOpen(false)}
            className="absolute inset-0 bg-[#050505]/82 cursor-pointer"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#F2F1ED]/18 bg-[#050505] p-6 text-[#F2F1ED] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#F2F1ED]/15 pb-5">
                <span className="font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
                  [ CLIENT / ACCOUNT ]
                </span>
                <button
                  type="button"
                  onClick={() => setAccountOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/20 hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                  aria-label="Close account drawer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <div className="relative h-14 w-14 border border-[#F2F1ED]/25">
                  <Image
                    src={SITE_CONFIG.logoSrc}
                    alt="GRIZZZLYY mark"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold uppercase leading-none">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-[#888888]">
                    {SITE_CONFIG.storeStatus}
                  </p>
                </div>
              </div>

              <div className="mt-10 space-y-5 border-t border-[#F2F1ED]/15 pt-8">
                <p className="font-editorial text-3xl italic leading-snug text-[#F2F1ED]">
                  Direct ordering &amp; order inquiries currently run through{" "}
                  {SITE_CONFIG.instagram.handle}.
                </p>
                <p className="text-sm leading-relaxed text-[#BDBDBD]">
                  Member sign-in and order history will connect once a live
                  e-commerce backend is configured. In the meantime, add pieces
                  to your Inquiry Bag and send your selection directly on
                  Instagram.
                </p>
              </div>

              <div className="mt-8 border-t border-[#F2F1ED]/15 pt-6 font-mono text-[10px] tracking-[0.18em] text-[#888888]">
                <p className="text-[#F2F1ED]">EDITABLE CONTACT INFO</p>
                <p className="mt-2">{SITE_CONFIG.contact.email}</p>
                <p className="mt-1">{SITE_CONFIG.contact.phone}</p>
                <p className="mt-1">{SITE_CONFIG.contact.location}</p>
              </div>
            </div>

            <a
              href={SITE_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 border border-[#F2F1ED] bg-[#F2F1ED] font-mono text-[11px] tracking-[0.22em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F2F1ED]"
            >
              MESSAGE {SITE_CONFIG.instagram.handle}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
