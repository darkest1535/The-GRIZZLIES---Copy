import type { Metadata } from "next";
import {
  Barlow_Condensed,
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
} from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE GRIZZLIES — Escape The Ordinary.",
  description:
    "THE GRIZZLIES / GRIZZZLYY. Streetwear × Culture × Performance. Currently Online Store. PAN India Delivery. Kashmir | Coming Soon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${instrumentSerif.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#050505] font-sans text-[#F2F1ED] antialiased">
        <MotionProvider>
          <StoreProvider>{children}</StoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
