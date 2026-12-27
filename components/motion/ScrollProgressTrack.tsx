"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Hairline scroll progress track presisi (scaleX GPU-only) di tepi atas navbar.
 */
export function ScrollProgressTrack() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="relative h-[2px] w-full overflow-hidden bg-[var(--color-border)]/45"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-[var(--color-primary)]"
      />
    </div>
  );
}
