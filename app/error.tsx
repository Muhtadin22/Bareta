"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Runtime error caught by boundary:", error.digest ?? "unknown");
  }, [error]);

  return (
    <section className="flex min-h-[68vh] items-center justify-center bg-[var(--color-bg)] px-4 py-20">
      <div className="mx-auto max-w-lg rounded-[var(--radius-md)] border border-[var(--color-danger)]/50 bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-sm)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-danger)]/50 bg-[var(--color-bg-deep)] text-[var(--color-danger)]">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="font-display-heading mt-4 text-[30px] font-bold text-[var(--color-text)]">
          Terjadi Kendala Sementara
        </h1>
        <p className="mt-2 text-[var(--text-sm)] text-[var(--color-text-muted)]">
          Sistem mengalami gangguan saat memuat halaman ini. Silakan coba muat ulang atau kembali ke Beranda.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={reset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Coba Lagi
          </Button>
          <ButtonLink href="/" variant="secondary">
            Ke Beranda
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
