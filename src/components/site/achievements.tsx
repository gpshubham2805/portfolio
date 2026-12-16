
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/UI/Card";
import { SectionHeading } from "@/components/site/section-heading";
import { achievementItems } from "@/data/portfolio";

export function Achievements() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certificates and Achievements"
          title="Learning, growth, and recognition"
          description="Certifications and milestones reflecting my skills, dedication, and continuous learning."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {achievementItems.map((achievement, index) => {
            const certificateUrl =
              achievement.certificateLink || achievement.certificateImage;

            return (
              <motion.div
                key={achievement.title}
                initial={reduceMotion ? false : { opacity: 1, y: 24 }}
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
                className="h-full"
              >
                <Card className="group flex h-full flex-col overflow-hidden rounded-[2rem] p-0 transition hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(15,23,42,0.18)]">

                  {/* Centered certificate image */}
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-slate-900">
                    <Image
                      src={achievement.certificateImage}
                      alt={`Certificate: ${achievement.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain object-center p-2 transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Achievement details */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                      {achievement.organization}
                    </div>

                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-card-foreground">
                      {achievement.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {achievement.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                      <span className="text-sm text-muted-foreground">
                        {achievement.date}
                      </span>

                      <a
                        href={certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        View Certificate
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
