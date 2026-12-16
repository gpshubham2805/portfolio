
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AtSign } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/UI/Button";
import { Badge } from "@/components/UI/badge";
import { heroRoles } from "@/data/portfolio";


function useTypingText(words: readonly string[], reduceMotion: boolean) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;

    if (reduceMotion) {
      setText(words[0]);
      return;
    }

    const currentWord = words[index];

    let delay = deleting ? 45 : 85;

    if (!deleting && text === currentWord) {
      delay = 1600;
    } else if (deleting && text === "") {
      delay = 350;
    }

    const timeout = setTimeout(() => {
      if (!deleting && text === currentWord) {
        setDeleting(true);
        return;
      }

      if (deleting && text === "") {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
        return;
      }

      setText(
        deleting
          ? currentWord.slice(0, text.length - 1)
          : currentWord.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(timeout);
  }, [words, index, text, deleting, reduceMotion]);

  return text;
}


const highlights = [
  { value: "AI/ML", label: "Intelligent Solutions" },
  { value: "BUILD", label: "Web & App Development" },
  { value: "LEARN", label: "Continuous Exploration" },
  { value: "SOLVE", label: "Practical Problem Solving" },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);
  const typingText = useTypingText(heroRoles, reduceMotion);

  const [isProfileFlipped, setIsProfileFlipped] = useState(false);

  const scrollTo = (section: string) => {
    document.getElementById(section)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const toggleProfileCard = () => {
    setIsProfileFlipped((value) => !value);
  };

  return (
    <section
      id="home"
      className="relative isolate scroll-mt-28 overflow-visible pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-8 xl:gap-16">
        {/* LEFT: Introduction */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 1, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="flex flex-col justify-center"
        >
          <Badge className="mb-6 flex w-fit items-center gap-2 border border-border bg-card px-4 py-2 text-primary shadow-soft backdrop-blur-xl">
            <AtSign className="h-3.5 w-3.5" />
            AI/ML engineer & developer
          </Badge>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <motion.span
              className="inline-block bg-gradient-to-r from-indigo-500 via-violet-500 to-blue-500 bg-clip-text text-transparent"
              initial={reduceMotion ? false : { opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.2 }}
            >
              Shubham Shukla
            </motion.span>
          </h1>

          <div className="mt-7 flex min-h-12 flex-wrap items-center gap-3 text-lg font-medium text-muted-foreground sm:text-2xl">
            <span className="inline-flex min-h-10 items-center rounded-full border border-border bg-card px-4 py-1 font-semibold text-foreground shadow-soft backdrop-blur-xl">
              <span>{typingText}</span>
              {!reduceMotion && (
                <span className="ml-0.5 animate-pulse text-primary">|</span>
              )}
            </span>
          </div>

          <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            <span className="font-semibold text-foreground">
              Hi, I&apos;m Shubham Shukla.
            </span>{" "}
            A third-year B.Tech student specializing in Artificial Intelligence
            and Machine Learning. I&apos;m a Web & App Developer and an AI/ML
            enthusiast who enjoys building projects, exploring emerging
            technologies, and turning ideas into practical solutions.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" onClick={() => scrollTo("projects")}>
              View Projects
            </Button>

            <Button
              size="lg"
              variant="glass"
              onClick={() => scrollTo("contact")}
            >
              Contact Me
            </Button>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={reduceMotion ? false : { opacity: 1, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : 0.15 + index * 0.08,
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="glass glass-hover rounded-2xl p-4 sm:rounded-[1.5rem] sm:px-4 sm:py-5"
              >
                <div className="text-xl font-semibold tracking-tight text-foreground">
                  {item.value}
                </div>
                <div className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Profile composition */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 1, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.1 }}
          className="relative flex min-h-[440px] items-center justify-center sm:min-h-[540px] lg:min-h-[600px]"
        >
          {/* Profile card and CSS flip animation */}
          <div className="relative z-10 w-full max-w-[390px] sm:max-w-[430px]">
            <button
              type="button"
              onClick={toggleProfileCard}
              aria-label={
                isProfileFlipped
                  ? "Show profile photo"
                  : "Show LinkedIn QR code"
              }
              aria-pressed={isProfileFlipped}
              className="block h-[440px] w-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:h-[500px]"
            >
              <div
                className="relative h-full w-full"
                style={{ perspective: "1000px" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    transform: isProfileFlipped
                      ? "rotateY(-180deg)"
                      : "rotateY(0deg)",
                    transformStyle: "preserve-3d",
                    transition: reduceMotion
                      ? "none"
                      : "transform 500ms ease-in-out",
                  }}
                >
                  {/* FRONT: Profile photo */}
                  <div
                    className="gradient-border glass absolute inset-0 overflow-hidden rounded-[2.5rem] p-2 shadow-2xl sm:rounded-[3rem] sm:p-3"
                    style={{
                      position: "absolute",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
                      <Image
                        src="/profile/photo.jpeg"
                        alt="Profile photo of Shubham Shukla"
                        width={540}
                        height={560}
                        priority
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 430px"
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-white/5" />

                     

<motion.p
  className="absolute inset-x-0 bottom-5 z-20 mx-auto flex w-fit items-center gap-2 rounded-full border border-white/50 bg-black px-5 py-3 text-sm font-semibold tracking-wide !text-white shadow-xl"
  style={{ color: "#ffffff" }}
  animate={
    reduceMotion ? undefined : { opacity: [1, 0.9, 1] }
  }
  transition={{
    duration: 2.5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.7)]" />
  <span className="text-white">Click for LinkedIn QR Card</span>
</motion.p>

                    </div>
                  </div>

                  {/* BACK: LinkedIn QR card */}
                  <div
                    className="gradient-border glass absolute inset-0 flex flex-col overflow-hidden rounded-[2.5rem] p-2 shadow-2xl sm:rounded-[3rem] sm:p-3"
                    style={{
                      position: "absolute",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(-180deg)",
                    }}
                  >
                    <h3 className="shrink-0 py-2 text-center text-lg font-semibold text-foreground sm:text-xl">
                      Connect on LinkedIn
                    </h3>

                    <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-card sm:rounded-[2rem]">
                      <Image
                        src="/profile/linkedin-qr.jpeg"
                        alt="LinkedIn QR card of Shubham Shukla"
                        width={600}
                        height={600}
                        sizes="(max-width: 640px) 85vw, 430px"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <p className="shrink-0 py-2 text-center text-xs font-medium text-muted-foreground sm:text-sm">
                      Scan to visit my LinkedIn profile
                    </p>
                  </div>
                </div>
              </div>
            </button>

            {/* Floating Sparkles icon */}
            <motion.div
              className="glass absolute -left-3 top-20 z-20 flex h-14 w-14 items-center justify-center rounded-2xl text-primary shadow-xl sm:-left-6 sm:h-16 sm:w-16"
              animate={
                reduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, 4, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <AtSign className="h-6 w-6 sm:h-7 sm:w-7" />
            </motion.div>

            {/* Floating code icon */}
            <motion.div
              className="glass absolute right-0 top-36 z-20 flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-primary shadow-xl sm:-right-6 sm:h-16 sm:w-16 sm:text-xl"
              animate={reduceMotion ? undefined : { y: [0, 9, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              {"</>"}
            </motion.div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
