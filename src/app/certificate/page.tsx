import type { Metadata } from "next";
import { TourCertificatesSection } from "@/components/TourCertificatesSection";

export const metadata: Metadata = {
  title: "Certificate",
  description: "Official Certificate of Completion for the Davao City Educational Tour.",
};

export default function CertificatePage() {
  return <TourCertificatesSection />;
}
