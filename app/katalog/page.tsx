import Image from "next/image";
import type { Metadata } from "next";
import { Globe, MessageCircle } from "lucide-react";
import { CatalogClient } from "@/components/sections/CatalogClient";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumb, SectionPill } from "@/components/ui/SectionPill";
import { CATALOG_ITEMS, SITE_INFO } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Katalog Parts & Apparel",
  description:
    "Katalog 32 suku cadang original, aftermarket performa tinggi, aksesori, dan apparel resmi Baretta Motoart dengan pemesanan langsung via WhatsApp.",
};

export default function KatalogPage() {
  const importWaUrl = buildWhatsAppUrl(
    SITE_INFO.phoneDigits,
    "Halo Baretta Motoart, saya ingin mengajukan Special Import Inquiry untuk suku cadang Harley-Davidson khusus."
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-deep)]">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/project-bagger.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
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
            items={[{ label: "Beranda", href: "/" }, { label: "Katalog" }]}
          />
          <h1
            className="font-display-heading font-extrabold text-[var(--color-text)]"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Katalog Parts &amp; Apparel
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--text-sm)] text-[var(--color-text-muted)] md:text-[var(--text-md)]">
            {CATALOG_ITEMS.length} pilihan suku cadang original, aftermarket kelas dunia, aksesori touring, dan apparel resmi Baretta Motoart.
          </p>
        </div>
      </section>

      <CatalogClient />

      {/* Special Import Inquiry */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 rounded-[var(--radius-md)] border border-[var(--color-primary)]/50 bg-[var(--color-surface)] p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-8">
              <SectionPill>
                <Globe className="h-3 w-3" aria-hidden="true" />
                Special Import Inquiry
              </SectionPill>
              <h2
                className="font-display-heading mt-3 font-bold text-[var(--color-text)]"
                style={{ fontSize: "var(--text-section)" }}
              >
                Cari Suku Cadang Langka atau Part Khusus?
              </h2>
              <p className="mt-2 max-w-2xl text-[var(--text-sm)] text-[var(--color-text-muted)]">
                Jika part OEM Harley-Davidson, big bore kit, atau aksesori merek Amerika/Eropa yang Anda cari belum tercantum di katalog, tim kami melayani pemesanan impor resmi langsung ke workshop dengan estimasi transparan.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <ButtonLink href={importWaUrl} external size="lg" fullWidth>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ajukan Special Import
              </ButtonLink>
              <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                Sertakan part number / foto referensi di WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
