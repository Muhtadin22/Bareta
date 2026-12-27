"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { shutterMaskVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Masked vertical shutter reveal seperti rana mekanis dari bawah ke atas.
 */
export function RevealMask({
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
    <span className={cn("block overflow-hidden", className)}>
      <motion.span
        className="block"
        variants={shutterMaskVariants}
        custom={delay}
        initial="hidden"
        {...(immediate
          ? { animate: "visible" }
          : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
      >
        {children}
      </motion.span>
    </span>
  );
}
