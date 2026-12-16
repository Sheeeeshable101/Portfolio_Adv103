import { PortfolioClient } from "@/components/PortfolioClient";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const { personal, siteUrl } = portfolioData;

  const sameAs = [
    personal.socials.github,
    personal.socials.linkedin,
    personal.socials.x,
  ].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.fullName || personal.brandMark,
    ...(personal.role ? { jobTitle: personal.role } : {}),
    url: siteUrl,
    ...(personal.email ? { email: `mailto:${personal.email}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioClient />
    </>
  );
}
