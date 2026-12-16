
"use client";

import { Achievements } from "@/components/site/achievements";
import { About } from "@/components/site/about";
import { BackToTop } from "@/components/site/back-to-top";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { Training } from "@/components/site/training";
import { Education } from "@/components/site/education";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Projects } from "@/components/site/projects";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Skills } from "@/components/site/skills";
import { sectionIds } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";

export function PortfolioShell() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <ScrollProgress />
      <Navbar activeSection={activeSection} />

      <main className="relative isolate overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Training />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
