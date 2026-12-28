"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Users,
  Wrench,
  X,
} from "lucide-react";
import type { ComponentType } from "react";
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

const NAV_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  "/": Home,
  "/layanan": Wrench,
  "/hasil-kerja": Camera,
  "/tentang-kami": Users,
  "/katalog": ShoppingBag,
  "/kontak": MapPin,
};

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
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 w-full transition-colors duration-[var(--dur-base)]",
          scrolled
            ? "border-b border-[var(--color-border-strong)]/80 bg-[var(--surface-glass)] shadow-[var(--shadow-sm)] backdrop-blur-[var(--blur-md)]"
            : "border-b border-[var(--color-border)]/75 bg-[var(--color-bg-deep)]/95 backdrop-blur-sm"
        )}
        style={{ zIndex: "var(--z-header)" }}
      >
        {/* Scroll Progress Hairline Track */}
        <ScrollProgressTrack />

        <div className="mx-auto flex h-[60px] w-full max-w-[1320px] items-center justify-between gap-2 px-3.5 sm:h-[64px] sm:gap-4 sm:px-5 md:px-6 lg:h-[var(--navbar-h)] lg:gap-6 lg:px-8">
          {/* Kiri: Brand Logo */}
          <Link
            href="/"
            className="min-w-0 shrink-0 rounded-[var(--radius-sm)] focus-visible:outline-offset-4"
          >
            <BrandLogo size="md" compactTagline />
          </Link>

          {/* Tengah: Navigasi Pill Track Modern (Desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden min-w-0 items-center justify-center gap-1 rounded-full border border-[var(--color-border)]/80 bg-[var(--color-surface)]/55 p-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[var(--text-xs)] font-semibold uppercase tracking-[0.08em] transition-colors duration-[var(--dur-fast)] xl:px-4",
                    isActive
                      ? "text-[var(--color-text)]"
                      : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_INDICATOR}
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--color-primary)]/45 bg-[var(--color-bg-deep)] shadow-[var(--shadow-sm)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]"
                      />
                    )}
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Kanan: Quick Call + Divider + CTA WhatsApp */}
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
              className="h-10 shrink-0 whitespace-nowrap rounded-full px-4 tracking-[0.05em]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Booking WA
            </ButtonLink>
          </div>

          {/* Mobile Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <a
              href={`tel:${SITE_INFO.phoneDigits}`}
              aria-label={`Telepon hotline Baretta Motoart ${SITE_INFO.phoneDisplay}`}
              className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] active:scale-95 sm:h-10 sm:w-10"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full border border-[var(--color-bg-deep)] bg-[var(--color-accent-wa)]"
              />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className={cn(
                "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all active:scale-95 sm:h-10 sm:w-10",
                menuOpen
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16, ease: PRECISION_EASE }}
                    className="inline-flex"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16, ease: PRECISION_EASE }}
                    className="inline-flex"
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Viewport Slide-Over Drawer (di luar <header> agar tidak terpotong backdrop-filter) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 touch-none bg-black/75 backdrop-blur-sm"
              style={{ zIndex: "calc(var(--z-modal) - 1)" }}
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: PRECISION_EASE }}
              className="fixed top-0 right-0 flex h-dvh w-[min(86vw,340px)] flex-col border-l border-[var(--color-border-strong)] bg-[var(--color-bg-deep)] shadow-2xl"
              style={{ zIndex: "var(--z-modal)" }}
            >
              {/* Drawer Header */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="min-w-0 shrink-0 rounded-[var(--radius-sm)]"
                >
                  <BrandLogo size="sm" showTagline />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] active:scale-95"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Navigation Links */}
              <nav
                aria-label="Navigasi mobile"
                className="flex-1 overflow-y-auto overscroll-contain px-4 py-4"
              >
                <div className="mb-3 flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-accent-wa)]/25 bg-[var(--color-accent-wa)]/10 px-3 py-2 text-[var(--text-xs)] text-[var(--color-text)]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-wa)] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent-wa)]" />
                  </span>
                  <span className="font-medium">Towing &amp; Darurat Siaga 24 Jam</span>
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
                    const Icon = NAV_ICONS[link.href] ?? ChevronRight;
                    return (
                      <motion.div
                        key={link.href}
                        variants={{
                          hidden: { opacity: 0, x: 14 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.24, ease: PRECISION_EASE },
                          },
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "group flex min-h-[48px] items-center justify-between gap-3 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-sm)] font-semibold uppercase tracking-[0.06em] transition-all active:scale-[0.99]",
                            isActive
                              ? "border-[var(--color-primary)]/50 bg-[var(--color-surface)] text-[var(--color-text)] shadow-[var(--shadow-sm)]"
                              : "border-transparent text-[var(--color-text-muted)] hover:border-[var(--color-border)] hover:bg-[var(--color-surface)]/70 hover:text-[var(--color-text)]"
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors",
                                isActive
                                  ? "border-[var(--color-primary)]/40 bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                                  : "border-[var(--color-border)]/70 bg-[var(--color-bg)] text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]"
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span>{link.label}</span>
                          </span>
                          <ChevronRight
                            aria-hidden="true"
                            className={cn(
                              "h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5",
                              isActive
                                ? "text-[var(--color-primary)]"
                                : "text-[var(--color-text-muted)]/60"
                            )}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </nav>

              {/* Drawer Footer CTA */}
              <div className="shrink-0 border-t border-[var(--color-border)] bg-[var(--color-bg)]/80 px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <div className="mb-3 flex flex-col gap-1.5 px-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                    <span>{SITE_INFO.hoursWeekday}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                    <span className="truncate">{SITE_INFO.addressShort}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={`tel:${SITE_INFO.phoneDigits}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--text-sm)] font-semibold tabular-nums text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] active:scale-[0.98]"
                  >
                    <Phone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                    {SITE_INFO.phoneDisplay}
                  </a>
                  <ButtonLink
                    href={BOOKING_WA_URL}
                    external
                    variant="whatsapp"
                    fullWidth
                    className="min-h-[46px] rounded-[var(--radius-sm)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Booking via WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
