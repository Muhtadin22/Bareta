"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import {
  ClipboardCheck,
  Gauge,
  MessageSquare,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useRef, useState } from "react";
import { WORKFLOW_STEPS } from "@/lib/data";
import { PRECISION_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const stepIcons = {
  MessageSquare,
  ClipboardCheck,
  Wrench,
  Gauge,
  ShieldCheck,
} as const;

export function WorkflowTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  smoothProgress.on("change", (latest) => {
    const idx = Math.min(
      WORKFLOW_STEPS.length - 1,
      Math.max(0, Math.floor(latest * WORKFLOW_STEPS.length + 0.15))
    );
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Garis penghubung horizontal (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-[10%] left-[10%] hidden h-[2px] bg-[var(--color-border)] md:block"
      >
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="h-full w-full bg-[var(--color-primary)]"
        />
      </div>

      {/* Garis penghubung vertikal (Mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 bottom-6 left-6 w-[2px] bg-[var(--color-border)] md:hidden"
      >
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: "50% 0%" }}
          className="h-full w-full bg-[var(--color-primary)]"
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-5">
        {WORKFLOW_STEPS.map((item, idx) => {
          const Icon = stepIcons[item.icon];
          const isLit = idx <= activeIndex;

          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.32, delay: idx * 0.06, ease: PRECISION_EASE }}
              className="flex flex-row items-start gap-4 md:flex-col md:items-center md:text-center"
            >
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-[var(--color-surface)] transition-colors duration-[var(--dur-base)]",
                  isLit
                    ? "border-[var(--color-primary)] text-[var(--color-primary)] shadow-[var(--shadow-sm)]"
                    : "border-[var(--color-border-strong)] text-[var(--color-text-muted)]"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p
                  className={cn(
                    "font-display-heading text-[20px] font-bold tabular-nums transition-colors duration-[var(--dur-base)]",
                    isLit ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"
                  )}
                >
                  {item.step}
                </p>
                <h3 className="text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
