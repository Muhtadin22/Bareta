import Link from "next/link";
import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "whatsapp" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold hover:bg-[var(--color-primary-hover)] border border-transparent",
  secondary:
    "bg-[var(--color-surface)]/70 text-[var(--color-text)] font-medium border border-[var(--color-border-strong)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]",
  whatsapp:
    "bg-[var(--color-accent-wa)] text-[var(--color-on-wa)] font-semibold border border-transparent shadow-[var(--shadow-wa)] hover:brightness-105",
  ghost:
    "bg-transparent text-[var(--color-text)] font-medium border border-transparent hover:bg-[var(--color-surface-elevated)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[var(--text-xs)] rounded-[var(--radius-sm)]",
  md: "h-[var(--control-h)] px-5 text-[var(--text-sm)] rounded-[var(--radius-sm)]",
  lg: "h-[50px] px-6 text-[var(--text-sm)] rounded-[var(--radius-sm)]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 uppercase tracking-[0.04em] transition-all duration-[var(--dur-fast)] ease-[var(--ease-out)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={props.type ?? "button"}
      disabled={disabled || loading}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  external = false,
  className,
  children,
}: ButtonLinkProps) {
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
