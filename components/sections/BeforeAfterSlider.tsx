"use client";

import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useState } from "react";

/**
 * Slider Before / After GPU-friendly berbasis clip-path: inset(...)
 * Responsif untuk mouse, sentuhan mobile, dan keyboard (range input).
 */
export function BeforeAfterSlider({
  imageSrc,
  alt,
  beforeLabel = "Before",
  afterLabel = "After",
  position,
  onPositionChange,
}: {
  imageSrc: string;
  alt: string;
  beforeLabel?: string;
  afterLabel?: string;
  position?: number;
  onPositionChange?: (val: number) => void;
}) {
  const [internalPos, setInternalPos] = useState(50);
  const value = position ?? internalPos;
  const setValue = onPositionChange ?? setInternalPos;

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-deep)] select-none">
      {/* Layer AFTER (kanan / penuh) */}
      <Image
        src={imageSrc}
        alt={`${alt} — ${afterLabel}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />

      {/* Layer BEFORE (kiri, di-clip via GPU clip-path) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      >
        <Image
          src={imageSrc}
          alt={`${alt} — ${beforeLabel}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover grayscale brightness-75 contrast-95"
        />
      </div>

      {/* Label sudut */}
      <span className="pointer-events-none absolute top-3 left-3 rounded-[var(--radius-sm)] bg-[var(--color-bg-deep)]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--color-on-primary)]">
        {afterLabel}
      </span>

      {/* Garis pembatas + handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[var(--color-primary)]"
        style={{ left: `${value}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-bg-deep)] text-[var(--color-primary)] shadow-[var(--shadow-sm)]">
          <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      {/* Kontrol aksesibel (touch + mouse + keyboard) */}
      <input
        type="range"
        min={5}
        max={95}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label={`Geser perbandingan ${beforeLabel} dan ${afterLabel} untuk ${alt}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
