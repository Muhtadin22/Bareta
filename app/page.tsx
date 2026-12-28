import {
  MessageCircle,
  Settings,
  ShieldCheck,
  Star,
  User,
  Wrench,
} from "lucide-react";
import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { MechanicalCounter } from "@/components/motion/MechanicalCounter";
import { PrecisionFade } from "@/components/motion/PrecisionFade";
import { RevealMask } from "@/components/motion/RevealMask";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { ButtonLink } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, SectionPill } from "@/components/ui/SectionPill";
import {
  FEATURES,
  SERVICES,
  SITE_INFO,
  STATS,
  TESTIMONIALS,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

const featureIcons = {
  Wrench,
  Settings,
  ShieldCheck,
} as const;

export default function HomePage() {
  const waUrl = buildWhatsAppUrl(
    SITE_INFO.phoneDigits,
    "Halo Baretta Motoart, saya ingin berkonsultasi mengenai perawatan atau modifikasi Harley-Davidson."
  );

  return (
    <>
      {/* 1. Hero Full-Bleed */}
      <section className="relative overflow-hidden bg-[var(--color-bg-deep)]">
        {/* Background video full-bleed dengan settle scale presisi */}
        <HeroBackdrop className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          >
            <source src="/images/videobgfix.mp4" type="video/mp4" />
          </video>
          {/* Gradient overlay agar teks kiri kontras tinggi & video motor tetap jelas */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgb(13 13 13 / 0.92) 0%, rgb(13 13 13 / 0.68) 38%, rgb(13 13 13 / 0.18) 72%, rgb(13 13 13 / 0.35) 100%)",
            }}
          />
          {/* Vignette atas halus agar menyatu dengan navbar */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 h-24"
            style={{
              background:
                "linear-gradient(to bottom, rgb(13 13 13 / 0.55) 0%, transparent 100%)",
            }}
          />
          {/* Fade bawah halus agar menyatu ke stats bar */}
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-24"
            style={{
              background:
                "linear-gradient(to top, var(--color-bg-deep) 0%, transparent 100%)",
            }}
          />
          {/* Overlay tambahan khusus mobile agar teks selalu terbaca jelas */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[var(--color-bg-deep)]/45 lg:hidden"
          />
        </HeroBackdrop>

        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-[1200px] items-center px-4 py-16 md:min-h-[580px] md:px-6 md:py-24 lg:min-h-[640px] lg:px-8">
          <div className="max-w-[580px]">
            <PrecisionFade immediate delay={0}>
              <SectionPill>
                <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                Bengkel Spesialis Harley-Davidson
              </SectionPill>
            </PrecisionFade>
            <h1
              className="font-display-heading mt-4 font-extrabold text-[var(--color-text)]"
              style={{ fontSize: "var(--text-hero)" }}
            >
              <RevealMask immediate delay={0.08}>
                Performa Maksimal,
              </RevealMask>
              <RevealMask immediate delay={0.16}>
                Mahakarya Tanpa Kompromi
              </RevealMask>
            </h1>
            <PrecisionFade immediate delay={0.24}>
              <p className="mt-4 max-w-xl text-[var(--text-sm)] leading-relaxed text-[var(--color-text-muted)] md:text-[var(--text-md)]">
                Bengkel spesialis Harley-Davidson dengan mekanik bersertifikat, suku cadang original &amp; premium, serta presisi pengerjaan kelas dunia.
              </p>
            </PrecisionFade>
            <PrecisionFade immediate delay={0.32}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={waUrl} external variant="whatsapp" size="lg">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Booking via WhatsApp
                </ButtonLink>
                <ButtonLink
                  href="/kontak"
                  variant="secondary"
                  size="lg"
                  className="bg-[var(--color-bg-deep)]/65 backdrop-blur-sm"
                >
                  Isi Form Reservasi
                </ButtonLink>
              </div>
            </PrecisionFade>
          </div>
        </div>
      </section>

      {/* 2. Stats Trust Bar (Odometer Metrics) */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[var(--color-border)] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-6 lg:px-8">
          <div className="px-4 py-6 text-center md:py-7">
            <p className="font-display-heading text-[26px] font-extrabold tabular-nums text-[var(--color-primary)] md:text-[32px]">
              <MechanicalCounter to={15} suffix="+ TAHUN" />
            </p>
            <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
              {STATS[0].label}
            </p>
          </div>
          <div className="px-4 py-6 text-center md:py-7">
            <p className="font-display-heading text-[26px] font-extrabold tabular-nums text-[var(--color-primary)] md:text-[32px]">
              <MechanicalCounter to={1200} suffix="+ MOTOR" />
            </p>
            <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
              {STATS[1].label}
            </p>
          </div>
          <div className="px-4 py-6 text-center md:py-7">
            <p className="font-display-heading text-[26px] font-extrabold tabular-nums text-[var(--color-primary)] md:text-[32px]">
              <MechanicalCounter to={100} suffix="% GARANSI" />
            </p>
            <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
              {STATS[2].label}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Keunggulan Utama */}
      <section className="relative overflow-hidden bg-[var(--color-bg)] py-16 md:py-24">
        {/* Latar tekstur industrial & ambient glow halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 garage-grid-pattern opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgb(244 102 14 / 0.11), transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Keunggulan Utama"
            title="Mengapa Memilih Baretta Motoart?"
            subtitle="Dedikasi tinggi dan standar teknis khusus untuk motor besar Anda"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURES.map((feat, idx) => {
              const Icon = featureIcons[feat.icon];
              return (
                <Reveal key={feat.id} delay={idx * 0.07}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-surface-elevated)]/90 to-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)] transition-all duration-[var(--dur-base)] ease-[var(--ease-out)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--color-primary)]/80 [@media(hover:hover)]:hover:shadow-[0_14px_32px_rgb(0_0_0/0.45)] md:p-7">
                    {/* Top accent bar */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-[0.28] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-hover)] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-x-100"
                    />
                    {/* Subtle hover corner glow */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 transition-opacity duration-[var(--dur-base)] group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(circle, rgb(244 102 14 / 0.16) 0%, transparent 70%)",
                      }}
                    />

                    {/* Corner industrial brackets */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-[var(--color-border-strong)]/60 transition-colors group-hover:border-[var(--color-primary)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-3 h-2.5 w-2.5 border-r border-b border-[var(--color-border-strong)]/60 transition-colors group-hover:border-[var(--color-primary)]"
                    />

                    {/* Header row: ikon + nomor watermark */}
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-primary)]/45 bg-[var(--color-bg-deep)] text-[var(--color-primary)] shadow-[inset_0_0_16px_rgb(244_102_14/0.12)] transition-all duration-[var(--dur-base)] group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-on-primary)]">
                        <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-display-heading select-none text-[42px] leading-none font-extrabold tabular-nums text-[var(--color-border-strong)]/40 transition-colors duration-[var(--dur-base)] group-hover:text-[var(--color-primary)]/55"
                      >
                        {feat.code}
                      </span>
                    </div>

                    {/* Konten utama */}
                    <div className="relative z-10 mt-6 flex-1">
                      <h3 className="font-display-heading text-[24px] font-bold tracking-[0.03em] text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary-hover)]">
                        {feat.title}
                      </h3>
                      <p className="mt-2.5 text-[var(--text-sm)] leading-relaxed text-[var(--color-text-muted)]">
                        {feat.description}
                      </p>
                    </div>

                    {/* Footer spec bar */}
                    <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border)]/75 pt-4">
                      <span className="inline-flex items-center gap-2 text-[var(--text-xs)] font-semibold tracking-[0.06em] text-[var(--color-text)] uppercase">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]"
                        />
                        {feat.spec}
                      </span>
                      <span className="rounded-[var(--radius-pill)] border border-[var(--color-primary)]/35 bg-[var(--color-bg-deep)] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] text-[var(--color-primary)]">
                        {feat.badge}
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Layanan Kami */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Layanan Kami"
            title="Perawatan & Modifikasi Lengkap"
            subtitle="Solusi menyeluruh untuk kebutuhan servis rutin, performa, hingga kustomisasi."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-primary)]/45 bg-[var(--color-surface)] transition-colors hover:border-[var(--color-primary)]">
                  <MediaFrame
                    src={svc.image}
                    alt={svc.title}
                    icon={svc.icon === "RefreshCw" ? "Wrench" : svc.icon}
                    label={svc.title}
                    aspect="4/3"
                    className="rounded-none border-0 border-b border-[var(--color-border)]"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-[var(--text-md)] font-semibold text-[var(--color-text)]">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                      {svc.shortDescription}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Galeri Hasil Kerja */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Galeri Hasil Kerja"
            title="Karya Terbaik Kami"
            subtitle="Sentuhan presisi pada setiap build Touring, Softail, Sportster, hingga Restorasi klasik."
          />
          <PortfolioPreview />
        </div>
      </section>

      {/* 6. Testimoni & Komunitas */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Testimoni & Komunitas"
            title="Apa Kata Mereka"
            subtitle="Kepercayaan dari para pemilik dan komunitas motor besar Indonesia"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 0.05}>
                <figure className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 shadow-[var(--shadow-sm)]">
                  <blockquote className="text-[var(--text-sm)] leading-relaxed text-[var(--color-text)]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-primary)]/50 bg-[var(--color-surface)] text-[var(--color-primary)]">
                      <User className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                        {t.author}
                      </p>
                      <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                        {t.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <CtaBanner
        title="Siap Membuat Harley Anda Lebih Perkasa?"
        subtitle="Jadwalkan servis rutin atau konsultasikan modifikasi custom impian Anda sekarang."
      />
    </>
  );
}
