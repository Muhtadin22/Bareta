import { ArrowLeft, Compass, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionPill } from "@/components/ui/SectionPill";
import { SITE_INFO } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

export default function NotFound() {
  const waUrl = buildWhatsAppUrl(
    SITE_INFO.phoneDigits,
    "Halo Baretta Motoart, saya tidak menemukan halaman yang dicari di website."
  );

  return (
    <section className="relative flex min-h-[68vh] items-center justify-center overflow-hidden bg-[var(--color-bg)] px-4 py-20 garage-grid-pattern">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgb(244 102 14 / 0.14), transparent 55%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-lg rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-sm)]">
        <SectionPill>
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Error 404
        </SectionPill>
        <h1 className="font-display-heading mt-4 text-[56px] font-extrabold leading-none text-[var(--color-primary)]">
          404
        </h1>
        <h2 className="font-display-heading mt-2 text-[28px] font-bold text-[var(--color-text)]">
          Halaman Tidak Ditemukan
        </h2>
        <p className="mt-2 text-[var(--text-sm)] text-[var(--color-text-muted)]">
          Tautan yang Anda buka mungkin sudah dipindahkan atau tidak tersedia. Silakan kembali ke Beranda atau hubungi kami via WhatsApp.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </ButtonLink>
          <ButtonLink href={waUrl} external variant="secondary">
            <MessageCircle className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            Hubungi via WA
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
