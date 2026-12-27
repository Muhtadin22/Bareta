"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { precisionFadeVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function PrecisionFade({
  children,
  delay = 0,
  immediate = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      variants={precisionFadeVariants}
      custom={delay}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
      className={className}
    >
      {children}
    </motion.div>
  );
}
