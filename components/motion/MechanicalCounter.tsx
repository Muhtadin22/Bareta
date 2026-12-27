"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PRECISION_EASE, VIEWPORT_ONCE } from "@/lib/motion";

/**
 * Odometer / tachometer digital presisi (tabular-nums) yang berjalan sekali
 * saat masuk viewport dan langsung menampilkan nilai akhir bila reduced-motion aktif.
 */
export function MechanicalCounter({
  to,
  suffix = "",
  prefix = "",
  duration = 0.85,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const shouldReduce = useReducedMotion();
  const [display, setDisplay] = useState<number>(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    if (shouldReduce) {
      setDisplay(to);
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: PRECISION_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, shouldReduce, to, duration]);

  const formatted = new Intl.NumberFormat("id-ID").format(display);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
