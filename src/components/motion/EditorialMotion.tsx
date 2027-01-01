"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
  y = 28,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageCurtainRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ImageCurtainReveal({
  children,
  className,
  delay = 0,
}: ImageCurtainRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineMaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  mount?: boolean;
}

export function LineMaskReveal({
  children,
  className,
  delay = 0,
  mount = false,
}: LineMaskRevealProps) {
  return (
    <span className={cn("block overflow-hidden", className)}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0 }}
        {...(mount
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: 0.2 },
            })}
        transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
}

export function HairlineRule({ className, delay = 0 }: HairlineRuleProps) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left" }}
      className={cn("h-px w-full bg-[#F2F1ED]/15", className)}
    />
  );
}

interface ScrollParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ScrollParallaxFrame({
  children,
  className,
  offset = 36,
}: ScrollParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y }} className="h-[112%] w-full -translate-y-[6%]">
        {children}
      </motion.div>
    </div>
  );
}
