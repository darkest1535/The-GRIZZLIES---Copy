import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { EditorialReveal, HairlineRule } from "@/components/motion";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#F2F1ED]/15 bg-[#050505] text-[#F2F1ED]">
      <div className="mx-auto w-full max-w-[1680px] px-4 pt-16 pb-10 sm:px-6 lg:px-10 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Identity column */}
          <EditorialReveal className="lg:col-span-5">
            <div className="flex items-start gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#F2F1ED]/25 bg-[#050505] sm:h-24 sm:w-24">
                <Image
                  src={BRAND.logoSrc}
                  alt="GRIZZZLYY official circular logo"
                  fill
                  sizes="96px"
                  className="object-cover mix-blend-lighten"
                />
              </div>
              <div className="space-y-2 pt-1">
                <p className="font-mono text-[10px] tracking-[0.24em] text-[#BDBDBD]">
                  {BRAND.markName} · {BRAND.established}
                </p>
                <p className="font-display text-3xl font-bold tracking-[0.04em] text-[#F2F1ED]">
                  {BRAND.tagline}
                </p>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD]">
                  {BRAND.motto}
                </p>
              </div>
            </div>
          </EditorialReveal>

          {/* Index column */}
          <EditorialReveal delay={0.08} className="lg:col-span-2">
            <p className="mb-5 font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
              [ INDEX ]
            </p>
            <ul className="space-y-3 font-mono text-[11px] tracking-[0.16em]">
              {[
                { label: "COLLECTION", href: "#collection" },
                { label: "STATEMENT", href: "#statement" },
                { label: "CAMPAIGN", href: "#campaign" },
                { label: "PILLARS", href: "#pillars" },
                { label: "INSTAGRAM", href: "#instagram" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F2F1ED]/80 transition-colors duration-300 hover:text-[#F2F1ED]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </EditorialReveal>

          {/* Store status column */}
          <EditorialReveal delay={0.14} className="lg:col-span-3">
            <p className="mb-5 font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
              [ STORE INFO ]
            </p>
            <ul className="space-y-3 font-mono text-[11px] tracking-[0.14em] text-[#F2F1ED]/85">
              <li>{BRAND.storeStatus}</li>
              <li>{BRAND.delivery}</li>
              <li>{BRAND.location}</li>
              <li className="text-[#BDBDBD]">
                ORDER VIA INSTAGRAM DM
              </li>
            </ul>
          </EditorialReveal>

          {/* Connect column */}
          <EditorialReveal delay={0.2} className="lg:col-span-2">
            <p className="mb-5 font-mono text-[10px] tracking-[0.26em] text-[#BDBDBD]">
              [ CONNECT ]
            </p>
            <ul className="space-y-3 font-mono text-[11px] tracking-[0.16em]">
              <li>
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F2F1ED] transition-opacity hover:opacity-70"
                >
                  {BRAND.instagram.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </li>
              <li className="text-[#BDBDBD]">
                FB / {BRAND.instagram.facebook}
              </li>
            </ul>
          </EditorialReveal>
        </div>

        <HairlineRule className="mt-16" />

        {/* Monumental footer wordmark */}
        <div className="select-none overflow-hidden py-6 sm:py-8">
          <p
            className="text-center font-display font-extrabold leading-[0.82] tracking-[-0.02em] text-[#F2F1ED]/[0.07]"
            style={{ fontSize: "clamp(3.6rem, 16vw, 17rem)" }}
            aria-hidden="true"
          >
            {BRAND.name}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F2F1ED]/12 pt-6 font-mono text-[10px] tracking-[0.2em] text-[#BDBDBD] sm:flex-row sm:items-center">
          <p>
            © 2026 {BRAND.name} / {BRAND.markName}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{BRAND.pillars.join(" × ")}</span>
            <Link
              href="#top"
              className="text-[#F2F1ED] transition-opacity hover:opacity-70"
            >
              BACK TO TOP ↑
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
