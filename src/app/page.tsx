import {
  AnnouncementBar,
  SiteFooter,
  SiteHeader,
} from "@/components/layout";
import {
  BrandStatement,
  CampaignSection,
  FeaturedCollection,
  HeroSection,
  InstagramSection,
  PillarsSection,
  WordmarkBand,
} from "@/components/sections";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F2F1ED]">
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <HeroSection />
        <WordmarkBand />
        <BrandStatement />
        <FeaturedCollection />
        <CampaignSection />
        <PillarsSection />
        <InstagramSection />
      </main>
      <SiteFooter />
    </div>
  );
}
