import Image from "next/image";
import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BookingForm } from "@/components/sections/BookingForm";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumb, SectionHeading } from "@/components/ui/SectionPill";
import { BOOKING_FAQS, SITE_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontak & Booking Servis",
  description:
    "Jadwalkan perawatan Harley-Davidson Anda, konsultasikan modifikasi custom, atau hubungi layanan towing darurat 24 jam Baretta Motoart.",
};

export default function KontakPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-deep)]">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/service-custom.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
          <div className="absolute inset-0" style={{ background: "var(--grad-hero)" }} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--grad-hero)" }}
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-16 lg:px-8">
          <Breadcrumb
            align="left"
            items={[
              { label: "Beranda", href: "/" },
              { label: "Kontak & Booking Servis" },
            ]}
          />
          <h1
            className="font-display-heading font-extrabold text-[var(--color-text)]"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Kontak &amp; Booking Servis
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
            Jadwalkan perawatan Harley-Davidson Anda, konsultasikan modifikasi custom, atau hubungi layanan towing darurat 24 jam.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-[var(--text-xs)] text-[var(--color-text)]">
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Konfirmasi Cepat &lt; 15 Menit
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Bebas Antre Dengan Booking
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5">
              <Truck className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Hotline Towing Darurat 24 Jam
            </span>
          </div>
        </div>
      </section>

      {/* Form Booking + Info Kontak */}
      <section className="bg-[var(--color-bg)] py-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <h2 className="font-display-heading mb-4 text-[24px] font-bold text-[var(--color-text)]">
              Formulir Booking Servis
            </h2>
            <BookingForm />
          </div>

          <aside className="flex flex-col gap-5 lg:col-span-4">
            <h2 className="font-display-heading text-[24px] font-bold text-[var(--color-text)]">
              Informasi Kontak &amp; Operasional
            </h2>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <h3 className="font-display-heading text-[20px] font-bold text-[var(--color-text)]">
                Layanan Darurat &amp; Hotline
              </h3>
              <dl className="mt-3 space-y-3 text-[var(--text-xs)]">
                <div>
                  <dt className="font-semibold text-[var(--color-text)]">Towing Darurat 24 Jam:</dt>
                  <dd className="mt-0.5 tabular-nums text-[var(--color-primary)]">
                    <a href={`tel:${SITE_INFO.phoneDigits}`} className="inline-flex items-center gap-1.5 hover:underline">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {SITE_INFO.phoneDisplay} (Telepon / WA)
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-text)]">Telepon Workshop:</dt>
                  <dd className="mt-0.5 tabular-nums text-[var(--color-text-muted)]">
                    {SITE_INFO.hotlineDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-text)]">Email:</dt>
                  <dd className="mt-0.5 text-[var(--color-text-muted)]">
                    <a href={`mailto:${SITE_INFO.email}`} className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)]">
                      <Mail className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                      {SITE_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <h3 className="font-display-heading text-[20px] font-bold text-[var(--color-text)]">
                Jam Operasional Workshop
              </h3>
              <p className="mt-3 text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                {SITE_INFO.hoursWeekday}
              </p>
              <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                {SITE_INFO.hoursSunday}
              </p>
              <p className="mt-3 border-t border-[var(--color-border)] pt-3 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                Catatan: {SITE_INFO.towingNote}
              </p>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <h3 className="font-display-heading text-[20px] font-bold text-[var(--color-text)]">
                Alamat Workshop
              </h3>
              <p className="mt-2.5 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                {SITE_INFO.address}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-primary)]/50 bg-[var(--color-bg-deep)] px-3 py-1 text-[11px] font-medium text-[var(--color-primary)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Area Parkir Motor Besar Luas &amp; Aman
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* Peta Gelap Lokasi Workshop */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            align="left"
            title="Lokasi Workshop Kami"
            subtitle="Mudah diakses, dekat gerbang tol, navigasi langsung via GPS"
          />

          <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep)] p-6 garage-grid-pattern md:min-h-[360px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 55% 50%, rgb(244 102 14 / 0.16), transparent 45%)",
              }}
            />
            <div className="relative z-10 max-w-sm rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 p-5 shadow-[var(--shadow-sm)] backdrop-blur-sm">
              <h3 className="text-[var(--text-md)] font-semibold text-[var(--color-text)]">
                Baretta Motoart Workshop
              </h3>
              <p className="mt-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                {SITE_INFO.address}
              </p>
              <div className="mt-4">
                <ButtonLink href={SITE_INFO.mapsUrl} external size="sm">
                  Buka Petunjuk Arah (Google Maps)
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-center md:absolute md:top-1/2 md:left-[56%] md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2">
              <span className="flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-primary)] bg-[var(--color-bg-deep)] px-3.5 py-2 text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                <MapPin className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                BARETTA MOTOART • Bintaro
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Mini Booking */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading align="left" title="Pertanyaan Seputar Booking" />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {BOOKING_FAQS.map((item) => (
              <article
                key={item.question}
                className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <p className="text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                  <span className="mr-1.5 text-[var(--color-primary)]">Q:</span>
                  {item.question}
                </p>
                <p className="mt-2.5 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                  <span className="mr-1.5 font-semibold text-[var(--color-primary)]">A:</span>
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA WhatsApp Glow */}
      <CtaBanner
        whatsappMode
        title="Butuh Respons Instan Sekarang?"
        subtitle="Hubungi tim admin workshop kami langsung melalui WhatsApp untuk konsultasi cepat atau towing darurat."
        primaryLabel={`Hubungi via WhatsApp (${SITE_INFO.phoneDisplay})`}
        secondaryLabel={`Call Hotline ${SITE_INFO.hotlineDisplay}`}
      />
    </>
  );
}
