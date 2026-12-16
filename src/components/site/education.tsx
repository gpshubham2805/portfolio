
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Award,
} from "lucide-react";

import { Card } from "@/components/UI/Card";
import { SectionHeading } from "@/components/site/section-heading";
import { educationItems } from "@/data/portfolio";

export function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Education"
          title="My Academic Journey"
          description="My educational background and academic journey."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {educationItems.map((item, index) => {
            const isCollege = item.degree.includes("Bachelor");

            return (
              <motion.div
                key={item.degree}
                initial={reduceMotion ? false : { opacity: 1, y: 24 }}
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className={isCollege ? "md:col-span-2" : ""}
              >
                <Card className="group h-full rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(15,23,42,0.12)] sm:p-8">
                  <div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                          {isCollege ? "Undergraduate" : "School Education"}
                        </span>

                        {isCollege && (
                          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                            Currently Pursuing
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-card-foreground sm:text-2xl">
                        {item.degree}
                      </h3>

                      {"specialization" in item && item.specialization && (
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {item.specialization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-border pt-5">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Institution
                        </p>
                        <p className="mt-1 text-sm font-medium text-card-foreground">
                          {item.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {isCollege ? "Affiliated University" : "Board"}
                        </p>
                        <p className="mt-1 text-sm font-medium text-card-foreground">
                          {item.university}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {isCollege ? "Academic Session" : "Year of Completion"}
                        </p>
                        <p className="mt-1 text-sm font-medium text-card-foreground">
                          {isCollege
                            ? item.duration.replace("Academic Session: ", "")
                            : item.duration}
                        </p>
                      </div>
                    </div>

                    {"expectedGraduation" in item && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Expected Graduation
                        </p>
                        <p className="mt-1 text-sm font-semibold text-primary">
                          {item.expectedGraduation}
                        </p>
                      </div>
                    )}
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
