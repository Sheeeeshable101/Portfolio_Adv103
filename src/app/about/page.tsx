import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "About & CV",
  description: "Profile, tech stack, experience, and curriculum vitae of Alfonz Viene R. Toong.",
};

export default function AboutPage() {
  return <AboutSection />;
}
