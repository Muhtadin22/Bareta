import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionPill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-1 text-[var(--text-xs)] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)]",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  pill,
  title,
  subtitle,
  align = "center",
  className,
}: {
  pill?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-10",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {pill && (
        <div className="mb-3">
          <SectionPill>{pill}</SectionPill>
        </div>
      )}
      <h2
        className="font-display-heading font-bold text-[var(--color-text)]"
        style={{ fontSize: "var(--text-section)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Breadcrumb({
  items,
  align = "center",
}: {
  items: Array<{ label: string; href?: string }>;
  align?: "center" | "left";
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "mb-3 flex flex-wrap items-center gap-1 text-[var(--text-xs)] text-[var(--color-text-muted)]",
        align === "center" && "justify-center"
      )}
    >
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1">
          {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[var(--color-border-strong)]" aria-hidden="true" />}
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-[var(--color-primary)]"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-[var(--color-primary)]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
