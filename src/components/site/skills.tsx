
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Card } from "@/components/UI/Card";
import { SectionHeading } from "@/components/site/section-heading";
import { skillCategories } from "@/data/portfolio";

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
  eyebrow="Skills"
  title="Technologies I use to build and innovate"
  description="A focused skill set across web development, app development, and AI/ML."
/>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={reduceMotion ? false : { opacity: 1, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : categoryIndex * 0.08,
              }}
            >
              <Card className="gradient-border h-full overflow-hidden rounded-[2rem] bg-card p-0 text-card-foreground shadow-soft">

                {/* CATEGORY HEADER */}
                <div className="relative overflow-hidden border-b border-border bg-muted/70 p-6">
                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary/10 blur-3xl" />

                  <div className="relative flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                      <category.icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-bold tracking-tight text-foreground">
                        {category.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SKILLS LIST */}
                <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-3 rounded-2xl border border-border bg-background/70 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted hover:shadow-soft"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                        <skill.icon className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <div className="font-semibold text-foreground">
                          {skill.name}
                        </div>

                        <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          Core skill
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}