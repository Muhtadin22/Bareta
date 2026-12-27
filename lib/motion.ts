import type { Transition, Variants } from "framer-motion";

/**
 * Filosofi Gerak: "Heavy Metal Precision"
 * Cepat merespons lalu berhenti kokoh tanpa bounce/overshoot berlebih.
 */
export const PRECISION_EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  fast: 0.18,
  base: 0.32,
  slow: 0.56,
  heroMax: 0.6,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const SPRING_INDICATOR: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 36,
  mass: 0.9,
};

export const precisionTransition = (
  duration: number = DUR.base,
  delay = 0
): Transition => ({
  duration,
  delay,
  ease: PRECISION_EASE,
});

export const shutterMaskVariants: Variants = {
  hidden: { y: "100%", opacity: 0.01 },
  visible: (delay: number = 0) => ({
    y: "0%",
    opacity: 1,
    transition: precisionTransition(DUR.slow, delay),
  }),
};

export const precisionFadeVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: precisionTransition(DUR.base, delay),
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: precisionTransition(DUR.base),
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 6,
    transition: precisionTransition(DUR.fast),
  },
};
