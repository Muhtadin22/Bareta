"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { DUR, PRECISION_EASE } from "@/lib/motion";

/**
 * Latar foto hero yang melakukan settle scale halus (1.06 -> 1.0) saat load
 * tanpa menyebabkan layout shift.
 */
export function HeroBackdrop({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ scale: 1.06, opacity: 0.92 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: DUR.heroMax, ease: PRECISION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
