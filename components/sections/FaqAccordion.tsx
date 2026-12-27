"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { DUR, PRECISION_EASE } from "@/lib/motion";
import { SERVICE_FAQS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(SERVICE_FAQS[0].id);

  return (
    <div className="mx-auto flex max-w-[760px] flex-col gap-3">
      {SERVICE_FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-[var(--text-sm)] font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)] md:text-[var(--text-md)]"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-[var(--color-primary)] transition-transform duration-[var(--dur-base)]",
                  isOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: DUR.base, ease: PRECISION_EASE }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-[var(--color-border)] px-5 py-4 text-[var(--text-sm)] leading-relaxed text-[var(--color-text-muted)]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
