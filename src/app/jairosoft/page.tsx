import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyVisitView } from "@/components/CompanyVisitView";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Jairosoft Inc.",
  description: "Educational Tour visit to Jairosoft Inc. — photos, key learnings, and reflection.",
};

export default function JairosoftPage() {
  const entry = portfolioData.tourJournals.find((item) => item.id === "jairosoft");
  if (!entry) notFound();

  return (
    <CompanyVisitView
      entry={entry}
      prev={{ href: "/about", label: "About & CV" }}
      next={{ href: "/pldt", label: "PLDT VITRO Inc.", caption: "Visit 02" }}
    />
  );
}
