import Image from "next/image";
import {
  Bike,
  Coffee,
  Cpu,
  Flame,
  Gauge,
  ImageOff,
  Package,
  ShieldCheck,
  Shirt,
  Truck,
  User,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  Bike,
  Coffee,
  Cpu,
  Flame,
  Gauge,
  ImageOff,
  Package,
  ShieldCheck,
  Shirt,
  Truck,
  User,
  Wrench,
} as const;

export type MediaIconName = keyof typeof iconMap;

/**
 * Komponen media terpadu berbasis token design.md:
 * Menampilkan foto Next/Image bila `src` tersedia (lengkap dengan subtle hover zoom
 * & aspect-ratio eksplisit anti-CLS), atau fallback industrial gelap bila belum ada foto.
 */
export function MediaFrame({
  src,
  alt,
  icon = "Bike",
  label,
  aspect = "4/3",
  accentBorder = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  objectPosition = "center",
  className,
}: {
  src?: string;
  alt?: string;
  icon?: MediaIconName;
  label: string;
  aspect?: "4/3" | "16/9" | "1/1" | "21/7";
  accentBorder?: boolean;
  sizes?: string;
  objectPosition?: string;
  className?: string;
}) {
  const Icon = iconMap[icon];
  const aspectClass =
    aspect === "16/9"
      ? "aspect-video"
      : aspect === "1/1"
        ? "aspect-square"
        : aspect === "21/7"
          ? "aspect-[21/9]"
          : "aspect-[4/3]";

  if (src) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-deep)]",
          aspectClass,
          accentBorder
            ? "border border-[var(--color-primary)]/55"
            : "border border-[var(--color-border)]",
          className
        )}
      >
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]"
          style={{ objectPosition }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(13 13 13 / 0.45) 0%, transparent 45%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-deep)] garage-grid-pattern",
        aspectClass,
        accentBorder
          ? "border border-[var(--color-primary)]/55"
          : "border border-[var(--color-border)]",
        className
      )}
      role="img"
      aria-label={alt ?? label}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgb(244 102 14 / 0.14), transparent 65%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/80 text-[var(--color-primary)]">
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <span className="max-w-[200px] text-[var(--text-xs)] font-medium tracking-[0.04em] text-[var(--color-text-muted)] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}
