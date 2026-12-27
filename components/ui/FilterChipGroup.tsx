"use client";

import { motion } from "framer-motion";
import { SPRING_INDICATOR } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function FilterChipGroup<T extends string>({
  items,
  active,
  onChange,
  ariaLabel,
  layoutId = "filter-active-indicator",
  className,
}: {
  items: readonly T[];
  active: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutId?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {items.map((item) => {
        const isActive = item === active;
        return (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item)}
            className={cn(
              "relative inline-flex min-h-[38px] shrink-0 items-center rounded-[var(--radius-pill)] border px-4 py-1.5 text-[var(--text-xs)] font-semibold transition-colors duration-[var(--dur-fast)] sm:text-[var(--text-sm)]",
              isActive
                ? "border-transparent text-[var(--color-on-primary)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] [@media(hover:hover)]:hover:border-[var(--color-border-strong)] [@media(hover:hover)]:hover:text-[var(--color-text)]"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_INDICATOR}
                className="absolute inset-0 rounded-[var(--radius-pill)] bg-[var(--color-primary)]"
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{item}</span>
          </button>
        );
      })}
    </div>
  );
}
