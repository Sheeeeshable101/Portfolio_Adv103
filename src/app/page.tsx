import { AboutSection } from "@/components/AboutSection";
import { CompanyVisitView } from "@/components/CompanyVisitView";
import { ContactSection } from "@/components/ContactSection";
import { HomeView } from "@/components/HomeView";
import { TourCertificatesSection } from "@/components/TourCertificatesSection";
import { TourDocumentsSection } from "@/components/TourDocumentsSection";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <HomeView />
      <AboutSection />
      {portfolioData.tourJournals.map((entry) => (
        <CompanyVisitView key={entry.id} entry={entry} />
      ))}
      <TourCertificatesSection />
      <TourDocumentsSection />
      <ContactSection />
    </>
  );
}
