"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { FilterChipGroup } from "@/components/ui/FilterChipGroup";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { DUR, PRECISION_EASE } from "@/lib/motion";
import { PROJECTS, type ProjectCategory } from "@/lib/data";

const HOME_CATEGORIES: ProjectCategory[] = [
  "Semua",
  "Touring",
  "Softail",
  "Custom Build",
  "Sportster",
];

export function PortfolioPreview() {
  const [active, setActive] = useState<ProjectCategory>("Semua");

  const filtered =
    active === "Semua"
      ? PROJECTS.slice(0, 3)
      : PROJECTS.filter((p) => p.category === active).slice(0, 3);

  return (
    <div>
      <FilterChipGroup
        items={HOME_CATEGORIES}
        active={active}
        onChange={setActive}
        layoutId="home-portfolio-filter"
        ariaLabel="Filter kategori hasil kerja"
        className="mb-8"
      />

      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: DUR.base, ease: PRECISION_EASE }}
              className="group overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] transition-colors [@media(hover:hover)]:hover:border-[var(--color-primary)]/75"
            >
              <div className="relative">
                <MediaFrame
                  src={project.image}
                  alt={project.title}
                  icon="Bike"
                  label={`${project.code} • ${project.category}`}
                  aspect="4/3"
                  className="rounded-none border-0 border-b border-[var(--color-border)]"
                />
                {project.hasBeforeAfter && (
                  <span className="absolute top-3 left-3 rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-[var(--color-on-primary)]">
                    Before | After
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em] text-[var(--color-primary)]">
                  {project.code}
                </p>
                <h3 className="mt-1 line-clamp-1 text-[var(--text-md)] font-semibold text-[var(--color-text)]">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  {project.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-8 flex justify-center">
        <ButtonLink href="/hasil-kerja" variant="secondary">
          Lihat Seluruh Galeri Proyek
          <ArrowRight className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
        </ButtonLink>
      </div>
    </div>
  );
}
