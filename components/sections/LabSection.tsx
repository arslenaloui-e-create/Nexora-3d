'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FlaskConical, Sparkles } from 'lucide-react';

export interface LabItem {
  id: string;
  href?: string;
  title: string;
  description: string;
  category: string;
  images: string[];
}

export interface LabSectionProps {
  items?: LabItem[];
}

function LabCardImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#071321] text-xs font-mono text-[#8A9BB0]">
        R&amp;D // PROTOTYPE
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export function LabSection({ items = [] }: LabSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle Neon Lime Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B6FF00]/[0.04] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2.5">
              <span className="font-body text-xs font-medium uppercase tracking-[0.22em] text-[#B6FF00]">
                06 — NEXORA LAB
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B6FF00]/30 bg-[#B6FF00]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#B6FF00]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00] animate-pulse" />
                R&amp;D
              </span>
            </div>

            <h2
              id="lab-heading"
              className="font-display text-3xl font-bold tracking-tight text-nexora-text sm:text-4xl lg:text-5xl"
            >
              Nexora Lab — Robotique &amp; explorations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-nexora-muted sm:text-lg">
              Notre espace expérimental dédié aux bancs d&apos;essais, mécanismes
              articulés, effecteurs robotiques et matériaux avancés.
            </p>
          </div>
        </motion.div>

        {/* Content: Experiment Cards or Placeholder */}
        {items.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                data-cursor="explore"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-nexora-border bg-nexora-card transition-all duration-300 hover:border-[#B6FF00]/60 hover:shadow-[0_0_28px_rgba(182,255,0,0.14)]"
              >
                <Link href={item.href || '/portfolio'} className="flex flex-1 flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-nexora-border bg-nexora-bg">
                    <LabCardImage src={item.images[0]} alt={item.title} />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#B6FF00]/40 bg-[#071321]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B6FF00] backdrop-blur-sm">
                      <Sparkles size={11} />
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-nexora-text transition-colors group-hover:text-nexora-accent">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-nexora-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-nexora-border/80 pt-3.5 text-xs font-mono text-nexora-accent">
                      <span>EXP // {item.id.slice(0, 6).toUpperCase()}</span>
                      <span>EXPLORER →</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
            }
            className="mt-12 relative overflow-hidden rounded-2xl border border-[#18334B] bg-[#0E2033]/90 p-8 sm:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full bg-[#B6FF00]/10 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B6FF00]/35 bg-[#B6FF00]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#B6FF00]">
                  <FlaskConical size={14} />
                  <span>Bientôt disponible</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#EAF2F8] sm:text-3xl">
                  Nos expérimentations robotiques arrivent en vitrine.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#8A9BB0] sm:text-base">
                  Bientôt disponible — nous documentons actuellement nos prototypes
                  internes (bras articulés, effecteurs de préhension, châssis marins et
                  composites imprimés). Vous avez un projet expérimental ? Parlons-en.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#B6FF00]/50 bg-[#B6FF00]/15 px-5 py-3 text-sm font-semibold text-[#B6FF00] transition-all duration-200 hover:bg-[#B6FF00] hover:text-[#071321]"
                >
                  <span>Proposer un projet R&amp;D</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default LabSection;
