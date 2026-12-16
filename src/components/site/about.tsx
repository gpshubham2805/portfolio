
"use client";

import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/UI/Card";
import { aboutStats } from "@/data/portfolio";
import { SectionHeading } from "@/components/site/section-heading";

function AnimatedCount({
  end,
  suffix = "",
}: {
  end: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });

  useEffect(() => {
    if (!inView) return;

    const duration = 1200;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(end * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [end, inView]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const reduceMotion = useReducedMotion();

  const aboutItems = [
    {
      title: "Introduction",
      text:
        "Shubham Shukla is an AI/ML Engineer and web & app Developer who enjoys building systems that make complex technology feel approachable and useful.",
    },
    {
      title: "Journey",
      text:
        "My journey combines frontend craft, backend logic, and applied AI experience with a strong bias toward shipping real products,",
    },
    {
      title: "Passion",
      text:
        "I’m passionate about web and app development, Artificial Intelligence, and Machine Learning. I enjoy turning ideas into practical projects, exploring emerging technologies, and continuously learning new skills to build innovative solutions.",
    },
    {
  title: "Career Objective",
  text:
    "Aspiring to grow as a Software Engineer and AI/ML Engineer by building practical solutions, solving real-world problems, and continuously exploring new technologies.",
},
  ];

  const workingStyle = [
    {
      heading: "Practical, hands-on development",
      text:
        "focused on turning ideas into functional projects and real-world solutions.",
    },
    {
      heading: "Continuous learning and experimentation",
      text:
        "through exploring new technologies, tools, and approaches.",
    },
    {
      heading: "Clean and structured coding",
      text:
        "with an emphasis on maintainability, problem-solving, and building user-friendly applications.",
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Building ideas into meaningful digital solutions"
          description="I enjoy bringing together software engineering, thoughtful interfaces, and emerging AI technologies to create useful digital experiences."
        />

        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="grid gap-5 md:grid-cols-2">
            {aboutItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 1, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
              >
                <Card className="card-surface h-full rounded-[2rem] p-6">
                  <div className="mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />

                  <h3 className="text-lg font-bold tracking-tight text-card-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.text}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-5">
            <Card className="card-surface rounded-[2rem] p-6">
              <h3 className="text-lg font-bold tracking-tight text-card-foreground">
                Professional Snapshot
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Focused on building practical web and app solutions while
                exploring AI/ML technologies. I value hands-on development,
                continuous learning, clean code, and creating applications
                that solve real-world problems.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {aboutStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={
                      reduceMotion ? false : { opacity: 0, scale: 0.96 }
                    }
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      delay: reduceMotion ? 0 : index * 0.06,
                    }}
                    className="rounded-2xl border border-border bg-muted/70 p-4 transition-colors hover:border-primary/40"
                  >
                    <div className="text-3xl font-bold tracking-tight text-primary">
                      <AnimatedCount
                        end={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>

                    <div className="mt-2 text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="card-surface rounded-[2rem] p-6">
              <h3 className="text-lg font-bold tracking-tight text-card-foreground">
                Working Style
              </h3>

              <div className="mt-5 grid gap-3">
                {workingStyle.map((item) => (
                  <div
                    key={item.heading}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-muted/60 p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />

                    <p className="text-sm leading-7 text-muted-foreground">
                      <strong className="font-semibold text-card-foreground">
                        {item.heading}
                      </strong>{" "}
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
