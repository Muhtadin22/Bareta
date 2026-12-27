"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gauge, Play, X } from "lucide-react";
import { useState } from "react";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { Button } from "@/components/ui/Button";
import { FilterChipGroup } from "@/components/ui/FilterChipGroup";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionPill";
import {
  DYNO_VIDEOS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/lib/data";
import { DUR, modalPanelVariants, PRECISION_EASE } from "@/lib/motion";

export function PortfolioGalleryClient() {
  const [active, setActive] = useState<ProjectCategory>("Semua");
  const [selectedVideo, setSelectedVideo] = useState<(typeof DYNO_VIDEOS)[number] | null>(
    null
  );

  const filtered =
    active === "Semua" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <>
      {/* Portfolio Grid */}
      <section className="bg-[var(--color-bg)] py-12 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <FilterChipGroup
            items={PROJECT_CATEGORIES}
            active={active}
            onChange={setActive}
            layoutId="gallery-portfolio-filter"
            ariaLabel="Filter portofolio custom build"
            className="mb-10"
          />

          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: DUR.base, ease: PRECISION_EASE }}
                    className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] transition-colors [@media(hover:hover)]:hover:border-[var(--color-primary)]/75"
                  >
                    <div className="relative">
                      {project.hasBeforeAfter ? (
                        <BeforeAfterSlider
                          imageSrc={project.image}
                          alt={project.title}
                        />
                      ) : (
                        <MediaFrame
                          src={project.image}
                          alt={project.title}
                          icon="Bike"
                          label={`${project.code} • ${project.category}`}
                          aspect="4/3"
                          accentBorder={project.featured}
                          className="rounded-none border-0 border-b border-[var(--color-border)]"
                        />
                      )}
                      {project.dynoHp && (
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep)]/90 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[var(--color-text)]">
                          <Gauge className="h-3 w-3 text-[var(--color-primary)]" aria-hidden="true" />
                          {project.dynoHp}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em] text-[var(--color-primary)]">
                          {project.code}
                        </span>
                        <span className="text-[var(--text-xs)] tabular-nums text-[var(--color-text-muted)]">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="mt-1 text-[var(--text-lg)] font-semibold text-[var(--color-text)]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                        {project.summary}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.specs.map((spec) => (
                          <li
                            key={spec}
                            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2 py-1 text-[11px] text-[var(--color-text-muted)]"
                          >
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Slot Video Dyno */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-alt)] py-12 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <SectionHeading
            pill="Dynojet Tuning Room"
            title="Video Hasil Dyno Run"
            subtitle="Bukti kalibrasi tenaga dan torsi presisi dari ruang dyno ber-AC Baretta Motoart."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DYNO_VIDEOS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setSelectedVideo(vid)}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] text-left transition-colors hover:border-[var(--color-primary)]"
              >
                <div className="relative">
                  <MediaFrame
                    src="/images/service-engine.jpg"
                    alt={vid.title}
                    icon="Gauge"
                    label={`Dyno Run • ${vid.peakPower}`}
                    aspect="16/9"
                    className="rounded-none border-0 border-b border-[var(--color-border)]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/45">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] transition-transform group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-[var(--radius-sm)] bg-[var(--color-bg-deep)]/90 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--color-text)]">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                    {vid.title}
                  </h3>
                  <p className="mt-1 text-[var(--text-xs)] tabular-nums text-[var(--color-primary)]">
                    {vid.peakPower} • {vid.peakTorque}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Video Dyno */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[var(--blur-md)]"
            style={{ zIndex: "var(--z-modal)" }}
            onClick={() => setSelectedVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.title}
          >
            <motion.div
              variants={modalPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-3.5">
                <h3 className="font-display-heading text-[22px] font-bold text-[var(--color-text)]">
                  {selectedVideo.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Tutup modal video dyno"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5">
                <MediaFrame
                  src="/images/service-engine.jpg"
                  alt={selectedVideo.title}
                  icon="Gauge"
                  label={`Slot embed video dyno (${selectedVideo.duration})`}
                  aspect="16/9"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[var(--text-sm)] font-semibold tabular-nums text-[var(--color-primary)]">
                      Output: {selectedVideo.peakPower} / {selectedVideo.peakTorque}
                    </p>
                    <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                      {selectedVideo.notes}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => setSelectedVideo(null)}>
                    Tutup
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
