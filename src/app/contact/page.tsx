import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Alfonz Viene R. Toong directly or send a message.",
};

export default function ContactPage() {
  return <ContactSection />;
}
