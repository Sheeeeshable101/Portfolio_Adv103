import { AboutSection } from "@/components/AboutSection";
import { BackgroundSection } from "@/components/BackgroundSection";
import { ContactSection } from "@/components/ContactSection";
import { HeroBanner } from "@/components/HeroBanner";
import { SkillsSection } from "@/components/SkillsSection";
import { TourCertificatesSection } from "@/components/TourCertificatesSection";
import { TourDocumentsSection } from "@/components/TourDocumentsSection";
import { TourVisitsSection } from "@/components/TourVisitsSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <AboutSection />
      <SkillsSection />
      <BackgroundSection />
      <TourVisitsSection />
      <TourCertificatesSection />
      <TourDocumentsSection />
      <ContactSection />
    </>
  );
}
