"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { FilterChipGroup } from "@/components/ui/FilterChipGroup";
import { MediaFrame } from "@/components/ui/MediaFrame";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  SITE_INFO,
  type CatalogCategory,
} from "@/lib/data";
import { DUR, PRECISION_EASE } from "@/lib/motion";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/utils";

type SortOption = "default" | "price-asc" | "price-desc";

export function CatalogClient() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("Semua");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("default");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CATALOG_ITEMS.filter((item) => {
      const matchCat = activeCategory === "Semua" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.compatibility.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, query, sort]);

  const resetFilters = () => {
    setActiveCategory("Semua");
    setQuery("");
    setSort("default");
  };

  return (
    <section className="bg-[var(--color-bg)] py-12 md:py-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        {/* Toolbar Search & Sort */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Cari produk berdasarkan nama, merek, atau SKU
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama part, merek, SKU, atau tipe motor..."
              className="h-[var(--control-h)] w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] pr-3.5 pl-10 text-[var(--text-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[var(--text-xs)] tabular-nums text-[var(--color-text-muted)]">
              Menampilkan <strong className="text-[var(--color-text)]">{filtered.length}</strong> dari{" "}
              {CATALOG_ITEMS.length} item
            </span>
            <label htmlFor="catalog-sort" className="sr-only">
              Urutkan katalog
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-[var(--control-h)] rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 text-[var(--text-xs)] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option value="default">Urutan Default</option>
              <option value="price-asc">Harga: Terendah</option>
              <option value="price-desc">Harga: Tertinggi</option>
            </select>
          </div>
        </div>

        <FilterChipGroup
          items={CATALOG_CATEGORIES}
          active={activeCategory}
          onChange={setActiveCategory}
          layoutId="catalog-filter"
          ariaLabel="Filter kategori katalog parts & apparel"
          className="mb-8"
        />

        {/* Grid atau Empty State */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-[var(--color-primary)]" aria-hidden="true" />
            <h3 className="mt-3 text-[var(--text-lg)] font-semibold text-[var(--color-text)]">
              Item tidak ditemukan
            </h3>
            <p className="mt-1 max-w-md text-[var(--text-sm)] text-[var(--color-text-muted)]">
              Coba kata kunci lain atau ajukan pemesanan suku cadang khusus melalui layanan Special Import kami.
            </p>
            <div className="mt-5">
              <Button variant="secondary" onClick={resetFilters}>
                Reset Filter
              </Button>
            </div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const waMessage = `Halo Baretta Motoart, saya ingin memesan produk katalog:\n• SKU: ${item.sku}\n• Nama: ${item.name}\n• Harga: ${formatRupiah(item.price)}`;
              const waUrl = buildWhatsAppUrl(SITE_INFO.phoneDigits, waMessage);

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: DUR.base, ease: PRECISION_EASE }}
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] transition-colors [@media(hover:hover)]:hover:border-[var(--color-primary)]/75"
                >
                  <div className="relative">
                    <MediaFrame
                      src={
                        item.category === "Exhaust"
                          ? "/images/service-engine.jpg"
                          : item.category === "Engine & Performance"
                            ? "/images/service-maintenance.jpg"
                            : item.category === "Suspensi & Rem"
                              ? "/images/project-bagger.jpg"
                              : item.category === "Aksesoris"
                                ? "/images/project-sportster.jpg"
                                : "/images/service-custom.jpg"
                      }
                      alt={item.name}
                      icon={item.category === "Apparel" ? "Shirt" : "Package"}
                      label={item.brand}
                      aspect="4/3"
                      className="rounded-none border-0 border-b border-[var(--color-border)]"
                    />
                    <span
                      className={`absolute top-2.5 right-2.5 rounded-[var(--radius-pill)] border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] ${
                        item.stock === "Tersedia"
                          ? "border-[var(--color-accent-wa)]/60 bg-[var(--color-bg-deep)]/90 text-[var(--color-accent-wa)]"
                          : item.stock === "Terbatas"
                            ? "border-[var(--color-primary)]/60 bg-[var(--color-bg-deep)]/90 text-[var(--color-primary)]"
                            : "border-[var(--color-border-strong)] bg-[var(--color-bg-deep)]/90 text-[var(--color-text-muted)]"
                      }`}
                    >
                      {item.stock}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--color-primary)]">
                      {item.category}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[11px] text-[var(--color-text-muted)]">
                      {item.compatibility}
                    </p>
                    <p className="mt-1 text-[11px] tabular-nums text-[var(--color-text-muted)]">
                      SKU: {item.sku}
                    </p>

                    <div className="mt-auto pt-4">
                      <p className="mb-3 font-display-heading text-[22px] font-bold tabular-nums text-[var(--color-text)]">
                        {formatRupiah(item.price)}
                      </p>
                      <ButtonLink href={waUrl} external size="sm" fullWidth>
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Order via WA
                      </ButtonLink>
                    </div>
                  </div>
                </motion.article>
              );
            })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
