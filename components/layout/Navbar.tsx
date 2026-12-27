"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollProgressTrack } from "@/components/motion/ScrollProgressTrack";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_LINKS, SITE_INFO } from "@/lib/data";
import { PRECISION_EASE, SPRING_INDICATOR, staggerContainerVariants } from "@/lib/motion";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const BOOKING_WA_URL = buildWhatsAppUrl(
  SITE_INFO.phoneDigits,
  "Halo Baretta Motoart, saya ingin melakukan booking servis Harley-Davidson. Mohon info jadwal yang tersedia."
);

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 transition-all duration-[var(--dur-base)]",
        scrolled
          ? "border-b border-[var(--color-border-strong)]/80 bg-[var(--surface-glass)] shadow-[var(--shadow-sm)] backdrop-blur-[var(--blur-md)]"
          : "border-b border-[var(--color-border)]/80 bg-[var(--color-bg-deep)]/95 backdrop-blur-sm"
      )}
      style={{ zIndex: "var(--z-header)" }}
    >
      {/* Scroll Progress Hairline Track */}
      <ScrollProgressTrack />

      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-6 px-4 md:px-6 lg:h-[var(--navbar-h)] lg:px-8">
        {/* Kiri: Brand Logo */}
        <Link
          href="/"
          className="shrink-0 rounded-[var(--radius-sm)] focus-visible:outline-offset-4"
        >
          <BrandLogo size="md" compactTagline />
        </Link>

        {/* Tengah: Navigasi Bersih Single-Line (Luxury Editorial Style) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden min-w-0 items-center justify-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative shrink-0 whitespace-nowrap py-2 text-[var(--text-xs)] font-semibold uppercase tracking-[0.09em] transition-colors duration-[var(--dur-fast)]",
                  isActive
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={SPRING_INDICATOR}
                    className="absolute right-0 -bottom-[2px] left-0 h-[2px] rounded-full bg-[var(--color-primary)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Kanan: Quick Call Ringkas + Divider + CTA Eksklusif */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={`tel:${SITE_INFO.phoneDigits}`}
            title={`Hotline Towing 24/7: ${SITE_INFO.phoneDisplay}`}
            aria-label={`Telepon Towing 24 Jam ${SITE_INFO.phoneDisplay}`}
            className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="absolute top-0 right-0 flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-wa)] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[var(--color-bg-deep)] bg-[var(--color-accent-wa)]" />
            </span>
          </a>

          <span
            aria-hidden="true"
            className="h-5 w-[1px] shrink-0 bg-[var(--color-border-strong)]"
          />

          <ButtonLink
            href={BOOKING_WA_URL}
            external
            variant="whatsapp"
            size="sm"
            className="h-10 shrink-0 whitespace-nowrap rounded-[var(--radius-sm)] px-4 tracking-[0.05em]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Booking WA
          </ButtonLink>
        </div>

        {/* Mobile Actions */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href={`tel:${SITE_INFO.phoneDigits}`}
            aria-label="Telepon hotline Baretta Motoart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full border border-[var(--color-bg-deep)] bg-[var(--color-accent-wa)]" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 top-[65px] bg-black/75 backdrop-blur-sm lg:hidden"
              style={{ zIndex: "calc(var(--z-modal) - 1)" }}
            />
            <motion.nav
              aria-label="Navigasi mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: PRECISION_EASE }}
              className="fixed top-[65px] right-0 bottom-0 flex w-[min(84vw,330px)] flex-col border-l border-[var(--color-border-strong)] bg-[var(--color-bg-deep)] p-6 lg:hidden"
              style={{ zIndex: "var(--z-modal)" }}
            >
              <div className="mb-5 border-b border-[var(--color-border)] pb-5">
                <BrandLogo size="sm" />
              </div>

              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1.5"
              >
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, x: 12 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.24, ease: PRECISION_EASE } },
                      }}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "flex min-h-[46px] items-center justify-between rounded-[var(--radius-sm)] border px-3.5 text-[var(--text-sm)] font-semibold uppercase tracking-[0.06em] transition-colors",
                          isActive
                            ? "border-[var(--color-primary)]/45 bg-[var(--color-surface)] text-[var(--color-text)]"
                            : "border-transparent text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[var(--color-primary)]"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>

              <div className="mt-auto flex flex-col gap-3 border-t border-[var(--color-border)] pt-5">
                <a
                  href={`tel:${SITE_INFO.phoneDigits}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--text-sm)] font-semibold tabular-nums text-[var(--color-text)]"
                >
                  <Phone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  {SITE_INFO.phoneDisplay}
                </a>
                <ButtonLink
                  href={BOOKING_WA_URL}
                  external
                  variant="whatsapp"
                  fullWidth
                  className="rounded-[var(--radius-sm)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Booking via WhatsApp
                </ButtonLink>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
