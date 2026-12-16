
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";

const trainingPrograms = [
  {
    title: "Generative AI – IBM Summer Training",
    program: "Project-Based Experiential Learning (PBEL)",
    organization: "IBM Career Education Program",
    period: "Summer 2025",
    focus: "Generative AI and Web Development",
    description:
      "Completed a summer training program focused on Generative AI and web development. Built an AI text-to-image generator website using diffusion-based image generation through the Stability AI API.",
    learnings: [
      "HTML, CSS, and JavaScript fundamentals.",
      "Website design, development, and maintenance.",
      "WordPress basics.",
      "Introduction to Generative AI.",
    ],
    projectTitle: "AI Text-to-Image Generator",
    projectDescription:
      "Developed a web application that transforms text prompts into AI-generated images using Stable Diffusion models through the Stability AI API.",
    technologies: [
      "HTML5",
      "Tailwind CSS",
      "JavaScript",
      "Stability AI API",
    ],
    highlights: [
      "Developed an AI text-to-image generator website.",
      "Worked with text prompts and AI-powered image generation.",
      "Explored web development fundamentals and practical AI integration.",
    ],
    guide: "Mr. Harendra Singh",
    certificate: "/projects/certificates/ibm-certificate.jpeg",
  },
  {
    title: "AIML Summer Internship 2026",
    program: "Artificial Intelligence and Machine Learning Training",
    organization: "IIHMF, MNNIT Allahabad, Prayagraj",
    period: "Summer 2026",
    focus: "Artificial Intelligence & Machine Learning",
    description:
      "Completed an AIML-focused training program involving practical machine learning concepts, data analysis, preprocessing, model development, and evaluation. Applied these concepts through a team-based project on house price prediction.",
    learnings: [
      "Python programming for data analysis.",
      "Data preprocessing and feature scaling.",
      "Exploratory Data Analysis (EDA).",
      "Supervised Machine Learning and regression.",
      "Model training, evaluation, and comparison.",
      "Data visualization and interactive application development.",
    ],
    projectTitle: "House Price Prediction System",
    projectDescription:
      
  "Collaborated with a team to develop a machine learning system that predicts house prices using the Ames Housing Dataset. Implemented and compared Linear Regression, Decision Tree, and Random Forest models, with the Random Forest model achieving the best test R² score of 0.8925. Deployed the selected model through an interactive Streamlit dashboard.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "Streamlit",
    ],
    highlights: [
      "Studied data preprocessing and exploratory data analysis.",
      "Worked with Linear Regression, Decision Tree, and Random Forest models.",
      "Contributed to a House Price Prediction System using the Ames Housing Dataset.",
    ],
    guide: "Mr. Subhas Chaganti",
    certificate: "/projects/certificates/mnnit-certificate.jpeg",
  },
];

export function Training() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Training and Internships"
          title="Learning through practical experience"
          description="My training experiences in Generative AI, web development, and Artificial Intelligence & Machine Learning."
        />

        <div className="grid gap-7 lg:grid-cols-2">
          {trainingPrograms.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 1, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/40 sm:p-8"
            >
              <div>
                

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold leading-snug text-card-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.organization}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {item.period}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2">
                  <BookOpen className="h-3.5 w-3.5" />
                  {item.program}
                </span>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium text-card-foreground">
                  {item.focus}
                </p>
              </div>

              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Key Learnings
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-6 text-card-foreground">
                  {item.learnings.map((learning) => (
                    <li key={learning} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{learning}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-card-foreground">
                    Practical Project – {item.projectTitle}
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.projectDescription}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-card-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-6 text-card-foreground">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <p className="text-sm text-muted-foreground">
                  Project Guide:{" "}
                  <span className="font-medium text-card-foreground">
                    {item.guide}
                  </span>
                </p>
              </div>

              <div className="mt-auto pt-6">
                <a
                  href={item.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Award className="h-4 w-4" />
                  Click to View Certificate
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
