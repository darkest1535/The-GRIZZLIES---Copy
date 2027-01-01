"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { POLICY_CONTENT } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { EDITORIAL_EASE } from "@/components/motion";

export function PolicyDrawer() {
  const { activePolicy, setActivePolicy } = useStore();

  useEffect(() => {
    if (!activePolicy) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePolicy, setActivePolicy]);

  const content = activePolicy ? POLICY_CONTENT[activePolicy] : null;

  return (
    <AnimatePresence>
      {content && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={content.title}
        >
          <motion.button
            type="button"
            aria-label="Close policy drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePolicy(null)}
            className="absolute inset-0 bg-[#050505]/82 cursor-pointer"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#F2F1ED]/18 bg-[#050505] p-6 text-[#F2F1ED] sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#F2F1ED]/15 pb-5">
              <span className="font-mono text-[10px] tracking-[0.26em] text-[#888888]">
                [ POLICY ]
              </span>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/20 hover:bg-[#F2F1ED] hover:text-[#050505] cursor-pointer"
                aria-label="Close policy panel"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <h3 className="mt-8 font-display text-4xl font-extrabold uppercase text-[#F2F1ED]">
              {content.title}
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#BDBDBD]">
              {content.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
