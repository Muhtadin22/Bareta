import Image from "next/image";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PortfolioGalleryClient } from "@/components/sections/PortfolioGalleryClient";
import { Breadcrumb } from "@/components/ui/SectionPill";

export const metadata: Metadata = {
  title: "Hasil Kerja & Portofolio Custom Build",
  description:
    "Galeri proyek custom build, performance bagger, restorasi klasik, perbandingan Before/After, serta rekaman video dyno run Baretta Motoart.",
};

export default function HasilKerjaPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-deep)]">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/project-bobber.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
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
          <Breadcrumb
            items={[{ label: "Beranda", href: "/" }, { label: "Hasil Kerja" }]}
          />
          <h1
            className="font-display-heading font-extrabold text-[var(--color-text)]"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Portofolio Custom Build
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
            Eksplorasi karya terbaik kami lengkap dengan perbandingan Before &amp; After serta dokumentasi output mesin dari ruang Dynojet.
          </p>
        </div>
      </section>

      <PortfolioGalleryClient />

      <CtaBanner
        title="Punya Konsep Custom Build Impian?"
        subtitle="Diskusikan arah desain, spesifikasi mesin, dan estimasi pengerjaan bersama tim fabrikator kami."
        primaryLabel="Mulai Konsultasi Build"
      />
    </>
  );
}
