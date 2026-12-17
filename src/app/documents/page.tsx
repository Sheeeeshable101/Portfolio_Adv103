import type { Metadata } from "next";
import { TourDocumentsSection } from "@/components/TourDocumentsSection";

export const metadata: Metadata = {
  title: "Documents",
  description: "HCDC Learning Journal scans, tour evaluation confirmation, and final examination permit.",
};

export default function DocumentsPage() {
  return <TourDocumentsSection />;
}
