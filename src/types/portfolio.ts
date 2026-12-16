
import type { ComponentType } from "react";

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "ongoing-projects"
  | "experience"
  | "achievements"
  | "education"
  | "contact";

export type IconRenderer = ComponentType<{ className?: string }>;

export type SkillItem = {
  name: string;
  icon: IconRenderer;
};

export type SkillCategory = {
  title: string;
  description: string;
  accent: string;
  icon: IconRenderer;
  skills: SkillItem[];
};

export type TimelineItem = {
  company: string;
  role: string;
  duration: string;
  description: string;
  technologies: string[];
  highlights: string[];
};

export type ProjectItem = {
  name: string;
  category: "ai" | "web" | "full stack" | "mobile" | "others";
  status: "completed" | "ongoing";
  description: string;
  techStack: string[];
  features: string[];
  image: string;
  gallery?: string[];
  github?: string;
  live?: string;
};

export type AchievementItem = {
  title: string;
  description: string;
  date: string;
  organization: string;
  certificateImage: string;
  certificateLink?: string;
  category: "certification" | "training" | "other";
};

export type ContactItem = {
  label: string;
  value: string;
  href: string;
  icon: IconRenderer;
};
