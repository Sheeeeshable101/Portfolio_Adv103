"use client";

import { portfolioData } from "@/data/portfolio";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";
import { TechStack3D } from "./TechStack3D";

export function SkillsSection() {
  const { techStack } = portfolioData;

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="02"
            label="Tech Stack"
            title="Technical Skills"
            description="Core technologies and tools used in web and systems coursework."
            aside={
              <span className="font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
                {String(techStack.length).padStart(2, "0")} MODULES
              </span>
            }
          />
        </RevealOnScroll>

        <TechStack3D items={techStack} />
      </div>
    </section>
  );
}
