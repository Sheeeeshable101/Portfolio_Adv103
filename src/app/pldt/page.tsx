import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyVisitView } from "@/components/CompanyVisitView";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "PLDT VITRO Inc.",
  description: "Educational Tour visit to PLDT VITRO Data Center — photos, key learnings, and reflection.",
};

export default function PldtPage() {
  const entry = portfolioData.tourJournals.find((item) => item.id === "pldt");
  if (!entry) notFound();

  return (
    <CompanyVisitView
      entry={entry}
      prev={{ href: "/jairosoft", label: "Jairosoft Inc.", caption: "Visit 01" }}
      next={{ href: "/certificate", label: "Certificate" }}
    />
  );
}
