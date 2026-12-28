import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Youtube } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NAV_LINKS, SITE_INFO } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 md:px-6 lg:grid-cols-4 lg:px-8">
        {/* Kolom 1: Identitas */}
        <div className="flex flex-col gap-3.5">
          <Link href="/" className="w-fit rounded-[var(--radius-sm)] focus-visible:outline-offset-4">
            <BrandLogo size="lg" showTagline={false} />
          </Link>
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
            Workshop Spesialis &amp; Custom Harley-Davidson
          </p>
          <p className="inline-flex items-start gap-2 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
            <span>{SITE_INFO.addressShort}</span>
          </p>
        </div>

        {/* Kolom 2: Jam Operasional */}
        <div>
          <h3 className="font-display-heading mb-3 text-[18px] font-bold text-[var(--color-text)]">
            Jam Operasional
          </h3>
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {SITE_INFO.hoursWeekday}
          </p>
          <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {SITE_INFO.hoursSunday}
          </p>
          <div className="mt-4">
            <p className="text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
              Hotline WhatsApp / Telepon:
            </p>
            <a
              href={`tel:${SITE_INFO.phoneDigits}`}
              className="mt-1 inline-flex items-center gap-1.5 text-[var(--text-sm)] font-bold tabular-nums text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Kolom 3: Navigasi */}
        <div>
          <h3 className="font-display-heading mb-3 text-[18px] font-bold text-[var(--color-text)]">
            Navigasi
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-[28px] items-center transition-colors hover:text-[var(--color-primary)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4: Sosmed */}
        <div>
          <h3 className="font-display-heading mb-3 text-[18px] font-bold text-[var(--color-text)]">
            Ikuti Kami
          </h3>
          <ul className="flex flex-col gap-2.5 text-[var(--text-xs)] text-[var(--color-text-muted)]">
            <li className="inline-flex items-center gap-2">
              <Instagram className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              <span>Instagram: {SITE_INFO.socials.instagram}</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <Youtube className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              <span>YouTube: {SITE_INFO.socials.youtube}</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <Facebook className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              <span>Facebook: {SITE_INFO.socials.facebook}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-4 text-center text-[var(--text-xs)] text-[var(--color-text-muted)]">
          <span>© 2026 {SITE_INFO.name}. All Rights Reserved.</span>
          <Link
            href="/admin"
            className="text-[var(--color-text-muted)]/75 transition-colors hover:text-[var(--color-primary)]"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
