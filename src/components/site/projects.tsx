
"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { FaGithub } from "react-icons/fa6";
import { Button } from "@/components/UI/Button";
import { Card } from "@/components/UI/Card";
import { SectionHeading } from "@/components/site/section-heading";
import { projectItems } from "@/data/portfolio";

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function ProjectCard({
  name,
  description,
  techStack,
  features,
  image,
  github,
  live,
  gallery,
  status,
}: (typeof projectItems)[number]) {
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);

  const isLogo = status === "ongoing";
  const isGetMedGo = name === "GetMedGo";
  const isTransparentLogo = isGetMedGo || isLogo;

  const projectImage = isGetMedGo
    ? mounted
      ? resolvedTheme === "dark"
        ? "/projects/getmedgo/gmg-logo-dark.png"
        : "/projects/getmedgo/gmg-logo-light.png"
      : null
    : image;

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();

    const clientX = (event.clientX - rect.left) / rect.width - 0.5;
    const clientY = (event.clientY - rect.top) / rect.height - 0.5;

    x.set(clientX);
    y.set(clientY);
  }

  function resetTilt() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        whileHover={reduceMotion ? undefined : { y: -5 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <Card className="group h-full overflow-hidden rounded-[2rem] border border-border bg-card p-0 text-card-foreground shadow-soft transition-shadow duration-300 hover:shadow-card">
         <div
  className={`relative aspect-[16/10] overflow-hidden ${
    isGetMedGo || isLogo ? "bg-card" : "bg-muted"
  }`}
>
  {projectImage &&
    (isGetMedGo || isLogo ? (
      <img
        src={projectImage}
        alt={`${name} project`}
        className="absolute inset-0 h-full w-full object-contain p-8"
      />
    ) : (
      <Image
        src={projectImage}
        alt={`${name} project`}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    ))}

  {!isLogo && !isGetMedGo && (
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/10" />
  )}

  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
    {status === "completed" ? "Completed Project" : "Working on it"}
  </div>
</div>
          <div className="p-6 sm:p-7">
            <h3 className="text-2xl font-bold tracking-tight text-card-foreground">
              {name}
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {description}
            </p>

            {status === "completed" && gallery && gallery.length > 1 && (
              <Link
                href={`/projects/${name
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-|-$/g, "")}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View More Screenshots
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}

            {techStack.length > 0 && (
              <div className="mt-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Tech Stack
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {techStack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/10"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {features.length > 0 && (
              <div className="mt-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Key Features
                </div>

                <ul className="mt-3 grid gap-3 text-sm leading-6 text-card-foreground">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {status === "completed" && (github || live) && (
              <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row">
                {github && (
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      window.open(github, "_blank", "noopener,noreferrer")
                    }
                  >
                    <FaGithub className="h-4 w-4" />
                    GitHub
                  </Button>
                )}

                {live && (
                  <Button
                    className="flex-1"
                    onClick={() =>
                      window.open(live, "_blank", "noopener,noreferrer")
                    }
                  >
                    <Play className="h-4 w-4" />
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const reduceMotion = useReducedMotion();

  const completedProjects = projectItems.filter(
    (project) => project.status === "completed"
  );

  const ongoingProjects = projectItems.filter(
    (project) => project.status === "ongoing"
  );

  return (
    <>
      <section
        id="projects"
        className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Projects"
            title="Ideas turned into real-world projects"
            description="A showcase of my work in web development, app development, and AI/ML."
          />

          <motion.div className="grid gap-6 lg:grid-cols-2">
            {completedProjects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={reduceMotion ? false : { opacity: 1, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="ongoing-projects"
        className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Ongoing Projects"
            title="Currently working on"
            description="Ideas and products I'm actively developing, experimenting with, and bringing to life."
          />

          <motion.div className="grid gap-6 lg:grid-cols-2">
            {ongoingProjects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={reduceMotion ? false : { opacity: 1, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
