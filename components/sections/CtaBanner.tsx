import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SITE_INFO } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CtaBanner({
  title,
  subtitle,
  primaryLabel = "Booking via WhatsApp",
  primaryHref = "/kontak",
  secondaryLabel = "Isi Form Reservasi",
  whatsappMode = false,
  waMessage = "Halo Baretta Motoart, saya ingin booking servis atau konsultasi modifikasi Harley-Davidson.",
}: {
  title: string;
  subtitle: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  whatsappMode?: boolean;
  waMessage?: string;
}) {
  const waUrl = buildWhatsAppUrl(SITE_INFO.phoneDigits, waMessage);

  return (
    <section className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-deep)] cta-stripe-pattern">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/service-engine.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--color-bg-deep) 0%, rgb(13 13 13 / 0.88) 55%, rgb(13 13 13 / 0.65) 100%)",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--color-primary)" }}
      />
      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-4 py-14 text-center md:px-6 md:py-16 lg:px-8">
        <h2
          className="font-display-heading max-w-2xl font-extrabold text-[var(--color-text)]"
          style={{ fontSize: "var(--text-section)" }}
        >
          {title}
        </h2>
        <p className="mt-3 max-w-xl text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
          {subtitle}
        </p>

        <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          {whatsappMode ? (
            <>
              <ButtonLink href={waUrl} external variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {primaryLabel}
              </ButtonLink>
              <ButtonLink href={`tel:${SITE_INFO.phoneDigits}`} variant="secondary" size="lg">
                <Phone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                {secondaryLabel}
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href={waUrl} external variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {primaryLabel}
              </ButtonLink>
              <ButtonLink href={primaryHref} variant="secondary" size="lg">
                {secondaryLabel}
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
