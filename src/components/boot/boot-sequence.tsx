"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BootLine } from "./boot-line";

interface BootStep {
  label: string;
  pendingText: string;
  completeText: string;
}

const BOOT_STEPS: BootStep[] = [
  { label: "Gateway", pendingText: "connecting...", completeText: "online" },
  {
    label: "Agents",
    pendingText: "scanning...",
    completeText: "5 agents found",
  },
  {
    label: "Channels",
    pendingText: "connecting...",
    completeText: "Telegram online",
  },
  { label: "Memory", pendingText: "loading...", completeText: "ready" },
  {
    label: "Security",
    pendingText: "verifying...",
    completeText: "guardrails active",
  },
];

// Timing constants (ms)
const LOGO_APPEAR = 400;
const WELCOME_APPEAR = 2000;
const SYSTEMS_START = 3200;
const STEP_INTERVAL = 300;
const STEP_COMPLETE_DELAY = 250;
const FINAL_PAUSE = 800;

interface BootSequenceProps {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [phase, setPhase] = useState<"logo" | "welcome" | "systems" | "done">(
    "logo",
  );
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);

  const handleComplete = useCallback(() => {
    sessionStorage.setItem("boot-complete", "true");
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      sessionStorage.getItem("boot-complete")
    ) {
      handleComplete();
      return;
    }

    const timers: NodeJS.Timeout[] = [];

    // Phase: Welcome text
    timers.push(setTimeout(() => setPhase("welcome"), WELCOME_APPEAR));

    // Phase: System status lines
    timers.push(setTimeout(() => setPhase("systems"), SYSTEMS_START));

    // Show and complete each step
    BOOT_STEPS.forEach((_, i) => {
      timers.push(
        setTimeout(
          () => setVisibleSteps(i + 1),
          SYSTEMS_START + STEP_INTERVAL * (i + 1),
        ),
      );
      timers.push(
        setTimeout(
          () => setCompletedSteps(i + 1),
          SYSTEMS_START + STEP_INTERVAL * (i + 1) + STEP_COMPLETE_DELAY,
        ),
      );
    });

    // All done — transition out
    const totalTime =
      SYSTEMS_START +
      STEP_INTERVAL * BOOT_STEPS.length +
      STEP_COMPLETE_DELAY +
      FINAL_PAUSE;

    timers.push(
      setTimeout(() => {
        setPhase("done");
        setTimeout(handleComplete, 600);
      }, totalTime),
    );

    return () => timers.forEach(clearTimeout);
  }, [handleComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex flex-col items-center boot-bg"
          style={{ justifyContent: "flex-start", paddingTop: "12vh" }}
        >
          {/* Ambient glow behind logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(220, 38, 38, 0.12) 0%, transparent 60%)",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 1, delay: LOGO_APPEAR / 1000 },
              scale: {
                duration: 2,
                delay: LOGO_APPEAR / 1000,
                ease: [0.16, 1, 0.3, 1],
              },
            }}
            className="relative mb-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/openclaw-logo-v2.png"
              alt="OpenClaw"
              width={480}
              height={170}
              className="drop-shadow-[0_0_60px_rgba(220,38,38,0.4)]"
            />
          </motion.div>

          {/* Welcome text */}
          <AnimatePresence>
            {(phase === "welcome" || phase === "systems") && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center gap-2 mb-8"
              >
                <h2 className="text-xl font-light tracking-wide text-foreground">
                  Welcome to{" "}
                  <span className="text-[var(--accent-cyan)] glow-cyan font-medium">
                    Mission Control
                  </span>
                </h2>
                <p className="text-xs text-muted-foreground font-mono tracking-wider uppercase">
                  Initializing systems...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* System status lines */}
          <AnimatePresence>
            {phase === "systems" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-2"
              >
                {BOOT_STEPS.slice(0, visibleSteps).map((step, i) => (
                  <BootLine
                    key={step.label}
                    label={step.label}
                    pendingText={step.pendingText}
                    completeText={step.completeText}
                    isComplete={i < completedSteps}
                    delay={0}
                  />
                ))}

                {completedSteps === BOOT_STEPS.length && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xs font-mono uppercase tracking-wider text-[var(--accent-green)] glow-green text-center mt-3"
                  >
                    All systems online
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
