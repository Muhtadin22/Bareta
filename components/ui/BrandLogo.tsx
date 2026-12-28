import Image from "next/image";
import { SITE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  compactTagline?: boolean;
  className?: string;
}

/**
 * Logo profesional Baretta Motoart:
 * Emblem asli dibingkai medali gelap dengan ring metalik & mix-blend-lighten
 * agar menyatu tanpa kotak hitam, dipadukan wordmark single-line tajam.
 */
export function BrandLogo({
  size = "md",
  showTagline = true,
  compactTagline = false,
  className,
}: BrandLogoProps) {
  const badgeSize =
    size === "lg"
      ? "h-14 w-14 p-1.5"
      : size === "sm"
        ? "h-8 w-8 p-1 sm:h-9 sm:w-9"
        : "h-9 w-9 p-1 sm:h-10 sm:w-10";

  const titleSize =
    size === "lg"
      ? "text-[26px]"
      : size === "sm"
        ? "text-[16px] sm:text-[18px]"
        : "text-[16px] min-[390px]:text-[18px] sm:text-[20px] xl:text-[22px]";

  const imgPx = size === "lg" ? 48 : size === "sm" ? 30 : 34;

  return (
    <span className={cn("group inline-flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 whitespace-nowrap", className)}>
      {/* Emblem Badge */}
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-deep)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--color-primary)]/25 transition-all duration-[var(--dur-fast)] group-hover:border-[var(--color-primary)]/80 group-hover:ring-[var(--color-primary)]/50",
          badgeSize
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-[var(--dur-fast)] group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgb(244 102 14 / 0.25), transparent 68%)",
          }}
        />
        <Image
          src="/images/logo.png"
          alt="Logo Baretta Motoart"
          width={imgPx}
          height={imgPx}
          className="relative z-10 h-full w-full scale-[1.08] object-contain mix-blend-lighten contrast-110 brightness-110"
          priority={size !== "lg"}
        />
      </span>

      {/* Wordmark */}
      <span className="flex shrink-0 flex-col leading-none">
        <span
          className={cn(
            "font-display-heading inline-flex items-baseline gap-1 font-extrabold tracking-[0.06em] whitespace-nowrap",
            titleSize
          )}
        >
          <span className="text-[var(--color-text)]">BARETTA</span>
          <span className="text-[var(--color-primary)]">MOTOART</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] whitespace-nowrap",
              compactTagline ? "hidden xl:inline-flex" : "inline-flex"
            )}
          >
            <span
              aria-hidden="true"
              className="h-[1px] w-2.5 bg-[var(--color-primary)]/80"
            />
            {SITE_INFO.tagline.replaceAll("•", "·")}
          </span>
        )}
      </span>
    </span>
  );
}
