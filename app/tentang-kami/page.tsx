import Image from "next/image";
import type { Metadata } from "next";
import { Award, ShieldCheck, Wrench } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Breadcrumb, SectionHeading } from "@/components/ui/SectionPill";
import { FACILITIES, TEAM_FEATURED, TEAM_MEMBERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kisah dedikasi, keahlian teknis, dan komitmen Baretta Motoart merawat serta membangun legenda Harley-Davidson di Indonesia.",
};

export default function TentangKamiPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-deep)]">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/hero-workshop.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-deep)]/70 via-[var(--color-bg-deep)]/80 to-[var(--color-bg-deep)]" />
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
            items={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]}
          />
          <h1
            className="font-display-heading font-extrabold text-[var(--color-text)]"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Tentang Baretta Motoart
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
            Kisah dedikasi, keahlian teknis, dan komitmen kami merawat serta membangun legenda Harley-Davidson di Indonesia.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 text-[var(--text-xs)] text-[var(--color-text)]">
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-1.5">
              <Award className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              15+ Tahun Dedikasi
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-1.5">
              <Wrench className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Mekanik Bersertifikat V-Twin
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Fasilitas Modern Standar Dunia
            </span>
          </div>
        </div>
      </section>

      {/* Sejarah & Filosofi */}
      <section className="bg-[var(--color-bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Sejarah & Filosofi Kami"
            title="Dari Kecintaan Menjadi Maha Karya"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaFrame
                src="/images/about-workshop.jpg"
                alt="Perakitan Mesin V-Twin di Workshop Baretta Motoart"
                icon="Wrench"
                label="Perakitan Mesin V-Twin di Workshop"
                aspect="4/3"
                accentBorder
                objectPosition="top"
              />
            </div>
            <div className="space-y-5 lg:col-span-6">
              <p className="text-[var(--text-sm)] leading-relaxed text-[var(--color-text-muted)] md:text-[var(--text-md)]">
                Didirikan atas dasar hasrat mendalam terhadap motor besar Amerika, Baretta Motoart bermula dari garasi kustom kecil hingga tumbuh menjadi salah satu bengkel spesialis Harley-Davidson paling tepercaya di Jakarta. Bagi kami, Harley-Davidson bukan sekadar kendaraan, melainkan warisan berharga yang membutuhkan penanganan berstandar tertinggi.
              </p>

              <div className="border-l-2 border-[var(--color-primary)] pl-4">
                <h3 className="font-display-heading text-[22px] font-bold text-[var(--color-text)]">
                  Visi Kami
                </h3>
                <p className="mt-1 text-[var(--text-sm)] text-[var(--color-text-muted)]">
                  Menjadi workshop spesialis &amp; kustomisasi Harley-Davidson independen terbaik di Indonesia yang mengutamakan kejujuran teknis, presisi mekanikal, dan kualitas mahakarya.
                </p>
              </div>

              <div className="border-l-2 border-[var(--color-primary)] pl-4">
                <h3 className="font-display-heading text-[22px] font-bold text-[var(--color-text)]">
                  Misi Kami
                </h3>
                <p className="mt-1 text-[var(--text-sm)] text-[var(--color-text-muted)]">
                  Menyediakan layanan diagnosis modern, teknisi bersertifikat, suku cadang original, transparansi biaya, dan hasil pengerjaan tanpa kompromi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tim Ahli */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Tim Ahli Kami"
            title="Ditangani Oleh Mekanik Bersertifikat"
            subtitle="Motor Anda ditangani oleh para spesialis berpengalaman belasan tahun khusus mesin V-Twin & Milwaukee-Eight."
          />

          {/* Featured Founder Card */}
          <article className="mb-6 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)] md:grid-cols-12 md:p-6">
            <div className="md:col-span-4">
              <MediaFrame
                src="/images/about-workshop.jpg"
                alt={TEAM_FEATURED.name}
                icon="User"
                label={TEAM_FEATURED.name}
                aspect="4/3"
                accentBorder
                objectPosition="top"
              />
            </div>
            <div className="md:col-span-8">
              <h3 className="font-display-heading text-[30px] font-extrabold text-[var(--color-text)]">
                {TEAM_FEATURED.name}
              </h3>
              <p className="text-[var(--text-sm)] font-medium text-[var(--color-text-muted)]">
                {TEAM_FEATURED.role}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-primary)]/50 bg-[var(--color-bg-deep)] px-3 py-1 text-[var(--text-xs)] font-semibold text-[var(--color-primary)]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {TEAM_FEATURED.badge}
              </span>
              <p className="mt-4 max-w-2xl text-[var(--text-sm)] leading-relaxed text-[var(--color-text-muted)]">
                {TEAM_FEATURED.bio}
              </p>
            </div>
          </article>

          {/* 3 Team Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
              >
                <div className="w-20 shrink-0">
                  <MediaFrame icon="User" label={member.name} aspect="1/1" />
                </div>
                <div>
                  <h3 className="text-[var(--text-md)] font-semibold text-[var(--color-text)]">
                    {member.name}
                  </h3>
                  <p className="text-[var(--text-xs)] text-[var(--color-primary)]">
                    {member.role}
                  </p>
                  <p className="mt-1.5 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                    {member.experience}
                  </p>
                  <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                    {member.specialty}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fasilitas Workshop */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Fasilitas Workshop"
            title="Peralatan Modern Standar Internasional"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES.map((fac, idx) => {
              const facImages = [
                "/images/hero-workshop.jpg",
                "/images/service-maintenance.jpg",
                "/images/service-engine.jpg",
                "/images/service-custom.jpg",
              ];
              return (
              <article
                key={fac.title}
                className="group overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                <MediaFrame
                  src={facImages[idx % facImages.length]}
                  alt={fac.title}
                  icon={fac.icon}
                  label={fac.title}
                  aspect="4/3"
                  className="rounded-none border-0 border-b border-[var(--color-border)]"
                />
                <div className="p-4">
                  <h3 className="text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                    {fac.title}
                  </h3>
                  <p className="mt-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                    {fac.description}
                  </p>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ingin Bertemu Tim Kami & Konsultasi Langsung?"
        subtitle="Kunjungi workshop kami untuk inspeksi, konsultasi modifikasi, atau jadwalkan servis Harley-Davidson Anda."
        primaryLabel="Jadwalkan Kunjungan Servis"
      />
    </>
  );
}
