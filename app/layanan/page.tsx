import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { WorkflowTimeline } from "@/components/sections/WorkflowTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Breadcrumb, SectionHeading } from "@/components/ui/SectionPill";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Layanan & Spesifikasi Teknis",
  description:
    "Standar pengerjaan tertinggi dengan sertifikasi mekanik spesialis V-Twin & Milwaukee-Eight, alat diagnostik canggih, dan jaminan presisi.",
};

const ANCHOR_PILLS = [
  { href: "#maintenance", label: "Maintenance" },
  { href: "#engine-performance", label: "Engine & Performance" },
  { href: "#custom-fabrication", label: "Custom & Fabrication" },
  { href: "#emergency-towing", label: "Emergency Towing" },
  { href: "#alur-kerja", label: "Alur Kerja" },
  { href: "#faq", label: "FAQ" },
] as const;

export default function LayananPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-deep)]">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/service-maintenance.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-deep)]/70 via-[var(--color-bg-deep)]/85 to-[var(--color-bg-deep)]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgb(244 102 14 / 0.16), transparent 60%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-14 text-center md:px-6 md:py-20 lg:px-8">
          <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Layanan" }]} />
          <h1
            className="font-display-heading font-extrabold text-[var(--color-text)]"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Layanan &amp; Spesifikasi Teknis
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
            Standar pengerjaan tertinggi dengan sertifikasi mekanik spesialis V-Twin &amp; Milwaukee-Eight, peralatan diagnostik canggih, dan jaminan presisi total.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {ANCHOR_PILLS.map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className="inline-flex min-h-[36px] items-center rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 text-[var(--text-xs)] font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {pill.label}
              </a>
            ))}
          </div>

          <p className="mt-5 text-[var(--text-xs)] text-[var(--color-text-muted)]">
            Suku Cadang Bergaransi • Mekanik Bersertifikat • Dyno Tuning Presisi
          </p>
        </div>
      </section>

      {/* Grid 2x2 Layanan Spesialis */}
      <section className="bg-[var(--color-bg)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Kapabilitas Teknis"
            title="Layanan Spesialis Harley-Davidson"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SERVICES.map((svc) => (
              <article
                key={svc.id}
                id={svc.id}
                className="group grid scroll-mt-24 grid-cols-1 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <MediaFrame
                    src={svc.image}
                    alt={svc.title}
                    icon={svc.icon === "RefreshCw" ? "Wrench" : svc.icon}
                    label={svc.title}
                    aspect="4/3"
                    className="h-full rounded-none border-0 border-b border-[var(--color-border)] sm:aspect-auto sm:border-r sm:border-b-0"
                  />
                </div>
                <div className="flex flex-col p-5 sm:col-span-7">
                  <h3 className="font-display-heading text-[24px] font-bold text-[var(--color-text)]">
                    {svc.title}
                  </h3>
                  <span className="mt-1 inline-flex w-fit rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                    {svc.subtitleBadge}
                  </span>
                  <p className="mt-3 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                    {svc.fullDescription}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[var(--text-xs)] text-[var(--color-text)]">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <ButtonLink href="/kontak" size="sm" fullWidth>
                      {svc.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Alur Kerja Transparan */}
      <section
        id="alur-kerja"
        className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Alur Kerja Transparan"
            title="Bagaimana Kami Merawat Motor Anda"
          />

          <WorkflowTimeline />
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Pertanyaan Umum"
            title="Yang Sering Ditanyakan"
          />
          <FaqAccordion />
        </div>
      </section>

      <CtaBanner
        title="Ingin Konsultasi atau Jadwalkan Servis?"
        subtitle="Bahas keluhan, rencana upgrade, atau proyek custom Harley Anda langsung dengan Kepala Mekanik kami."
      />
    </>
  );
}
