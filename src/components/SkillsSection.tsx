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
            label="tech_stack.3d"
            title="Technical Skills"
            description="Interactive 3D modules for core languages and tools."
            aside={
              <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                {String(techStack.length).padStart(2, "0")} MODULES_LOADED
              </span>
            }
          />
        </RevealOnScroll>

        <TechStack3D items={techStack} />
      </div>
    </section>
  );
}
