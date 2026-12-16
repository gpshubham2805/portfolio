"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BulbScene = dynamic(
  () => import("./bulb-scene").then((module) => module.default),
  {
    ssr: false,
    loading: () => null,
  }
);
const NAME = "SHUBHAM SHUKLA";

type Phase =
  | "bulb"
  | "flash"
  | "mark"
  | "split"
  | "name"
  | "role"
  | "connecting"
  | "exit"
  | "done";

export function PortfolioIntro({
  children,
}: {
  children: ReactNode;
}) {
  const [phase, setPhase] = useState<Phase>("done");
  const [typedName, setTypedName] = useState("");

  useEffect(() => {
    const startTimer = setTimeout(() => setPhase("bulb"), 0);
    const fallbackTimer = setTimeout(() => {
      setPhase((current) => (current === "bulb" ? "flash" : current));
    }, 10000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let typingTimer: ReturnType<typeof setInterval> | undefined;

    if (phase === "flash") {
      timeout = setTimeout(() => setPhase("mark"), 750);
    } else if (phase === "mark") {
      timeout = setTimeout(() => setPhase("split"), 850);
    } else if (phase === "split") {
      timeout = setTimeout(() => setPhase("name"), 600);
    } else if (phase === "name") {
      let index = 0;
      typingTimer = setInterval(() => {
        index++;
        setTypedName(NAME.slice(0, index));

        if (index >= NAME.length) {
          if (typingTimer) clearInterval(typingTimer);
          timeout = setTimeout(() => setPhase("role"), 400);
        }
      }, 90);
    } else if (phase === "role") {
      timeout = setTimeout(() => setPhase("connecting"), 1400);
    } else if (phase === "connecting") {
      timeout = setTimeout(() => setPhase("exit"), 1900);
    } else if (phase === "exit") {
      timeout = setTimeout(() => setPhase("done"), 600);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
      if (typingTimer) {
        clearInterval(typingTimer);
      }
    };
  }, [phase]);

  return (
    <>
      {children}

      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            key="portfolio-intro"
            initial={{ opacity: 1, scale: 1 }}
            animate={
              phase === "exit"
                ? { opacity: 0, scale: 1.12 }
                : { opacity: 1, scale: 1 }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden ${
              phase === "bulb" || phase === "flash"
                ? "bg-black"
                : "bg-[#f8faff] text-[#172554]"
            }`}
            style={{ minHeight: "100dvh" }}
          >
            {/* 3D bulb and pull sequence */}
            {phase === "bulb" && (
              <BulbScene
                onSplashPeak={() =>
                  setPhase((current) =>
                    current === "bulb" ? "flash" : current,
                  )
                }
              />
            )}

            {/* White flash transition */}
            {phase === "flash" && (
              <motion.div
                initial={{ scale: 0.05, opacity: 0 }}
                animate={{ scale: 2.5, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0 rounded-full bg-white"
                style={{
                  boxShadow: "0 0 120px 80px white",
                }}
              />
            )}

            {/* Code symbol */}
            {(phase === "mark" || phase === "split") && (
              <div className="relative flex h-20 items-center justify-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={
                    phase === "split"
                      ? { x: -42, opacity: 0, rotate: -12 }
                      : { x: 0, opacity: 1, scale: 1, rotate: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    ease: "easeInOut",
                  }}
                  className="text-6xl font-semibold tracking-tight text-[#172554]"
                >
                  {"<"}
                </motion.span>

                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={
                    phase === "split"
                      ? { x: 42, opacity: 0, rotate: 12 }
                      : { x: 0, opacity: 1, scale: 1, rotate: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    ease: "easeInOut",
                  }}
                  className="text-6xl font-semibold tracking-tight text-[#4f46e5]"
                >
                  {"/>"}
                </motion.span>
              </div>
            )}

            {/* Typed name */}
            {(phase === "name" ||
              phase === "role" ||
              phase === "connecting" ||
              phase === "exit") && (
              <div className="flex w-full flex-col items-center px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full"
                >
                  <h1
                    className="text-3xl font-bold tracking-[0.12em] text-[#172554] sm:text-5xl"
                    style={{ color: "#172554" }}
                  >
                    {typedName}

                    {phase === "name" && (
                      <span className="ml-1 animate-pulse text-[#4f46e5]">
                        |
                      </span>
                    )}
                  </h1>

                  {(phase === "role" ||
                    phase === "connecting" ||
                    phase === "exit") && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="mt-5 text-sm font-medium tracking-[0.18em] text-[#64748b] sm:text-base"
                    >
                      AI/ML ENGINEER
                      <span className="mx-3 text-[#4f46e5]">·</span>
                      &
                      <span className="mx-3 text-[#4f46e5]">·</span>
                      FULL STACK DEVELOPER
                    </motion.p>
                  )}
                </motion.div>

                {/* Connecting progress */}
                {(phase === "connecting" || phase === "exit") && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-12 w-full max-w-xs"
                  >
                    <p className="mb-4 text-xs font-medium tracking-[0.25em] text-[#64748b]">
                      CONNECTING...
                    </p>

                    <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#dce3f1]">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: 1.7,
                          ease: "easeInOut",
                        }}
                        className="h-full rounded-full bg-[#4f46e5]"
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}