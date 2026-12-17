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
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="02"
            label="Tech Stack"
            title="Technical Skills"
            description="Interactive 3D cards showcasing core technologies and tools."
            aside={
              <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                My {techStack.length} confident tech stack
              </span>
            }
          />
        </RevealOnScroll>

        <TechStack3D items={techStack} />
      </div>
    </section>
  );
}
