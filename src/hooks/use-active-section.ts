"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/types/portfolio";

export function useActiveSection(sectionIds: readonly SectionId[]) {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0]);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter(
        (section): section is { id: SectionId; element: HTMLElement } =>
          section.element instanceof HTMLElement,
      );

    if (!sections.length) {
      return;
    }

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.35;
      let activeSection = sections[0];
      let activeSectionTop = Number.NEGATIVE_INFINITY;

      for (const section of sections) {
        const sectionTop = section.element.getBoundingClientRect().top;

        if (sectionTop <= activationLine && sectionTop > activeSectionTop) {
          activeSection = section;
          activeSectionTop = sectionTop;
        }
      }

      setActiveSection(activeSection.id);
    };

    let scheduledFrame: number | null = null;
    const scheduleUpdate = () => {
      if (scheduledFrame !== null) {
        return;
      }

      scheduledFrame = window.requestAnimationFrame(() => {
        scheduledFrame = null;
        updateActiveSection();
      });
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (scheduledFrame !== null) {
        window.cancelAnimationFrame(scheduledFrame);
      }
    };
  }, [sectionIds]);

  return activeSection;
}